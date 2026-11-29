# TrueSocial Studio

An independent full-stack educational web application built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Express 5**, and **Sequelize / MySQL**. It models a fictional dark-and-lime social strategy studio featuring original CSS geometric illustrations, cross-filtered campaign studies, a local service comparison shortlist, and a 100-point Channel-Mix Lab with optional SQL snapshot persistence.

> **Educational Concept Notice:** All campaigns, brands, services, and effort allocations are fictional educational content. Nothing is connected to real social accounts, ad platforms, email providers, or billing systems.

---

## Key Features

- **Home & Studio Pages**: Landing showcase, practice loop, FAQ accordion, About, Privacy / Data Limits, and 404 views.
- **Campaign Studies (`/work`, `/work/:slug`)**: Six fictional brand studies across three original CSS art families (`orbit`, `grid`, `ribbon`) with live search and category filtering (`All`, `Identity`, `Community`, `Editorial`).
- **Service Comparison (`/services`, `/services/:id`)**: Four service studies with a browser-persisted shortlist (`tsstudio-compare-v1`) capped at 3 items, individual removal, and shortlist reset.
- **Channel-Mix Lab (`/mix`)**: Six format sliders in 5-point increments requiring a total of **100 sample effort points** across at least **2 active channels**, persisted locally (`tsstudio-mix-v1`) with an example preset and local reset.
- **Optional SQL Snapshots (`POST /api/snapshots`)**: Stores an alias, selected campaign, 6-channel mix, server-recalculated totals, explicit consent flag, and UUID in MySQL.
- **Field Notes (`/journal`, `/journal/:slug`)**: Three bundled editorial notes explaining studio principles and system limits.
- **Responsive Accessible Navigation**: Keyboard-accessible skip link, mobile drawer (`Menu +` / `Menu −`) verified without horizontal overflow at `390px`, and native `<dialog>` alert/loading infrastructure.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Zod 4 |
| **Backend** | Node.js (22.12+ / 24+), Express 5, Sequelize 6, `mysql2`, Zod 4 |
| **Testing** | Node.js built-in test runner (`node --test`), Playwright E2E |

---

## Architecture

The repository uses **npm workspaces** (`frontend` and `backend`) organized in a **Feature-Based Flat Layered Architecture**:

```text
truesocialstudio/
├── package.json                                  # Root workspaces + proxy scripts
├── playwright.config.mjs                         # Cross-platform E2E configuration
├── frontend/
│   ├── vite.config.js                            # React + Tailwind v4 + /api dev proxy
│   └── src/
│       ├── App.jsx                               # Pure shell layout
│       ├── routes/lazyPages.jsx                  # React.lazy() route chunks + Suspense + ErrorBoundary
│       ├── pages/private/{feature}/              # Pure JSX views (< 150 lines, no hooks/fetch/inline styles)
│       ├── hooks/{feature}/                      # Feature state, effects & API orchestration
│       ├── services/{feature}/                   # API clients, localStorage & request deduplication
│       ├── helpers/{feature}/                    # Schemas, constants, pure derivations & global alert bus
│       ├── components/                           # Shared UI components (incl. native <dialog> GlobalAlert)
│       └── styles/index.css                      # Tailwind v4 @theme tokens & CSS geometric art
└── backend/
    └── src/
        ├── index.js                              # Express entry point & static SPA host
        ├── models/                               # Pure Sequelize schemas + models/index.js associations
        ├── services/{feature}/                   # Domain rules, Zod validation & Sequelize ORM queries
        ├── routes/                               # Thin Express Router controllers
        ├── middleware/                           # Cache headers, origin/JSON guards, rate limiting & errors
        ├── utils/                                # Sliding-window IP rate limiter
        └── scripts/                              # Initial SQL DDL & empty-schema database seeder
```

---

## Getting Started

### 1. Prerequisites
- **Node.js** `22.12+` or `24+`
- **MySQL 8 / TiDB Cloud** (optional — without database env vars, `/api/catalog` serves a labeled `static-preview` dataset and snapshot saves return `503`)

### 2. Installation & Environment
```sh
npm ci
cp .env.example .env
```

Configure `.env` with your dedicated database credentials (never commit `.env` or share secrets):

| Variable | Description | Default / Example |
|---|---|---|
| `PORT` | Backend HTTP port | `3031` |
| `APP_ORIGIN` | Allowed production origin(s), comma-separated | `http://127.0.0.1:3031` |
| `DB_HOST` | MySQL / TiDB host | `127.0.0.1` |
| `DB_PORT` | Database port | `4000` |
| `DB_NAME` | Dedicated empty schema name | `p03_02_truesocialstudio` |
| `DB_USER` | Database username | `root` |
| `DB_PASSWORD` | Database password | — |
| `DB_SSL` | Enable TLS 1.2+ verification (`true` / `false`) | `true` |

> **Note:** In non-production mode (`NODE_ENV !== "production"`), the backend automatically allows Vite dev origins (`http://localhost:5173` and `http://127.0.0.1:5173`) alongside `APP_ORIGIN` and `127.0.0.1:${PORT}`.

### 3. Database Setup (One-Time on an Empty Schema)
```sh
npm run db:setup
```
`setup.js` verifies the target schema is completely empty before creating tables (`Campaigns`, `Services`, `Channels`, `Notes`, `Snapshots`) and seeding initial catalog rows. Do **not** re-run it on an already populated schema.

### 4. Running Locally

**Development (two terminals):**
```sh
# Terminal 1 — Express API (port 3031)
npm run server

# Terminal 2 — Vite + Tailwind v4 dev server (port 5173, proxies /api -> 3031)
npm run dev
```

**Production Build & Single-Server Start:**
```sh
npm run build
npm start
```
Open `http://127.0.0.1:3031`.

---

## API & Data Model

### Endpoints
- `GET /api/catalog` — Returns `{ source: "database" | "static-preview", campaigns, services, channels, notes }`.
- `POST /api/snapshots` — Enforces allowed `Origin` (`403`), `application/json` Content-Type (`415`), `5 KB` JSON body limit (`413`), strict Zod validation (`400`), and in-memory IP rate limit of 12 requests/minute (`429`). Recalculates `total` and `activeChannels` on the server and inserts a new UUID-keyed row (`201`).

### Storage Boundaries
- **MySQL Tables**: `Campaigns`, `Services`, `Channels`, `Notes`, `Snapshots`. Every save appends a new row; there are no accounts, public snapshot listings, edits, or self-delete endpoints.
- **Browser `localStorage`**:
  - `tsstudio-compare-v1` — Stores up to 3 selected service IDs.
  - `tsstudio-mix-v1` — Stores the selected campaign ID and channel point map.
  - Clearing local state resets browser storage only and never deletes SQL records.

---

## Testing

```sh
# Unit & domain schema tests (Node test runner)
npm test

# Production Vite build (verifies lazy route chunks & Tailwind CSS)
npm run build

# End-to-end browser tests (requires configured DB + free port 3031)
npm run test:e2e
```

---

## Reference & Deviations

- **Visual Inspiration**: Dark/lime social strategy studio concept ([reference video](https://www.youtube.com/watch?v=nxOpl_76948)).
- **Independent Implementation**: Written from scratch without commercial templates, borrowed client logos, testimonials, pricing tables, or real metrics. Replaced photography with three original CSS geometric illustration systems and added the Service Comparison and Channel-Mix Lab with optional MySQL persistence.
