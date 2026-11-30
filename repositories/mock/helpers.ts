// Pembantu umum untuk implementasi mock: pencarian, pengurutan, paginasi.
import type { ListQuery, PageResult } from "@/types/common";

export function matchesSearch(haystacks: ReadonlyArray<string | null | undefined>, search?: string): boolean {
  const needle = search?.trim().toLowerCase();
  if (!needle) return true;
  return haystacks.some((h) => (h ?? "").toLowerCase().includes(needle));
}

function compareValues(a: unknown, b: unknown): number {
  const aEmpty = a === null || a === undefined;
  const bEmpty = b === null || b === undefined;
  if (aEmpty && bEmpty) return 0;
  if (aEmpty) return 1; // nilai kosong selalu di belakang
  if (bEmpty) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "id");
}

export function sortRows<T>(items: T[], sortBy: string | undefined, dir: "asc" | "desc" = "asc"): T[] {
  if (!sortBy) return items;
  const sign = dir === "desc" ? -1 : 1;
  return [...items].sort((x, y) => {
    const a = (x as unknown as Record<string, unknown>)[sortBy];
    const b = (y as unknown as Record<string, unknown>)[sortBy];
    const aEmpty = a === null || a === undefined;
    const bEmpty = b === null || b === undefined;
    if (aEmpty || bEmpty) return compareValues(a, b); // kosong tetap di belakang, apa pun arahnya
    return sign * compareValues(a, b);
  });
}

export function paginate<T>(items: T[], query?: ListQuery): PageResult<T> {
  const page = Math.max(1, Math.floor(query?.page ?? 1));
  const pageSize = Math.min(100, Math.max(1, Math.floor(query?.page_size ?? 20)));
  const start = (page - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), total: items.length, page, page_size: pageSize };
}

export function isDeleted(row: unknown): boolean {
  const deletedAt = (row as { deleted_at?: string | null }).deleted_at;
  return deletedAt !== undefined && deletedAt !== null;
}
