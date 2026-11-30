"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveHref } from "@/lib/nav";

interface NavLinkProps {
  href: string;
  exact?: boolean;
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

// Tautan menu yang menandai halaman aktif (aria-current + kelas).
export function NavLink({
  href,
  exact = false,
  className = "",
  activeClassName = "",
  inactiveClassName = "",
  onClick,
  children,
}: NavLinkProps) {
  const pathname = usePathname() ?? "";
  const active = isActiveHref(pathname, href, exact);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? activeClassName : inactiveClassName}`.trim()}
    >
      {children}
    </Link>
  );
}
