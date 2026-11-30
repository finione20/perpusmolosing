import type { Book, BookCopy } from "@/types/collection";
import type { ListQuery, PageResult, Result, Uuid } from "@/types/common";
import type { BookListItem } from "@/types/views";
import type { Repository } from "./base";

export interface BookCatalogQuery extends ListQuery {
  category_id?: Uuid;
}

export interface BookRepository extends Repository<Book> {
  /** Katalog publik: hanya buku `published` dan belum dihapus, lengkap dengan penulis dan jumlah eksemplar. */
  listCatalog(query?: BookCatalogQuery): Promise<Result<PageResult<BookListItem>>>;
}

export interface BookCopyRepository extends Repository<BookCopy> {
  listByBook(bookId: Uuid): Promise<Result<BookCopy[]>>;
}
