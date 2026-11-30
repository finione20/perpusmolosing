"use client";

import Link from "next/link";
import { APP_CONFIG } from "@/config/app";
import { AREAS, AREA_ORDER, type AreaKey } from "@/config/navigation";

interface HeaderProps {
  area: AreaKey;
  onMenuClick: () => void;
}

export function Header({ area, onMenuClick }: HeaderProps) {
  const current = AREAS[area];
  return (
    <header className="border-b bg-white">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Buka menu"
          className="rounded border px-2 py-1 text-sm md:hidden"
        >
          Menu
        </button>
        <Link href="/" className="font-semibold">
          {APP_CONFIG.shortName}
        </Link>
        <span className="hidden text-sm text-gray-500 sm:inline">{current.label}</span>
        <details className="relative ml-auto text-sm">
          <summary className="cursor-pointer select-none rounded border px-2 py-1">Pindah area</summary>
          <ul className="absolute right-0 z-50 mt-1 w-60 rounded border bg-white p-1 shadow">
            {AREA_ORDER.filter((key) => key !== area).map((key) => (
              <li key={key}>
                <Link href={AREAS[key].items[0].href} className="block rounded px-2 py-1 hover:bg-gray-100">
                  {AREAS[key].label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </div>
      <p className="border-t bg-yellow-50 px-4 py-1 text-xs text-yellow-900">
        Akses terbuka sementara: belum ada login dan pembatasan role (dibuat di Tahap 8). Data yang tampil
        bukan data resmi.
      </p>
    </header>
  );
}
