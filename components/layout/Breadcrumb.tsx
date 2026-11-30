"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AREAS, findNavItem, type AreaKey } from "@/config/navigation";

interface Crumb {
  label: string;
  href?: string;
}

// Breadcrumb dibentuk dari config/navigation.ts (bukan dari teks URL).
export function Breadcrumb({ area }: { area: AreaKey }) {
  const pathname = usePathname() ?? "/";
  const areaConfig = AREAS[area];
  const home = areaConfig.items[0];
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const item = findNavItem(area, normalized);

  const crumbs: Crumb[] = [{ label: "Beranda", href: "/" }];
  if (area !== "public" && area !== "auth") {
    crumbs.push({ label: areaConfig.label, href: home.href });
  }
  if (item && item.href !== "/" && !(area !== "public" && area !== "auth" && item.href === home.href)) {
    crumbs.push({ label: item.label });
  }

  if (crumbs.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-1">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="hover:underline">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={isLast ? "text-gray-800" : ""}>
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
