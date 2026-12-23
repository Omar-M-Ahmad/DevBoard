"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Check,
  Menu,
  Search,
  RotateCcw,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/lib/mock-data";
import { useDevBoard } from "@/components/providers/devboard-provider";

const PAGE_TITLES: Record<string, string> = {
  "/workspace": "Dashboard",
  "/projects": "Projects",
  "/tasks": "Tasks",
};

export function Topbar({ onOpenMobile }: { onOpenMobile: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    resetDemoData,
    globalSearch,
    setGlobalSearch,
  } = useDevBoard();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((item) => !item.read).length;
  const pageTitle = PAGE_TITLES[pathname] ?? "DevBoard";

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (pathname === "/workspace" && globalSearch.trim()) {
      router.push("/projects");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-white/6 bg-[#09090b]/85 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Trigger + Page Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/6 hover:text-zinc-100 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-zinc-500 sm:inline">DevBoard</span>
          <span className="hidden text-zinc-700 sm:inline">/</span>
          <span className="font-medium text-zinc-100">{pageTitle}</span>
          <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500 sm:text-[11px]">
            by
            <a
              href="https://oma-portfolio-chi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
            >
              OMA
            </a>
          </span>
        </div>
      </div>

      {/* Right: Search, Notifications, Profile */}
      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="relative hidden w-full max-w-xs sm:block"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={globalSearch}
            onChange={(event) => setGlobalSearch(event.target.value)}
            placeholder="Search projects & tasks..."
            aria-label="Search projects and tasks"
            className="h-8 w-full rounded-lg border border-white/8 bg-[#111114] pr-12 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-indigo-500/60 focus:bg-[#141418] focus:outline-none"
          />
          {globalSearch ? (
            <button
              type="button"
              onClick={() => setGlobalSearch("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-zinc-500 hover:text-zinc-200"
            >
              <X className="h-3 w-3" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border border-white/10 bg-white/4 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
              ⌘K
            </kbd>
          )}
        </form>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            aria-expanded={notifOpen}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/6 bg-white/2 text-zinc-400 transition-colors hover:bg-white/6 hover:text-zinc-100"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 ring-2 ring-[#09090b]"
              />
            ) : null}
          </button>

          {notifOpen ? (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-white/10 bg-[#121216] shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between border-b border-white/6 px-4 py-3">
                <span className="text-xs font-semibold text-zinc-100">
                  Notifications
                  {unreadCount > 0 ? (
                    <span className="ml-2 rounded-full bg-indigo-500/20 px-1.5 py-0.5 font-mono text-[10px] text-indigo-300">
                      {unreadCount}
                    </span>
                  ) : null}
                </span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-400 transition-colors hover:text-indigo-300"
                  >
                    <Check className="h-3 w-3" />
                    Mark all read
                  </button>
                ) : null}
              </div>
              <div className="divide-y divide-white/5">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => markNotificationRead(item.id)}
                    className={`flex w-full items-start gap-2.5 px-4 py-3 text-left transition-colors hover:bg-white/4 ${
                      item.read ? "opacity-65" : ""
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        item.read ? "bg-transparent" : "bg-indigo-400"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-medium text-zinc-100">
                          {item.title}
                        </p>
                        <span className="shrink-0 text-[10px] text-zinc-500">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-4 text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* User Profile */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            className="flex h-8 items-center gap-2 rounded-lg border border-white/6 bg-white/2 px-2 transition-colors hover:bg-white/6"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-500/20 font-mono text-[10px] font-semibold text-indigo-300">
              {DEVELOPER_PROFILE.initials}
            </span>
            <span className="hidden text-xs font-medium text-zinc-200 lg:inline">
              {DEVELOPER_PROFILE.name.split(" ")[0]}
            </span>
          </button>

          {profileOpen ? (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#121216] p-1.5 shadow-2xl shadow-black/60">
              <div className="border-b border-white/6 px-2.5 py-2">
                <p className="text-xs font-medium text-zinc-100">
                  {DEVELOPER_PROFILE.name}
                </p>
                <p className="truncate text-[11px] text-zinc-500">
                  OMA · Portfolio Demo
                </p>
              </div>
              <div className="pt-1.5">
                <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400">
                  <User className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{DEVELOPER_PROFILE.role}</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Local demo workspace</span>
                </div>
              </div>
              <div className="mt-1 border-t border-white/6 pt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const confirmed = window.confirm(
                      "Restore the original demo data? Your local projects, tasks, and notification changes will be replaced."
                    );
                    if (confirmed) {
                      resetDemoData();
                      setProfileOpen(false);
                    }
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-zinc-400" />
                  Reset demo data
                </button>
                <p className="px-2.5 pb-1 text-[10px] leading-4 text-zinc-500">
                  Resets this browser only. Nothing is changed on a server.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
