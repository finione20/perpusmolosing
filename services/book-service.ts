// Service koleksi buku. Tipis: normalisasi input, lalu panggil repository.
// Halaman/komponen UI memanggil service ini, bukan repository.
import { normalizeListQuery } from "@/lib/query";
import { getRepositories } from "@/repositories";
import type { BookCatalogQuery } from "@/repositories/interfaces";
import type { PageResult, Result, Uuid } from "@/types/common";
import type { BookCopy } from "@/types/collection";
import type { BookListItem } from "@/types/views";

export const CATALOG_PAGE_SIZE = 6;

export function listCatalog(query?: BookCatalogQuery): Promise<Result<PageResult<BookListItem>>> {
  return getRepositories().books.listCatalog(normalizeListQuery(query, CATALOG_PAGE_SIZE));
}

// Staf saja (guard akses menyusul di Tahap 8): data eksemplar memuat barcode dan nomor inventaris.
export function listCopiesOfBook(bookId: Uuid): Promise<Result<BookCopy[]>> {
  return getRepositories().bookCopies.listByBook(bookId);
}
