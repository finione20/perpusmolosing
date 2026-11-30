// Repository mock generik berbasis array di memori. Meniru perilaku database:
// soft delete, kolom unik (konflik), updated_at otomatis.
// Data hanya hidup selama proses server berjalan; perubahan hilang saat restart.
import type { BaseEntity, CreateInput, ListQuery, PageResult, Result, UpdateInput, Uuid } from "@/types/common";
import { fail, ok } from "@/lib/result";
import type { Repository } from "../interfaces/base";
import { isDeleted, matchesSearch, paginate, sortRows } from "./helpers";

export interface MockOptions<T> {
  entity: string; // nama untuk pesan error, mis. "Buku"
  searchFields: ReadonlyArray<keyof T & string>;
  uniqueFields?: ReadonlyArray<keyof T & string>;
  softDelete?: boolean;
  defaultSort?: keyof T & string;
}

export class BaseMockRepository<T extends BaseEntity> implements Repository<T> {
  constructor(
    protected readonly rows: T[],
    protected readonly options: MockOptions<T>,
  ) {}

  /** Baris yang belum dihapus (soft delete). */
  protected live(): T[] {
    return this.rows.filter((r) => !isDeleted(r));
  }

  protected notFound(): Result<never> {
    return fail("not_found", `${this.options.entity} tidak ditemukan.`);
  }

  private findConflict(candidate: Partial<T>, ignoreId?: Uuid): keyof T | undefined {
    for (const field of this.options.uniqueFields ?? []) {
      const value = candidate[field];
      if (value === undefined || value === null) continue;
      if (this.live().some((r) => r.id !== ignoreId && r[field] === value)) return field;
    }
    return undefined;
  }

  async list(query?: ListQuery): Promise<Result<PageResult<T>>> {
    let items = this.live().filter((r) =>
      matchesSearch(
        this.options.searchFields.map((f) => String(r[f] ?? "")),
        query?.search,
      ),
    );
    items = sortRows(items, query?.sort_by ?? this.options.defaultSort, query?.sort_dir);
    const page = paginate(items, query);
    return ok({ ...page, items: page.items.map((r) => ({ ...r })) });
  }

  async getById(id: Uuid): Promise<Result<T>> {
    const row = this.live().find((r) => r.id === id);
    return row ? ok({ ...row }) : this.notFound();
  }

  async create(input: CreateInput<T>): Promise<Result<T>> {
    const conflict = this.findConflict(input as unknown as Partial<T>);
    if (conflict) return fail("conflict", `${this.options.entity} dengan ${String(conflict)} tersebut sudah ada.`);
    const now = new Date().toISOString();
    const row = {
      ...input,
      id: crypto.randomUUID(),
      created_at: now,
      updated_at: now,
      ...(this.options.softDelete ? { deleted_at: null } : {}),
    } as unknown as T;
    this.rows.push(row);
    return ok({ ...row });
  }

  async update(id: Uuid, input: UpdateInput<T>): Promise<Result<T>> {
    const row = this.live().find((r) => r.id === id);
    if (!row) return this.notFound();
    const conflict = this.findConflict(input as unknown as Partial<T>, id);
    if (conflict) return fail("conflict", `${this.options.entity} dengan ${String(conflict)} tersebut sudah ada.`);
    for (const [key, value] of Object.entries(input)) {
      if (value !== undefined) (row as unknown as Record<string, unknown>)[key] = value;
    }
    row.updated_at = new Date().toISOString();
    return ok({ ...row });
  }

  async remove(id: Uuid): Promise<Result<{ id: Uuid }>> {
    const row = this.live().find((r) => r.id === id);
    if (!row) return this.notFound();
    if (this.options.softDelete) {
      (row as unknown as { deleted_at: string }).deleted_at = new Date().toISOString();
    } else {
      this.rows.splice(this.rows.indexOf(row), 1);
    }
    return ok({ id });
  }
}
