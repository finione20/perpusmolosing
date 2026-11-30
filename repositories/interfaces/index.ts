import type { BookCopyRepository, BookRepository } from "./book";
import type { AnnouncementRepository, EventRepository, FaqRepository, GalleryRepository, PostRepository } from "./content";
import type { LibraryProfileRepository, StaffProfileRepository } from "./identity";

export type { Repository } from "./base";
export type * from "./book";
export type * from "./content";
export type * from "./identity";

// Kumpulan repository yang disediakan factory (repositories/index.ts). Tahap 6b menambah anggota, sirkulasi, dst.
export interface Repositories {
  books: BookRepository;
  bookCopies: BookCopyRepository;
  posts: PostRepository;
  announcements: AnnouncementRepository;
  events: EventRepository;
  galleries: GalleryRepository;
  faqs: FaqRepository;
  libraryProfile: LibraryProfileRepository;
  staffProfiles: StaffProfileRepository;
}
