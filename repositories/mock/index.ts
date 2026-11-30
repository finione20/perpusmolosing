import type { Repositories } from "../interfaces";
import { MockBookCopyRepository, MockBookRepository } from "./book-repositories";
import { MockAnnouncementRepository, MockEventRepository, MockFaqRepository, MockGalleryRepository, MockPostRepository } from "./content-repositories";
import { MockLibraryProfileRepository, MockStaffProfileRepository } from "./identity-repositories";
import { mockData } from "./mock-data";

// Salinan data seed (agar mutasi mock tidak mengubah sumber). Berlaku selama proses server hidup.
export function createMockRepositories(): Repositories {
  const data = structuredClone(mockData);
  return {
    books: new MockBookRepository(data.books, data),
    bookCopies: new MockBookCopyRepository(data.book_copies),
    posts: new MockPostRepository(data.posts),
    announcements: new MockAnnouncementRepository(data.announcements),
    events: new MockEventRepository(data.events),
    galleries: new MockGalleryRepository(data.galleries),
    faqs: new MockFaqRepository(data.faqs),
    libraryProfile: new MockLibraryProfileRepository(data.library_profiles),
    staffProfiles: new MockStaffProfileRepository(data.staff_profiles, data),
  };
}
