"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Terminal,
  X,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/lib/mock-data";
import { useDevBoard } from "@/components/providers/devboard-provider";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS = [
  { href: "/workspace", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
] as const;

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { projects, tasks } = useDevBoard();

  const activeTasksCount = tasks.filter((t) => t.status !== "Done").length;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const renderContent = (isMobile: boolean) => {
    const showLabels = isMobile || !collapsed;

    return (
      <div className="flex h-full flex-col bg-[#0c0c0f] text-zinc-200">
        {/* Brand Header */}
        <div
          className={`flex h-14 items-center border-b border-white/6 px-3 ${
            showLabels ? "justify-between" : "justify-center"
          }`}
        >
          <Link
            href="/"
            onClick={isMobile ? onCloseMobile : undefined}
            className="flex items-center gap-2.5 overflow-hidden rounded-lg px-1 py-1 transition-opacity hover:opacity-90"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </div>
            {showLabels ? (
              <div className="min-w-0">
                <span className="block truncate text-sm font-semibold tracking-tight text-zinc-100">
                  DevBoard
                </span>
              </div>
            ) : null}
          </Link>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/6 hover:text-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          ) : showLabels ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-white/6 hover:text-zinc-200"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex-1 space-y-1 p-2.5">
          {showLabels ? (
            <p className="px-2.5 pb-1.5 pt-2 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
              Workspace
            </p>
          ) : null}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            const badge =
              item.href === "/projects"
                ? projects.length
                : item.href === "/tasks"
                  ? activeTasksCount
                  : null;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={isMobile ? onCloseMobile : undefined}
                title={!showLabels ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center rounded-lg text-sm font-medium transition-colors ${
                  showLabels ? "justify-between px-2.5 py-2" : "justify-center p-2.5"
                } ${
                  active
                    ? "bg-white/8 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    : "text-zinc-400 hover:bg-white/4 hover:text-zinc-200"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300"
                    }`}
                    aria-hidden="true"
                  />
                  {showLabels ? <span>{item.label}</span> : null}
                </span>
                {showLabels && badge !== null ? (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-mono ${
                      active
                        ? "bg-indigo-500/20 text-indigo-300"
                        : "bg-white/4 text-zinc-500"
                    }`}
                  >
                    {badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Workspace Footer */}
        <div className="border-t border-white/6 p-2.5">
          {!isMobile && collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex w-full items-center justify-center rounded-lg p-2.5 text-zinc-500 transition-colors hover:bg-white/6 hover:text-zinc-200"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          ) : (
            <div className="rounded-xl border border-white/6 bg-white/2 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-200">
                  {DEVELOPER_PROFILE.workspace}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Demo
                </span>
              </div>
              <p className="mt-1 text-[11px] text-zinc-500">
                Sample data · saved in this browser
              </p>
              <a
                href="https://oma-portfolio-chi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex text-[10px] font-medium text-indigo-300 transition-colors hover:text-indigo-200"
              >
                Built by Omar Ahmad · OMA
              </a>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-white/6 transition-[width] duration-200 ease-out md:flex md:flex-col ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        <div className="sticky top-0 h-screen">{renderContent(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 border-r border-white/10 shadow-2xl">
            {renderContent(true)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
