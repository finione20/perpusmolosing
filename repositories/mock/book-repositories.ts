import type { Book, BookCopy } from "@/types/collection";
import type { PageResult, Result, Uuid } from "@/types/common";
import type { BookListItem } from "@/types/views";
import { ok } from "@/lib/result";
import type { BookCatalogQuery, BookCopyRepository, BookRepository } from "../interfaces/book";
import { BaseMockRepository } from "./base-mock-repository";
import { isDeleted, matchesSearch, paginate, sortRows } from "./helpers";
import type { MockData } from "./mock-data";

type BookLookup = Pick<MockData, "authors" | "book_authors" | "publishers" | "categories" | "book_copies">;

// Eksemplar yang tidak dihitung sebagai koleksi aktif.
const INACTIVE_COPY_STATUSES: ReadonlyArray<BookCopy["status"]> = ["lost", "withdrawn"];

export class MockBookRepository extends BaseMockRepository<Book> implements BookRepository {
  constructor(
    books: Book[],
    private readonly lookup: BookLookup,
  ) {
    super(books, { entity: "Buku", searchFields: ["title", "subtitle", "isbn", "call_number"], softDelete: true, defaultSort: "title" });
  }

  private toListItem(book: Book): BookListItem {
    const { authors, book_authors, publishers, categories, book_copies } = this.lookup;
    const authorNames = book_authors
      .filter((ba) => ba.book_id === book.id)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((ba) => authors.find((a) => a.id === ba.author_id)?.name)
      .filter((n): n is string => Boolean(n));
    const copies = book_copies.filter((c) => c.book_id === book.id && !isDeleted(c) && !INACTIVE_COPY_STATUSES.includes(c.status));
    return {
      id: book.id,
      title: book.title,
      subtitle: book.subtitle,
      cover_url: book.cover_url,
      authors: authorNames,
      category_name: categories.find((c) => c.id === book.category_id)?.name ?? null,
      publisher_name: publishers.find((p) => p.id === book.publisher_id)?.name ?? null,
      publication_year: book.publication_year,
      call_number: book.call_number,
      total_copies: copies.length,
      available_copies: copies.filter((c) => c.status === "available").length,
    };
  }

  async listCatalog(query?: BookCatalogQuery): Promise<Result<PageResult<BookListItem>>> {
    let items = this.live()
      .filter((b) => b.status === "published")
      .filter((b) => !query?.category_id || b.category_id === query.category_id)
      .map((b) => this.toListItem(b));
    items = items.filter((i) => matchesSearch([i.title, i.subtitle, i.call_number, ...i.authors], query?.search));
    items = sortRows(items, query?.sort_by ?? "title", query?.sort_dir);
    return ok(paginate(items, query));
  }
}

export class MockBookCopyRepository extends BaseMockRepository<BookCopy> implements BookCopyRepository {
  constructor(copies: BookCopy[]) {
    super(copies, { entity: "Eksemplar", searchFields: ["barcode", "inventory_number"], uniqueFields: ["barcode", "inventory_number"], softDelete: true, defaultSort: "barcode" });
  }

  async listByBook(bookId: Uuid): Promise<Result<BookCopy[]>> {
    return ok(this.live().filter((c) => c.book_id === bookId).map((c) => ({ ...c })));
  }
}
