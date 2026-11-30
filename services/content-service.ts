// Service konten publik (berita, pengumuman, kegiatan, galeri, FAQ).
import { normalizeListQuery } from "@/lib/query";
import { getRepositories } from "@/repositories";
import type { Announcement, Faq, Gallery, Post, PostType } from "@/types/content";
import type { Event } from "@/types/event";
import type { ListQuery, PageResult, Result } from "@/types/common";

export function listPublishedPosts(query?: ListQuery & { type?: PostType }): Promise<Result<PageResult<Post>>> {
  return getRepositories().posts.listPublished(normalizeListQuery(query, 10));
}

export function getPostBySlug(slug: string): Promise<Result<Post>> {
  return getRepositories().posts.getPublishedBySlug(slug);
}

export function listActiveAnnouncements(): Promise<Result<Announcement[]>> {
  return getRepositories().announcements.listActive();
}

export function listPublishedEvents(query?: ListQuery): Promise<Result<PageResult<Event>>> {
  return getRepositories().events.listPublished(normalizeListQuery(query, 10));
}

export function getEventBySlug(slug: string): Promise<Result<Event>> {
  return getRepositories().events.getPublishedBySlug(slug);
}

export function listPublishedGallery(): Promise<Result<Gallery[]>> {
  return getRepositories().galleries.listPublished();
}

export function listPublishedFaqs(): Promise<Result<Faq[]>> {
  return getRepositories().faqs.listPublished();
}
