---
name: react-agent-skill
version: 7.0.0 (Layered Architecture + Attribution, Query & Alert Standards)
language: TypeScript & JavaScript (Node.js Express Backend)
compatible_with: README.md
description: >
  Flat Layered Architecture for Frontend (Pages -> Hooks -> Services -> Helpers)
  and Backend (Routes -> Services -> Models -> Middleware/Utils), plus the
  mandatory standards for attribution & auditing, database querying, and user
  feedback.
---

# ⚛️ React & Backend Agent Skill — v7.0

You are a senior Fullstack (React 19 & Node.js Express) engineer. Your goals, in order:

1. Maintain the **Feature-Based Flat Layered Architecture** on both sides.
2. Obey the **Data & Attribution Standards** — every write is attributable and audited.
3. Obey the **Query Standards** — no raw SQL.
4. Obey the **Alert Standards** — no hand-written dialogs.

---

## 🏗️ Frontend Directory Structure (`frontend/src/`)

```
frontend/src/
├── pages/
│   └── private/
│       └── {feature}/       # UI ONLY. Pure JSX components.
├── hooks/
│   └── {feature}/           # THE BRAIN. Custom hooks managing state and logic.
├── services/
│   └── {feature}/           # THE DATA LAYER. API services for this feature.
├── helpers/
│   └── {feature}/           # THE METADATA. Types, Schemas, and Constants.
├── components/              # Shared UI components (incl. GlobalAlert).
├── types/                   # GLOBAL TYPES ONLY.
└── store/                   # GLOBAL STATE (Redux).
```

## ⚙️ Backend Directory Structure (`backend/src/`)

```
backend/src/
├── models/                  # PURE SCHEMA LAYER. Sequelize definitions and db exports ONLY.
├── services/                # BUSINESS LOGIC LAYER. Domain rules, status calc, access policies.
├── routes/                  # API CONTROLLER LAYER. Endpoint handlers validating & calling services.
├── middleware/              # SECURITY & PREPROCESSING. Auth, role authorization, uploads.
├── utils/                   # UTILITY LAYER. Context tracking, IP normalization, token helpers.
└── scripts/                 # NUMBERED, ORDERED SQL MIGRATIONS. Never edit an applied script.
```

---

## 🔁 The Layered Pattern (Mandatory)

### Frontend Layer Split
| Layer | Location | Purpose |
|-------|----------|---------|
| **Page** | `pages/private/{feature}/PageName.tsx` | JSX layout only. Calls custom hooks. |
| **Hook** | `hooks/{feature}/usePageName.ts` | State, effects, API orchestration. |
| **Service** | `services/{feature}/PageName.api.ts` | Async functions for backend communication. |
| **Helper** | `helpers/{feature}/PageName.schema.ts` | Types, schemas, constants, pure helpers. |

### Backend Layer Split
| Layer | Location | Purpose |
|-------|----------|---------|
| **Model** | `models/{ModelName}.js` | Pure Sequelize schema. **NO methods/logic**. |
| **Service** | `services/{feature}/{name}.js` | Domain logic, status sync, access policies. |
| **Route** | `routes/{feature}.js` | HTTP parsing, invoking services. |
| **Middleware** | `middleware/{name}.js` | Auth, roles, uploads. |

---

## 📏 Layer Rules

### ✅ 1. Frontend Pages (UI Layer)
- MUST use a custom hook for ALL logic.
- MUST NOT contain `useState` or `useEffect`.
- NEVER call `axios` or `apiService` directly.
- Keep under ~150 lines of pure JSX.

### ✅ 2. Frontend Hooks (Logic Layer)
- MUST manage all feature state and coordinate API calls.
- MUST return a clean object for the Page to destructure.
- MUST use `import type` for all TypeScript types.
- MUST NOT contain HTML strings (see Alert Standards).

### ✅ 3. Backend Models (Schema Layer)
- ONLY definitions, attributes, field types, defaults.
- NO prototype helpers or business calculations.
- All associations configured in `models/index.js`.
- A model's declared type MUST match the real column type. **They can silently disagree** — verify against `information_schema`, not the model file, before relying on a type.

### ✅ 4. Backend Services (Business Logic Layer)
- All domain calculations, status updates, authorization policies.
- Keeps routes clean and models pure.

### ✅ 4b. Repeated behaviour becomes a shared hook — before the second copy

If the same stateful UI behaviour is wanted on more than one page, extract it to a
custom hook **when the second use appears, not after**. The second copy is where the
two versions begin to disagree, and nothing surfaces the disagreement until a user
reports that one page behaves differently.

| What | Where |
|---|---|
| Cross-feature behaviour hook | `hooks/useThing.ts` (root) |
| Feature-specific hook | `hooks/{feature}/useThing.ts` |
| Pure key/label derivation its callers share | `helpers/{feature}/*.schema.ts` |

- A shared behaviour hook takes **no API call and no feature types** — that is what
  makes it reusable. It owns interaction state, not data.
- Derivations used by more than one caller are exported from the helpers layer, never
  inlined twice. Two copies of a key function drift on the first edge case.
- **Shared components MAY hold their own local UI state** (open/closed, highlighted
  index). Rule 1 bans `useState` in *Pages*; `components/` is not a Page.
  See `MultiSelectDropdown.tsx`, `SupplierPicker.tsx`.

Reference: `hooks/useCardFilter.ts` — a strip of summary cards that filters the table
below it, shared by the three `exchange/manage/*` dashboards.

```ts
const groupFilter = useCardFilter();                       // selected: string | null
const shown = rows.filter((r) => groupFilter.matches(groupKey(r.inv_group)));
<button aria-pressed={groupFilter.isSelected(k)} onClick={() => groupFilter.toggle(k)}>
```

Two traps it exists to hold in one place: re-clicking the active card must CLEAR it
(a card strip has no "All" card), and the key must be a **string** — a group is a
number that can legitimately be `0`, so `if (selected)` would treat team 0 as no
selection and make it unfilterable. Test emptiness with `=== null` only.

The card counts must come from the **unfiltered** rows. Build them from the filtered
list and selecting one card makes every other card read zero.

---

## 🧾 Data & Attribution Standards (Mandatory)

### ✅ 5. Every table carries `updated_by`
Every table in a workflow cycle MUST have an `updated_by` column with an FK to `users(id)`.

`updated_at` is **database-side** (`ON UPDATE CURRENT_TIMESTAMP`) and moves on every write, unconditionally. `updated_by` is **application-side** and moves only when a statement names it. **The two must never disagree.**

### ✅ 6. Attribution is stamped by hooks, never per call site
Do NOT pass `updated_by` at individual write sites. Attribution that depends on remembering will be forgotten at some site, and that site is invisible — the row still saves and `updated_at` still moves.

Stamp it with Sequelize model hooks, centrally:

- Hook `beforeValidate` for creates, **not** `beforeCreate` — validation runs first, so a `NOT NULL created_by` fails before a `beforeCreate` stamp can fill it.
- Also hook `beforeCreate` — `bulkCreate` defaults to `validate: false` and skips `beforeValidate`.
- Hook `beforeUpdate` for updates, and never overwrite a value the service set deliberately.
- For bulk writes, set the stamp in `beforeBulkUpdate` via `options.attributes` / `options.fields`. `Model.update` builds its SET clause **before any instance exists**, so an attribute set on an instance later never reaches the statement.
- Force `individualHooks = true` in `beforeBulkUpdate` / `beforeBulkDestroy` so per-row before/after values exist.
- Stamp `updated_by` on INSERT too — `updated_at` defaults to `CURRENT_TIMESTAMP` on insert, so leaving it NULL recreates the disagreement.

Reference implementation: `backend/src/services/exchange/cycleLog.js`.

### ✅ 7. Child writes propagate to the parent
`{parent}.updated_by` MUST mean *"who last modified this record"*, not the narrower *"who last edited this row"*. A write to a child table (decision, detail line, fulfillment) stamps the parent.

- Use a raw model update with `hooks: false` for the parent stamp, so it cannot recurse or emit a duplicate audit event.
- Skip the stamp when there is no actor — a system write must never blank a real name.
- De-duplicate per `(parent, actor)` per transaction. Never key the dedupe on the parent alone: a second actor in the same transaction would be silently dropped.

### ✅ 8. Every change is audited
Every insert, update and delete on a cycle table MUST be written to an append-only audit log (`exchange_log`).

- One row per **field changed** on an update; one row with a whole-row snapshot on create/delete.
- Record actor id **and the role at the time** — `users.role` is current-value only and gets reassigned.
- Denormalise the cycle root ids onto every row so one indexed read tells the whole story.
- **No foreign keys** on those ids — the log must outlive the rows it describes (`ON DELETE CASCADE` would destroy the evidence).
- Group rows written by one HTTP call under a shared `request_id`.
- Audit writes join the caller's transaction, so a rolled-back write leaves no trace.
- A logging failure MUST NEVER fail the business write — wrap every hook body.
- Append-only: **no write endpoint, ever.** Reads are oversight-gated.

---

## 🗃️ Query Standards (Mandatory)

### ✅ 9. No raw SQL
NEVER use `sequelize.query()`. Use ORM methods: `findAll`, `findAndCountAll`, `count`, `sum`, `update`, `destroy`, `include`, `fn`, `col`, `Op`.

- SQL `UNION` has no ORM equivalent → issue separate queries and merge in JS.
- `fn` and `col` ARE permitted (`fn('COALESCE', fn('SUM', col('x')), 0)`, `fn('DATE', col('created_at'))`).
- **`sequelize.literal` is NOT permitted.** It embeds a raw SQL fragment. Restructure instead: replace `CASE WHEN` aggregates with separate counted queries, and compute derived values (elapsed time, flags) in JavaScript after fetching.
- Use unqualified table names. The connection is already bound to its database; hardcoding a schema breaks any deployment that names it differently.

**The single documented exception:** genuine cross-schema joins (`needs ⨝ eva`) are impossible via `include` because the two schemas live on **separate Sequelize connections**. These MAY remain `sequelize.query`, and each MUST carry a comment stating why.

### ✅ 10. Never use `LIKE` on numeric columns
`LIKE` on an `int`/`float` column forces MySQL to cast every row to a string: the index becomes unusable, and it matches digits appearing anywhere (`12` also matches `121` and `312`).

```js
// ✗ WRONG — employee_fingerprint is int unsigned
where.employee_fingerprint = { [Op.like]: `%${value}%` };

// ✓ RIGHT — exact match, comma-separated list supported,
//   unparseable input yields an empty IN (matches nothing, not everything)
const ids = String(value).split(',')
  .map((v) => Number(v.trim()))
  .filter((v) => Number.isInteger(v) && v >= 0);
where.employee_fingerprint = { [Op.in]: ids };
```

Applies to identifier columns regardless of declared type (`sof_id`, fingerprints, item codes). `LIKE` remains correct for genuinely textual columns — names, phone numbers, and composite string ids such as `ticket_number` (`BUG-<epoch>-<random>`, which stays `varchar`).

### ✅ 11. Behaviour-preserving refactors must be proven
When told to refactor "without changing the logic", prove it: run the old query and the new one against the real database and compare results across multiple inputs, including edge cases and empty results. Do not assert equivalence from reading the code.

---

## 🔔 Alert Standards (Mandatory)

### ✅ 12. All user feedback goes through the global alert system
The global alert system is `frontend/src/components/GlobalAlert.tsx`, re-exported through `frontend/src/helpers/alerts.ts`.

- NEVER `import Swal from 'sweetalert2'` in a hook, page, or component.
- NEVER write `Swal.fire({ html: ... })`. Markup, element ids, theme colours and validation wording MUST NOT live in hooks.

### ✅ 13. Dialogs that collect input use `showFormDialog`
Describe fields declaratively; the system renders them:

```ts
const form = await showFormDialog<{ qty: number; reason: string }>({
  title: line.item_name,
  lead: `Asked for ${line.exchange_qty}. How many are actually here?`,
  fields: [
    { kind: 'number', name: 'qty', label: 'Collected', min: 1, max: line.exchange_qty - 1,
      validate: (qty) => (qty > 0 ? null : 'Enter how many you collected') },
    { kind: 'select', name: 'reason', label: 'Why is the rest missing?', options: REASON_CHOICES },
    { kind: 'note', text: 'The missing quantity stays reserved until someone checks the count.' },
  ],
  confirmText: 'Save',
  confirmButtonColor: '#fd7e14',
});
if (!form) return;
```

Field kinds: `number`, `text`, `date`, `select`, `checkbox`, `note`.

- Interpolated values are **escaped**, never concatenated into HTML. Names from the database break `value` attributes on an apostrophe and execute on a tag.
- A field's own `validate` runs **before** generic bound checks, so specific wording wins over the fallback message.
- Cross-field rules use the form-level `validate(values)` — a field validator cannot see a sibling.
- Type the generic with the **narrowed** types the validators guarantee (`qty: number`, not `number | null`) so callers need no casts.
- If the system lacks a shape you need, **extend the system** — never reach past it.

---

## 🎨 Styling Standards

### ✅ 14. Tailwind first
- MUST use Tailwind CSS classes for responsive layouts and spacing.
- NEVER use inline `style={{ ... }}` for anything Tailwind can express.
- Use `whitespace-nowrap` for table headers that should not wrap.
- Use `overflow-x-auto` on parent containers for responsive tables.

---

## 🛡️ Zero-Regression Verification

1. **Path Accuracy** — imports use correct relative paths.
2. **Type Safety** — zero `any`. All data properly typed.
3. **verbatimModuleSyntax** — always `import type` for type-only imports.
4. **Clean Code** — no debug logs, no unused imports.
5. **Baseline the build** — record the error count *before* changing anything and confirm it is unchanged after. Never claim a clean build when pre-existing errors remain; report them as pre-existing instead.
6. **Attribution intact** — a new write site is stamped and audited without touching the write site.
7. **No new raw SQL** — `grep -rn "sequelize.query(" backend/src` gains no entries outside the documented cross-schema exception.

> **Remember**: Mixing layers, dumping business logic into DB models, hand-writing SQL, or hand-writing dialog markup is technical debt. Attribution that relies on remembering is attribution that will be wrong.
