// Normalisasi parameter daftar (halaman, ukuran halaman, pencarian) di lapisan service.
import type { ListQuery } from "@/types/common";

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

function toPositiveInt(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : fallback;
}

export function normalizeListQuery<Q extends ListQuery>(query: Q = {} as Q, defaultPageSize = DEFAULT_PAGE_SIZE): Q {
  const search = query.search?.trim();
  return {
    ...query,
    page: toPositiveInt(query.page, 1),
    page_size: Math.min(toPositiveInt(query.page_size, defaultPageSize), MAX_PAGE_SIZE),
    search: search ? search : undefined,
  };
}
