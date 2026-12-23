import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  ClipboardCheck,
  FolderKanban,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Project delivery, made clear",
  description:
    "Keep projects, tasks, client updates, and delivery progress in one focused workspace. Explore the interactive DevBoard portfolio demo.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DevBoard — Project delivery, made clear",
    description:
      "A focused project delivery workspace for freelancers and small development teams.",
    url: "/",
    images: [
      {
        url: "/images/devboard-dashboard.jpg",
        width: 1200,
        height: 675,
        alt: "DevBoard interactive project workspace",
      },
    ],
  },
};

const features = [
  {
    icon: FolderKanban,
    title: "Projects with context",
    description:
      "Keep project status, progress, due dates, and the technology behind the work visible in one place.",
  },
  {
    icon: ClipboardCheck,
    title: "Tasks that move delivery",
    description:
      "Organize work by status and priority, connect tasks to projects, and make the next action clear.",
  },
  {
    icon: MessageSquareText,
    title: "Clearer client communication",
    description:
      "Build a shared delivery rhythm around updates, decisions, feedback, and what happens next.",
  },
  {
    icon: Users,
    title: "A workspace built around people",
    description:
      "Shape the product around the relationship between a developer, a delivery team, and their clients.",
  },
];

const steps = [
  ["01", "Set up the project", "Capture the goal, scope, owner, and delivery date."],
  ["02", "Move work forward", "Break delivery into tasks, priorities, and visible progress."],
  ["03", "Keep everyone aligned", "Make project status and the next step easier to understand."],
];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#09090b] text-zinc-100">
      <header className="relative z-10 border-b border-white/7">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label="DevBoard home">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/15 font-mono text-sm font-bold text-indigo-300">
              &gt;_
            </span>
            <span className="text-sm font-semibold tracking-tight">DevBoard</span>
          </Link>
          <div className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#features" className="transition-colors hover:text-white">Features</a>
            <a href="#workflow" className="transition-colors hover:text-white">How it works</a>
            <a href="#demo" className="transition-colors hover:text-white">Live demo</a>
          </div>
          <Link
            href="/workspace"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-indigo-500 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-400 sm:px-4 sm:text-sm"
          >
            Open demo workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative isolate">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-150 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.2),transparent_62%)]"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16 lg:pb-28 lg:pt-28">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/8 px-3 py-1.5 text-xs font-medium text-indigo-200">
                <Sparkles className="h-3.5 w-3.5" />
                A clearer way to deliver projects
              </div>
              <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                Keep the work moving.
                <span className="mt-2 block text-zinc-500">Keep every client in the loop.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                DevBoard brings project progress, day-to-day tasks, and delivery visibility into one focused workspace for freelancers and small development teams.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/workspace"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-indigo-500 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/30 transition-colors hover:bg-indigo-400"
                >
                  Explore the interactive demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-white/10 bg-white/3 px-5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/7 hover:text-white"
                >
                  See what’s included
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> No sign-up required</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Browser-local demo</span>
                <span className="inline-flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-emerald-400" /> Try the workflows</span>
              </div>
            </div>

            <div id="demo" className="relative">
              <div className="absolute -inset-5 -z-10 rounded-3xl bg-indigo-500/10 blur-3xl" />
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[11px] text-zinc-500">DevBoard / Workspace</span>
                  <span className="rounded-md border border-emerald-400/20 bg-emerald-400/8 px-2 py-1 text-[10px] text-emerald-300">Demo</span>
                </div>
                <div className="grid grid-cols-[116px_1fr] sm:grid-cols-[145px_1fr]">
                  <aside className="border-r border-white/6 bg-[#0d0d10] p-3">
                    <div className="mb-5 flex items-center gap-2 text-xs font-semibold"><span className="text-indigo-300">&gt;_</span> DevBoard</div>
                    <div className="space-y-1 text-[10px]">
                      <div className="rounded-md bg-indigo-500/15 px-2 py-2 text-indigo-200">Overview</div>
                      <div className="px-2 py-2 text-zinc-500">Projects</div>
                      <div className="px-2 py-2 text-zinc-500">Tasks</div>
                    </div>
                    <div className="mt-8 rounded-lg border border-white/6 p-2">
                      <div className="text-[9px] text-zinc-500">WORKSPACE</div>
                      <div className="mt-1 text-[10px] text-zinc-300">Demo Workspace</div>
                    </div>
                  </aside>
                  <div className="min-w-0 p-3 sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div><p className="text-[10px] text-zinc-500">MONDAY, DECEMBER 23</p><h2 className="mt-1 text-sm font-semibold sm:text-base">Your workspace</h2><p className="mt-1 text-[10px] text-zinc-500">A clear view of delivery.</p></div>
                      <span className="rounded-md border border-white/8 px-2 py-1 text-[9px] text-zinc-400">Preview</span>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      {[
                        ["Projects", "06", "text-indigo-300"],
                        ["Open tasks", "09", "text-sky-300"],
                        ["Completed", "04", "text-emerald-300"],
                        ["Progress", "68%", "text-amber-300"],
                      ].map(([label, value, tone]) => (
                        <div key={label} className="rounded-lg border border-white/7 bg-white/2 p-3">
                          <p className="text-[9px] text-zinc-500">{label}</p>
                          <p className={`mt-2 font-mono text-xl font-semibold ${tone}`}>{value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 rounded-lg border border-white/7 p-3">
                      <div className="flex items-center justify-between"><p className="text-[10px] font-medium">Delivery progress</p><span className="text-[9px] text-zinc-500">This workspace</span></div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/8"><div className="h-full w-[68%] rounded-full bg-indigo-400" /></div>
                      <div className="mt-2 flex justify-between text-[9px] text-zinc-500"><span>In progress</span><span>68%</span></div>
                    </div>
                    <div className="mt-3 space-y-2">
                      {[
                        ["Client portal refresh", "In progress", "bg-indigo-400"],
                        ["API integration", "In review", "bg-amber-400"],
                      ].map(([name, status, dot]) => (
                        <div key={name} className="flex items-center justify-between gap-2 rounded-lg border border-white/6 px-3 py-2">
                          <span className="truncate text-[10px] text-zinc-300">{name}</span>
                          <span className="flex shrink-0 items-center gap-1.5 text-[9px] text-zinc-500"><span className={`h-1.5 w-1.5 rounded-full ${dot}`} />{status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] text-zinc-600">Illustrative workspace preview · Explore the live interactive demo to try real local changes</p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/6 bg-white/[0.015]">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 text-center sm:grid-cols-3 sm:px-8 sm:py-9">
            <div><p className="text-sm font-semibold text-zinc-200">One project view</p><p className="mt-1 text-xs text-zinc-500">Less context switching</p></div>
            <div><p className="text-sm font-semibold text-zinc-200">Visible next steps</p><p className="mt-1 text-xs text-zinc-500">Clearer delivery ownership</p></div>
            <div><p className="text-sm font-semibold text-zinc-200">Client-ready updates</p><p className="mt-1 text-xs text-zinc-500">Fewer status-chasing messages</p></div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-indigo-300 uppercase">Designed around delivery</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Everything connected to the work.</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">A practical foundation for keeping project scope, execution, and communication connected instead of scattered across unrelated tools.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-xl border border-white/8 bg-[#111114] p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300"><Icon className="h-4 w-4" /></span>
                <h3 className="mt-5 text-sm font-semibold text-zinc-100">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-zinc-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="border-y border-white/6 bg-[#0d0d10]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-indigo-300 uppercase">Simple workflow</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">From kickoff to delivery.</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map(([number, title, description]) => (
                <div key={number} className="rounded-xl border border-white/8 bg-white/[0.02] p-5">
                  <span className="font-mono text-xs text-indigo-300">{number}</span>
                  <h3 className="mt-5 text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-indigo-400/15 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.16),transparent_55%),#111114] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-indigo-300 uppercase">Try before you decide</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">See how your projects could feel in one workspace.</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">Explore sample projects, update tasks, and test the workflow. Your changes stay in your browser and never affect shared server data.</p>
            </div>
            <Link href="/workspace" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-indigo-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-400">
              Open interactive demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/7">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} DevBoard. Built by <a className="text-zinc-300 hover:text-white" href="https://oma-portfolio-chi.vercel.app/" target="_blank" rel="noreferrer">Omar Ahmad · OMA</a>.</p>
          <div className="flex items-center gap-4"><Link href="/workspace" className="hover:text-zinc-300">Demo workspace</Link><a href="https://oma-portfolio-chi.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-zinc-300">Portfolio</a></div>
        </div>
      </footer>
    </div>
  );
}
