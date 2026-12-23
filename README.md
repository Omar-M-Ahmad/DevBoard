<div align="center">

# `>_` DevBoard

**A client-ready project delivery workspace — presented as a fully interactive, browser-local portfolio demo.**

Built by **[Omar Ahmad (OMA)](https://oma-portfolio-chi.vercel.app/)** with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Live Demo](https://oma-devboard.vercel.app/) · [Developer Portfolio](https://oma-portfolio-chi.vercel.app/)

![DevBoard Dashboard](./public/images/devboard-dashboard.jpg)

</div>

---

## Product

Freelancers and small development teams often manage delivery across disconnected tools: project status in one place, tasks in another, client feedback in messages, and deliverables in file-sharing links. Clients then have limited visibility into progress, decisions, and what needs their attention.

DevBoard is designed around one clear workflow: **organize project work, make progress visible, and keep delivery updates in one workspace.**

The current portfolio build demonstrates the product experience with realistic, fictional workspace data. It is intentionally not a hosted multi-user service.

## Demo Experience

The demo starts with a populated workspace so visitors can explore without registration or setup.

- **Dashboard:** project and task summaries, progress indicators, activity feed, and illustrative weekly velocity.
- **Projects:** searchable project cards, delivery status, progress, technology tags, due dates, and project creation.
- **Tasks:** task creation, status and priority filtering, project association, inline status updates, and deletion.
- **Notifications:** mark individual notifications or all notifications as read.
- **Local persistence:** supported changes are stored in the visitor's browser and remain available on that browser until site data is cleared or the demo is reset.
- **Reset Demo Data:** restore the original sample workspace from the profile menu. The action asks for confirmation before replacing local changes.

### Demo data boundaries

- All names, projects, tasks, activity entries, and notifications are fictional sample data.
- Mutations run in the browser and are persisted locally. **They do not write to a server, shared database, or another visitor's browser.**
- There is no live authentication, multi-user collaboration, server-side API, cloud file storage, or third-party integration.
- The weekly velocity chart uses illustrative seed values. Other dashboard metrics are derived from the current local projects and tasks.
- Clearing browser/site storage removes local changes. Reset Demo Data restores the initial seed state.
- The demo is designed to demonstrate product workflows and interface behavior, not to represent a production security boundary.

## Architecture

The application separates the UI and domain operations from browser persistence. The current adapter uses namespaced, versioned browser storage for a small structured demo dataset. No database credentials or backend services are required.

```text
Next.js App Router
       |
       v
Interactive UI
Dashboard | Projects | Tasks | Notifications
       |
       v
DevBoard Provider
Domain mutations | derived state | activity | toast feedback
       |
       v
Browser Storage Adapter
Versioned localStorage keys
       |
       v
Current visitor's browser only

Future production adapter (not connected)
       |
       v
Authenticated API + PostgreSQL + tenant isolation
```

### Future database preparation

A PostgreSQL schema blueprint is maintained at [`database/schema.sql`](./database/schema.sql). It outlines the future domain model:

- Users, workspaces, and workspace memberships with owner/developer/client roles.
- Clients, projects, project members, milestones, and tasks.
- Deliverables with review states, comments, notifications, and activity logs.
- Workspace-scoped foreign keys and indexes to support tenant-aware queries.

**The SQL file is a preparation artifact only.** It has not been applied to a database. The demo does not connect to PostgreSQL, Supabase, Neon, or any other backend.

Before a commercial deployment, the schema must be introduced through reviewed migrations and completed with authentication integration, row-level authorization policies, tenant-isolation tests, secure file storage, backups, observability, and operational safeguards. The browser-local demo must never be treated as an authorization or data-protection layer.

## Technology

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Geist and Geist Mono |
| Persistence in demo | Browser localStorage |
| Future data store | PostgreSQL schema blueprint; not connected |
| Quality checks | ESLint, TypeScript, production build via GitHub Actions |
| Hosting | Vercel |

## Repository Structure

```text
.
├── database/
│   └── schema.sql                 # Future PostgreSQL schema blueprint (not applied)
├── public/
│   └── images/                    # Portfolio screenshots
├── src/
│   ├── app/
│   │   ├── page.tsx               # Product landing page (/)
│   │   ├── workspace/page.tsx     # Interactive dashboard (/workspace)
│   │   ├── projects/page.tsx      # Project management (/projects)
│   │   ├── tasks/page.tsx         # Task management (/tasks)
│   │   └── ...                    # Layout, metadata, sitemap and robots
│   ├── components/
│   │   ├── dashboard/             # Dashboard and sample velocity chart
│   │   ├── layout/                # Sidebar, topbar and application shell
│   │   ├── projects/              # Project views and creation flow
│   │   ├── providers/             # Shared client-side domain state
│   │   ├── tasks/                 # Task views and creation flow
│   │   └── ui/                    # Shared UI primitives and feedback
│   └── lib/
│       ├── mock-data.ts           # Fictional initial workspace dataset
│       ├── site-config.ts         # Centralized site and SEO configuration
│       ├── storage.ts             # Browser storage and utility functions
│       └── types.ts               # Domain types
├── .github/workflows/ci.yml       # Lint, type-check and production build
└── README.md
```

## Local Development

### Requirements

- Node.js 20 or later (use the version supported by the installed Next.js release).
- pnpm 12, as declared by the repository's `packageManager` field.

### Setup

```bash
git clone https://github.com/Omar-M-Ahmad/DevBoard.git
cd DevBoard
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
pnpm dev                # Start the development server
pnpm lint               # Run ESLint
pnpm exec tsc --noEmit  # Run TypeScript checks
pnpm build              # Create the production build
pnpm start              # Serve the production build
```

### Environment

The only optional public configuration is the canonical site URL:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

No database URL, API key, or backend secret is required for the portfolio demo.

## Quality and Release

GitHub Actions runs the repository's current quality gates on pushes to `main` and pull requests:

1. Install dependencies from the frozen pnpm lockfile.
2. Run ESLint.
3. Run TypeScript type checking.
4. Build the optimized Next.js application.

The repository does not currently claim a comprehensive unit, integration, or end-to-end test suite. Those tests should be added before enabling real client accounts, collaboration, file uploads, or production data.

Vercel is connected to the Git repository for deployment. A successful GitHub commit does not by itself prove the production deployment is ready; verify the deployment status and the live routes after each release.

## Security and Production Readiness

The current demo has no server-side user identity or authorization. Browser storage can be inspected and changed by the visitor. Do not put secrets, private customer information, payment details, or sensitive files in demo data.

A commercial version will require, at minimum:

- Authentication and verified identity.
- Server-side authorization and workspace/tenant isolation.
- PostgreSQL migrations and enforced database constraints.
- Private object storage with expiring access URLs and upload validation.
- Audit logging, backups, monitoring, rate limiting, and recovery procedures.
- Automated tests for permissions, data isolation, and core delivery workflows.

## Attribution and License

DevBoard is a private-source portfolio project created by **Omar Ahmad (OMA)**. The live demo is provided for evaluation of the product concept and implementation. Source code redistribution or reuse is not granted.
