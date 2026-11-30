"use client";

import { useState } from "react";
import type { AreaKey } from "@/config/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

// Kerangka dashboard: sidebar + header + breadcrumb. Dipakai area member/staff/head/pic/admin.
export function DashboardShell({ area, children }: { area: AreaKey; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="min-h-screen md:flex">
      {open && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={close}
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
        />
      )}
      <aside
        className={`${open ? "block" : "hidden"} fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto border-r bg-white md:sticky md:top-0 md:block md:h-screen md:shrink-0`}
      >
        <Sidebar area={area} onNavigate={close} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header area={area} onMenuClick={() => setOpen(true)} />
        <main className="flex-1 p-4 md:p-6">
          <Breadcrumb area={area} />
          {children}
        </main>
      </div>
    </div>
  );
}
