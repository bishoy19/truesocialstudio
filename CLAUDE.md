# CLAUDE.md — needs project

**Read `REACT_AGENT_SKILL_FINAL.md` (governing) and `README.md` (v7.0) before writing code.**
When the two disagree, the skill wins. This file is the always-loaded summary of
the rules that get broken most; it does not replace them.

---

## 🚫 The four standards (non-negotiable)

| Standard | Rule |
|---|---|
| **Querying** | No raw SQL. No `sequelize.literal`. No `LIKE` on numeric columns. |
| **Attribution** | Every write names who made it — stamped by model hooks, never per call site. |
| **Auditing** | Every insert/update/delete on a cycle table is logged, append-only. |
| **Alerts** | All user feedback goes through `helpers/alerts.ts`. Never import `sweetalert2`. |
| **Waiting** | Every request behind a confirm/form dialog goes through `withLoading()`. |
| **Duplicates** | A submit handler that refetches or resets after its write runs inside `useSubmitLock().runExclusive`. |
| **Deleting** | Every delete is a **soft delete** — `is_deleted` + `delete_reason` — unless the user explicitly asks for a hard one. The data always matters. |

### Waiting — `withLoading`, not a hand-rolled busy flag

A confirm dialog closes, a request goes out, the screen sits there. A `busy`
flag that only sets `disabled` on a button says nothing: after a modal closes
nobody is looking at the button.

```ts
const res = await withLoading('Reserving donor stock…', () => PlanApi.commit(...));
```

It shows a blocking spinner **only after 400 ms** and holds it 300 ms once
shown, so the ordinary ~300 ms request never flashes. It rethrows unchanged —
the call site keeps its own error parsing and its own success wording. Do not
spell out `showLoading` / `try` / `finally hideLoading()` by hand, and do not
wrap list/table loads: those already drive a table spinner.

Both timing constants are tuned to this app's measured latency (see
`helpers/alerts.ts`). Re-measure before changing either.

### Duplicates — two layers, and only one of them is automatic

1. **Network (automatic).** `services/requestDedup.ts` sits under `apiService.api`:
   while a POST/PUT/PATCH/DELETE is in flight, an identical one (method + URL +
   params + body, FormData included) is not sent — it receives the first one's
   response. Do not add per-call guards for that case. It is **in-flight only**
   by decision: the key is gone the moment the response lands, so retries and
   toggles always go out.
2. **Handler (yours).** The network layer cannot see the gap *after* the
   response — a handler that awaits a refetch before resetting its form still
   shows the old values, and a click there is a new, identical write. Every
   write handler is declared through the hook's one lock:
   `const { exclusive } = useSubmitLock();` then
   `const save = exclusive(async (row: Row) => { … });` — one write at a time
   per screen, a dropped submit still gets `preventDefault()`. Do not wrap a
   handler another wrapped handler calls (it would be dropped); wrap the outer
   one only. A `useState` busy flag alone is never the guard: it applies a
   render late, so two clicks in one frame both read `false`.
3. **Modals close on success.** A modal whose form submitted successfully
   closes (and the list behind it refreshes) — it does not re-fetch itself and
   stay up with the same values in it. On a refusal it stays open with what was
   typed, so it can be corrected.

### Deleting — soft, always, unless the user says otherwise

The user's rule: **a delete never removes a row** unless they explicitly ask
for a hard delete for that case. The data always matters. A deletable table
carries:

| Column | Rule |
|---|---|
| `is_deleted` | `tinyint(1) NOT NULL DEFAULT 0`; 1 = deleted |
| `delete_reason` | `text`, **required** when deleting — a `CHECK` pairs it with `is_deleted` |
| `deleted_by` / `deleted_at` | stamped by the cycleLog hook (`fieldStamps: { is_deleted: [...] }`), never by the call site |

- The delete is an **update** (`PATCH …/:id/delete` with the reason), never
  `destroy()`, `DELETE FROM`, or an FK `CASCADE` doing the work. Remove the
  old `DELETE` route rather than leave a hard path beside the soft one.
- Every list, count and lookup filters `is_deleted = 0`. A deleted row is
  read-only — every action on it is refused, admin included: it is the record
  of what was deleted and why. The one exception is **Restore** (admin only),
  which sets `is_deleted` back to 0 and clears the reason; the hook clears
  `deleted_by` / `deleted_at` with the flag, and the log keeps both events.
- The deleted rows are seen by **admin only**, on a page of their own — a
  `Deleted` tab beside the list, admin-only in the route, the tab and the
  server alike — never mixed into the live list.
- A `UNIQUE` key must count live rows only, or a deleted row's number can
  never be entered again: rebuild it on a functional key part that is NULL
  for a deleted row (NULLs never collide). Keep the key's name so the
  duplicate-message mapping still matches.
- The confirm dialog asks for the reason (`showFormDialog`, required).

Reference: `aramex_order` — `backend/scripts/aramex_08_soft_delete.sql`,
`deleteOrder` / `restoreOrder` in `services/aramex/aramexService.js`,
`pages/private/aramex/AramexDeleted.tsx` (`/aramex/deleted`). Screens that still hard
delete predate this rule — name them to the user rather than converting them
unasked.

### No raw SQL — and what the exception actually covers

`sequelize.query()` is **not permitted**. Use `findAll`, `findAndCountAll`, `count`,
`sum`, `update`, `destroy`, `include`, `fn`, `col`, `Op`. `fn`/`col` are allowed;
**`literal` is not**.

- `UNION` → separate queries merged in JS.
- `CASE WHEN` aggregates → separate queries merged in JS. This is the usual reason
  someone reaches for raw SQL. Do not.
- An aggregate cannot produce a zero row for something that has no rows — fetch the
  entity list separately and left-merge in JS.

**The exception is narrow: a join whose tables live on TWO DIFFERENT Sequelize
connections.** It is about *connections*, not about the word "eva".

```
sequelize          -> needs   (primary)
secondarysequelize -> eva     (secondary)
```

Before claiming the exception, check which connection each model is on:

```bash
grep -l secondarysequelize backend/src/models/*.js
```

On **secondarysequelize** (eva) today: `ActualStock`, `BranchC`, `BranchN`, `emps`,
`Jobs`, `Product`, `ReservedStock`, `Stock`, `Supplier`.
Everything else is on `sequelize` (needs). Re-run the grep rather than trusting
this list — it is a snapshot.

A query joining only eva tables — e.g. `actual_stock ⨝ products ⨝ branches_c` — is
**one connection**, so `include` works and the exception does **not** apply.
`backend/src/services/exchange/effectiveStock.js` still contains eight pre-existing
raw statements of exactly that shape; they are legacy, not a precedent. Do not add
a ninth, and do not cite them as one.

Every genuinely cross-connection `sequelize.query` MUST carry a comment saying why.

**Verify before claiming done:**
```bash
grep -rc "sequelize.query(" backend/src --include=*.js   # must not grow
```

---

## 🏗️ Layers

**Frontend** `pages/private/{feature}/` (JSX only, no `useState`/`useEffect`/axios,
< 150 lines) → `hooks/{feature}/` (all state + logic, no HTML strings) →
`services/{Feature}/*.api.ts` (pure async data) → `helpers/{feature}/*.schema.ts`
(types, constants, pure helpers).

**Backend** `models/` (pure Sequelize schema, associations only in `index.js`) →
`services/{feature}/` (all domain logic) → `routes/` (HTTP parse + call service) →
`middleware/` → `utils/`. SQL migrations are numbered files in `backend/scripts/`;
never edit one that has been applied.

A model's declared type can silently disagree with the real column, and Sequelize
returns the driver's value regardless — so a `STRING` declaration over an `int`
column still hands you a number, and only the reader is misled. Verify against
`information_schema`, not the model file.

`id`, `branch_id`, `sof_id` and `item_code` are **INT everywhere** — all 96 such
columns across `needs` and `eva`, every model declaration, and every API response.
Keep it that way: a new column with one of those names is an int, and a type that
describes a row carrying one says `number`. Form-field state is the exception —
an `<input>` yields text, so those stay `string` and coerce at the boundary.

### Pages are lazy — one chunk per route

Every page is its own chunk, loaded the first time its route opens
(`routes/lazyPages.ts`, through `lazyPage()` with a Suspense + chunk-error
boundary). The section shells (`<Outlet/>` only) stay eager.

- **A new page is registered in `routes/lazyPages.ts`** by its full path. There
  is no `@pages` barrel, on purpose: one eager `import { X } from '@pages'`
  would pull every page back into the main bundle, silently.
- **A page's stylesheet now loads AFTER Bootstrap and `styles/index.css`.** A
  page rule that ties with a global one wins on order — so never rely on order
  either way: state the winner with specificity (the "repeated to win on
  specificity" pattern). A page must import every sheet whose classes it uses;
  it can no longer borrow another page's CSS from the single bundle.
- **Shared sheets are eager**, imported in `App.tsx` in their old cascade slot
  before Bootstrap: `styles/{pagination,filterBar,dataTable,actionButtons,modal}.module.css`,
  `components/dateRangePicker.module.css`, `exchange/gen3.css`,
  `styles/tablePhone.css`. A CSS module also needs its path in
  `EAGER_CSS_MODULES` (`vite.config.ts`) — Vite drops a bare import of one.
- A rule meant for every page (`:global(.table) …` at top level) does not
  belong in a feature's module: it would apply only once that feature loads.

### Write it once — the second use goes in a shared hook

**If the same stateful UI behaviour is wanted on more than one page, it becomes a
custom hook before the second copy is written.** Not after. The second copy is
where the two versions start disagreeing, and the disagreement is invisible
until someone reports that one page behaves differently.

- Cross-feature hooks live at the **root** of `hooks/` (`useTheme.ts`,
  `useDateRangePicker.ts`, `useCardFilter.ts`). Feature hooks stay in
  `hooks/{feature}/`.
- The hook owns the **behaviour**, not the data: it takes no API call and no
  feature types, so any page can use it.
- A pure key/label derivation shared between the hook's callers goes in
  `helpers/{feature}/*.schema.ts` — never inlined twice
  (`groupKey()` is shared by the coverage cards and the filter that reads them).
- Shared **components** may own their own local UI state (open/closed,
  highlighted). That rule bans `useState` in **Pages**, not in `components/`.
  See `MultiSelectDropdown.tsx` and `SupplierPicker.tsx`.

Reference: `hooks/useCardFilter.ts` — a card strip that filters the table under
it, used by all three `exchange/manage/*` dashboards.

### Tables — one value per column, cards on a phone

Every table, new or touched, does both:

- **One value per cell.** Who did a step and when it happened are columns of
  their own — `Status`, `Status by`, `Status time` — never a second line under
  the badge. The headers and the cells' labels come from ONE column definition
  (reference: `ORDER_COL` in `helpers/aramex/aramex.schema.ts`), so they cannot
  drift apart.
- **Cards at ≤ 768px.** Every data `<td>` carries `data-label` = its column's
  header; a cell without one (actions, loading / empty rows) spans the card as a
  strip. The mechanism is the card-mode block of `.g3-table` in
  `pages/private/exchange/gen3.css`. A table styled by its own CSS module
  mirrors that block in the module instead of adding `.g3-table` — whose
  desktop rules override module cells (reference:
  `pages/private/aramex/aramex.module.css`).
- **Columns can be hidden.** Every list table is wired to
  `useColumnVisibility('<section>.<page>')` — `tableRef` on the `<table>`,
  `<ColumnPicker>` in its `FilterActions` (or `columns` on `FilterBar`). The
  columns are read from the `<thead>`, so header text is the saved key: renaming
  a header resets that column for everyone. See `frontend/DESIGN_SYSTEM.md`.

### Styling — nothing ships in browser defaults, and both themes are checked

The user has repeatedly had to restyle what was added. So every task that adds
or touches UI ends with a **style review** before it is reported done:

1. **No browser defaults.** Every control is in the project's look — native
   file buttons (`::file-selector-button`), bare `<button>`s, default selects,
   links. The project orange is **`--brand` (`#ff7a18`)** — the one orange, for
   buttons, controls, borders and accents alike (`--accent` is its old alias).
   Every colour, radius, height and font size is a token in `styles/base.css`;
   the rules for using them are in **`frontend/DESIGN_SYSTEM.md`**. Reuse the feature
   module's existing classes (`aramex.module.css`: `btnSubmit`, `btnReset`,
   `actionBtn`, `tablePhotoBtn` …) before writing new ones.
2. **Light AND dark.** The dark theme is `.dark-theme` on the root. Every colour
   a module sets — background, text, border, hover, focus, disabled — either
   comes from a theme variable or has a `:global(.dark-theme) …` counterpart.
   Read the rule for both themes; a white-on-white or black-on-black state is a
   bug even if the light theme looks right.
3. **Inside its container.** Match the neighbours: same height (inputs are
   40px in the Aramex forms), radius, font size, spacing; nothing overflows its
   column, and the ≤ 768px card view still reads.
4. **Prove it compiles**: `npx vite build --outDir <scratch>` — tsc does not read
   CSS — and say in the report which controls were styled and that both themes
   were checked. No browser here: name what the user should eyeball.

Reference: the file-input block at the end of
`pages/private/aramex/aramex.module.css` (orange `Choose File`, light + dark).

---

## ✅ Before saying it is done

1. **Baseline the build first.** `cd frontend ; npx tsc --noEmit -p tsconfig.app.json`
   — record the error count *before* changing anything, confirm it is unchanged
   after. **The baseline is now ZERO**: the 15 long-standing `TS6133` errors were
   cleared, so any error at all is one you introduced. `noUnusedLocals` and
   `noUnusedParameters` are on, and `jsx` is `react-jsx` — a bare
   `import React from 'react'` is dead weight, not a requirement.
2. **`npm run generate-swagger`** in `backend/` after touching routes — it is also a
   module-load smoke test. A grep proves the absence of a *string*; loading the
   module proves the absence of a *dependency*.
3. **Prove behaviour-preserving claims against the real database** — run old and new
   across several inputs including edge cases and empty results. Do not assert
   equivalence from reading the code.
4. Zero `any`, `import type` for every type-only import, no debug logs, no unused
   imports, Tailwind over inline styles.
5. **Style review** (see *Styling* above) for every UI change: no browser
   defaults, tokens (`--brand`, status tones, `--control-h` …) instead of hex,
   light **and** dark theme checked, CSS compiles.

---

## 🗄️ Database conventions

- `needs` is the **test** schema — DDL and DML may be run against it directly.
- `eva` is the **master** schema — write SQL scripts for manual review. The one
  exception the app itself exercises is `eva.reserved_stock` DML during allocation.
- **No `sequelize.sync()`** — hand-written numbered `.sql` in `backend/scripts/`.
- Unqualified table names resolve to whichever connection runs the query. Do not
  hardcode a schema name in ORM calls.

## 🚀 Running

`cd frontend ; npm run dev` (5175) · `cd backend ; npm run dev` (3003) ·
`cd agent ; python agent.py` (5050)

UI text is English.

## 🧰 Tooling (plugins in `.claude/settings.local.json`)

- **typescript-lsp** — read its diagnostics after each edit; they do not replace the `tsc` baseline check. Needs a global `typescript` 5.x (`npm i -g typescript@5.8.3`): TS 7 (native) ships no `tsserver.js` and the server fails to start. Backend `.js` files show `✶` hints (7016 missing `@types`, 6133 unused `req`) — informational, not errors; only `×` is an error. The first `findReferences` after start-up can return just the definition while the project loads — repeat it.
- **context7** — current docs for Sequelize / React / Vite. Send library names and API questions only, never project code, table names or data. IDs that answer well: Sequelize 6.37 → `/websites/sequelize/v6` (the `/sequelize/sequelize/v6.37.7` repo ID returns nothing for API questions); React 19 API → `/websites/react_dev_reference` (`/react/react/v19.1.0` is source + changelog). OAuth: if a call says "sign in again", the user re-authenticates via `/mcp`.
- **security-guidance** — project rules live in `.claude/claude-security-guidance.md`; keep that file in step with this one.
- Reviews use the built-in `/code-review` and `/simplify`, not the `code-review` / `code-simplifier` plugins: the first needs `gh` + an open PR, the second hard-codes `function`-over-arrow and no-try/catch rules that contradict this codebase.
