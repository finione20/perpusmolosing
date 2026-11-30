// Tipe dasar bersama. Penamaan field = snake_case, SAMA dengan kolom database (lihat docs/DECISIONS.md).
export type Uuid = string;
export type IsoDate = string; // "YYYY-MM-DD"
export type IsoDateTime = string; // ISO 8601, mis. "2026-12-01T08:00:00Z"

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Timestamps {
  created_at: IsoDateTime;
  updated_at: IsoDateTime;
}

export interface BaseEntity extends Timestamps {
  id: Uuid;
}

// Soft delete: baris tidak dihapus fisik, hanya diberi tanda waktu.
export interface SoftDeletable {
  deleted_at: IsoDateTime | null;
}

// Input pembuatan/perubahan: kolom yang diisi sistem dikeluarkan.
export type CreateInput<T> = Omit<T, "id" | "created_at" | "updated_at" | "deleted_at">;
export type UpdateInput<T> = Partial<CreateInput<T>>;

// Hasil operasi service/repository yang konsisten (tanpa melempar error ke UI).
export const ERROR_CODES = [
  "not_found",
  "validation",
  "unauthenticated",
  "forbidden",
  "conflict",
  "not_implemented",
  "unavailable",
  "unknown",
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export interface AppError {
  code: ErrorCode;
  message: string;
  details?: unknown;
}

export type Result<T> = { ok: true; data: T } | { ok: false; error: AppError };

export interface PageParams {
  page: number; // mulai dari 1
  page_size: number;
}

export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
}

export interface ListQuery extends Partial<PageParams> {
  search?: string;
  sort_by?: string;
  sort_dir?: "asc" | "desc";
}
