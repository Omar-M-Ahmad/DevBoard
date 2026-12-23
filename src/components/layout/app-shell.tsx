"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DevBoardProvider } from "@/components/providers/devboard-provider";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { ToastContainer } from "@/components/ui/toast-container";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <DevBoardProvider>
      {pathname === "/" ? (
        children
      ) : (
      <div className="flex min-h-screen w-full bg-[#09090b] text-zinc-100">
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileMenuOpen}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar onOpenMobile={() => setMobileMenuOpen(true)} />
          <main className="mx-auto w-full max-w-350 flex-1 px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
        <ToastContainer />
      </div>
      )}
    </DevBoardProvider>
  );
}
