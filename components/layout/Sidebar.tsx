"use client";

import { AREAS, type AreaKey } from "@/config/navigation";
import { NavLink } from "@/components/layout/NavLink";

interface SidebarProps {
  area: AreaKey;
  onNavigate?: () => void;
}

// Menu dibaca dari config/navigation.ts. Menyembunyikan menu BUKAN keamanan (lihat Tahap 8).
export function Sidebar({ area, onNavigate }: SidebarProps) {
  const current = AREAS[area];
  return (
    <nav aria-label={`Menu ${current.label}`} className="p-3">
      <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
        {current.label}
      </p>
      <ul className="space-y-0.5">
        {current.items.map((item, index) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              exact={index === 0}
              onClick={onNavigate}
              className="block rounded px-2 py-1.5 text-sm"
              activeClassName="bg-blue-50 font-semibold text-blue-800"
              inactiveClassName="text-gray-700 hover:bg-gray-100"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
