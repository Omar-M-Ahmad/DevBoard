<div align="center">

# `>_` DevBoard

**A refined, local-first developer dashboard demo for tracking sample engineering projects, active tasks, priorities, and workflow metrics.**

Built by **[Omar Ahmad (OMA)](https://oma-portfolio-chi.vercel.app/)** with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** — with visual direction inspired by **Linear** and **Vercel**.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Lucide Icons](https://img.shields.io/badge/Icons-Lucide_React-f56565?style=flat-square)](https://lucide.dev/)

<br />

![DevBoard Dashboard Overview](./public/images/devboard-dashboard.jpg)

</div>

---

## The Problem

Modern engineering teams and solo developers frequently bounce between bloated project management suites, spreadsheets, and scattered note apps just to answer three simple questions:

1. **What projects are actively moving forward, and how close are they to shipping?**
2. **Which tasks are high-priority or blocked right now?**
3. **Is our delivery velocity trending in the right direction this week?**

Most existing dashboards add unnecessary friction: heavy bundles, complex onboarding, mandatory accounts, jarring visual clutter, and slow backend round-trips for everyday task updates.

---

## How DevBoard Solves It

DevBoard strips away noise and focuses on **speed, clarity, and developer ergonomics** — combining a dark, high-contrast UI with instant local-first persistence and clean, modular architecture.

| Pain Point | DevBoard Solution |
| --- | --- |
| **Scattered project & task tracking** | Unified workspace connecting **Dashboard**, **Projects**, and **Tasks** under a single collapsible shell with global `⌘K` / `Ctrl+K` search. |
| **Slow setup & mandatory backends** | **Local-first persistence** powered by `localStorage` with instant read/write updates, cross-tab synchronization, and zero server dependencies. |
| **React SSR hydration mismatches** | Uses React 19's **`useSyncExternalStore`** with immutable server snapshots and lazy client hydration — using separate server and client snapshots to avoid hydration mismatches. |
| **Cluttered, distracting interfaces** | Restrained Linear/Vercel-inspired palette (`#09090b` canvas, hairline borders, focused indigo/emerald/amber/rose accents) with crisp **Geist** typography. |
| **Poor mobile & keyboard ergonomics** | Responsive drawer navigation, stacked mobile task cards, accessible ARIA modals, Escape-key handling, focus-visible rings, and toast feedback. |
| **Weak discoverability & sharing** | Full App Router SEO setup: per-page title templates, OpenGraph & Twitter cards, dynamic `robots.txt`, `sitemap.xml`, web manifest, JSON-LD structured data, and a custom SVG `<Terminal />` favicon. |

---

## Product Preview

### 1. Dashboard — Overview & Weekly Velocity
KPI cards (**Total Projects**, **Active Tasks**, **Completed Tasks**, **Productivity**) that update when local data changes, an interactive chart with illustrative 7-day sample values, recent project progress, status distribution, and an activity timeline.

![DevBoard Dashboard View](./public/images/devboard-dashboard.jpg)

### 2. Projects — Roadmaps & Technology Stacks
A responsive 3-column card grid displaying project descriptions, status badges (`Active`, `Planning`, `On Hold`, `Completed`), progress bars, linked task counts, technology tags, and due dates — complete with instant search, status pill filters, and a validated **Create Project** modal.

![DevBoard Projects View](./public/images/devboard-projects.jpg)

### 3. Tasks — Tracker & Priority Management
A spacious desktop table (automatically converting to stacked cards on mobile) with inline status updates, signal-bar priority indicators (`Low`, `Medium`, `High`, `Urgent`), linked project badges, assignee & due date tracking, multi-criteria filtering, task creation modal, and delete actions with confirmation toasts.

![DevBoard Tasks View](./public/images/devboard-tasks.jpg)

---

## Core Features

- **Collapsible Navigation Shell** — Desktop sidebar collapse toggle, responsive mobile drawer, workspace badges showing project and open-task counts.
- **Global Command Search (`⌘K` / `Ctrl+K`)** — Jump directly to filtering projects and tasks from the sticky top bar.
- **Interactive Notifications** — Unread counter badge, individual read toggles, and "Mark all read" action persisted locally.
- **Local Analytics & Activity Feed** — Creating a project, adding/completing a task, or deleting a task immediately updates KPI cards, status distribution bars, and the activity timeline. The weekly velocity chart remains illustrative seed data.
- **Sensible Empty States & Feedback** — Actionable empty states when filters return no results, plus subtle bottom-right toast notifications for every mutation.
- **Zero-Bloat Charting** — Interactive weekly velocity chart built purely with semantic HTML & Tailwind CSS (no heavy charting library required).

---

## Demo Data & Boundaries

- The workspace is preloaded with **fictional sample projects, tasks, activity, notifications, and team members** so the interface is useful immediately.
- Changes are saved in the current browser using `localStorage`; they are **not** sent to a server and do not sync across devices or separate browsers.
- There is no authentication, shared team workspace, backend API, or live third-party integration. The app is a front-end portfolio demonstration, not a production project-management service.
- The weekly velocity chart uses illustrative seed values. Other dashboard counts are derived from the current local sample projects and tasks.

## Architecture & Data Flow

DevBoard keeps **Server Components** as the default for route entry points (`layout.tsx`, `page.tsx`, `projects/page.tsx`, `tasks/page.tsx`) so metadata and shells render cleanly on the server, while isolating interactivity inside focused Client Components.

```text
Browser Tab A / Tab B
        │
        ▼
  localStorage (devboard_*_v1)
        ▲
        │  sync via window "storage" event
┌───────┴──────────────────────────────────┐
│  DevBoardProvider (useSyncExternalStore) │
│   • getServerSnapshot → INITIAL_* data   │
│   • getSnapshot       → cached client    │
│   • mutations         → persist + toast  │
└───────┬──────────────────────────────────┘
        │
   ┌────┼─────────────┐
   ▼    ▼             ▼
Dashboard   Projects   Tasks
```

---

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Next.js 16.5 (App Router, Turbopack) | Routing, SSR metadata, sitemap/robots, asset optimization |
| **UI Library** | React 19.3 | Concurrent rendering & `useSyncExternalStore` persistence |
| **Language** | TypeScript 5 (Strict Mode) | End-to-end static typing with zero `any` |
| **Styling** | Tailwind CSS v4 | Design tokens via `@theme inline` & responsive utilities |
| **Icons** | Lucide React | Crisp, consistent iconography (`Terminal`, etc.) |
| **Fonts** | Geist & Geist Mono (`next/font/google`) | Clean geometric UI and monospace metrics |
| **Tooling** | ESLint 10 + `eslint-config-next` | React 19 & Core Web Vitals linting |

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Dark theme tokens & scrollbar/focus styles
│   ├── icon.svg                 # Custom <Terminal /> tab favicon
│   ├── layout.tsx               # Root layout, global SEO metadata & JSON-LD
│   ├── manifest.ts              # Web app manifest
│   ├── page.tsx                 # Dashboard route (/)
│   ├── robots.ts                # Search engine crawler rules (/robots.txt)
│   ├── sitemap.ts               # XML sitemap (/sitemap.xml)
│   ├── projects/
│   │   └── page.tsx             # Projects route (/projects)
│   └── tasks/
│       └── page.tsx             # Tasks route (/tasks)
├── components/
│   ├── dashboard/               # DashboardView & interactive VelocityChart
│   ├── layout/                  # AppShell, collapsible Sidebar & Topbar
│   ├── projects/                # ProjectsView, ProjectCard & CreateProjectModal
│   ├── providers/               # Hydration-safe DevBoardProvider context
│   ├── tasks/                   # TasksView & CreateTaskModal
│   └── ui/                      # Badges, ProgressBar, Modal, EmptyState & Toasts
└── lib/
    ├── mock-data.ts             # Initial realistic workspace seed data
    ├── site-config.ts           # Centralized SEO & site metadata config
    ├── storage.ts               # Safe localStorage helpers, date & ID utils
    └── types.ts                 # Strict TypeScript domain interfaces
```

---

## SEO & Accessibility

- **Dynamic Page Titles**: Using `title.template: "%s | DevBoard"`:
  - `/` → `Dashboard — Overview & Velocity | DevBoard`
  - `/projects` → `Projects — Roadmaps & Stacks | DevBoard`
  - `/tasks` → `Tasks — Tracker & Priorities | DevBoard`
- **Custom Tab Icon**: Crisp vector favicon (`src/app/icon.svg`) matching the sidebar `<Terminal />` brand mark.
- **Social & Search Readiness**: Canonical URLs, OpenGraph images, Twitter `summary_large_image` cards, `robots.txt`, `sitemap.xml`, web manifest, and Schema.org `WebApplication` JSON-LD.
- **Accessibility**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`), keyboard-accessible modals (`Escape` to close), explicit `aria-label` / `aria-pressed` / `aria-current` attributes, and visible focus rings.

---

## Getting Started

### Prerequisites
- **Node.js** 20+
- **pnpm** (recommended; matches `packageManager` in `package.json`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Omar-M-Ahmad/DevBoard.git
cd devboard

# 2. Install dependencies
pnpm install

# 3. Start the local development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables (Optional)

When deploying to your own domain, set `NEXT_PUBLIC_SITE_URL` so canonical URLs, `sitemap.xml`, `robots.txt`, and OpenGraph tags point to your live origin:

```env
NEXT_PUBLIC_SITE_URL=https://your-devboard-domain.com
```

## Continuous Integration

GitHub Actions runs the following quality gates on pushes to `main` and pull requests:

- ESLint
- TypeScript type checking
- Optimized production build

The project does not currently include an automated unit or end-to-end test suite.

### Available Scripts

```bash
pnpm dev                # Start development server with Turbopack
pnpm build              # Create an optimized production build
pnpm start              # Run the production server
pnpm lint               # Run ESLint across the codebase
pnpm exec tsc --noEmit  # Run strict TypeScript type checking
```

---

## Deployment

Deploy seamlessly to **Vercel** (zero configuration needed):

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
4. Click **Deploy**.

---

## Attribution & Usage

DevBoard is a private-source portfolio demonstration created by **Omar Ahmad (OMA)**. The live preview is provided to demonstrate the interface and local interactions. The source repository is private; redistribution and reuse of the source code are not granted.
