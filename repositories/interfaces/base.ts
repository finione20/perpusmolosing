// Kontrak repository generik. Implementasi: repositories/mock dan repositories/supabase.
// Semua metode mengembalikan Result (tidak melempar error ke pemanggil).
import type { BaseEntity, CreateInput, ListQuery, PageResult, Result, UpdateInput, Uuid } from "@/types/common";

export interface Repository<T extends BaseEntity> {
  /** Daftar berhalaman. Baris yang sudah soft-delete tidak ikut. */
  list(query?: ListQuery): Promise<Result<PageResult<T>>>;
  getById(id: Uuid): Promise<Result<T>>;
  create(input: CreateInput<T>): Promise<Result<T>>;
  update(id: Uuid, input: UpdateInput<T>): Promise<Result<T>>;
  /** Soft delete bila entitas punya `deleted_at`; selain itu hapus fisik. */
  remove(id: Uuid): Promise<Result<{ id: Uuid }>>;
}
