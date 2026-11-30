// Helper murni untuk menentukan menu aktif. Tidak bergantung pada React/Next.
export function isActiveHref(pathname: string, href: string, exact = false): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (exact || href === "/") return path === href;
  return path === href || path.startsWith(href + "/");
}
