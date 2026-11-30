import type { Announcement, Faq, Gallery, Post, PostType } from "@/types/content";
import type { Event } from "@/types/event";
import type { IsoDateTime, ListQuery, PageResult, Result } from "@/types/common";
import type { Repository } from "./base";

export interface PostRepository extends Repository<Post> {
  listPublished(query?: ListQuery & { type?: PostType }): Promise<Result<PageResult<Post>>>;
  getPublishedBySlug(slug: string): Promise<Result<Post>>;
}

export interface AnnouncementRepository extends Repository<Announcement> {
  /** Pengumuman `published` yang sedang berlaku pada waktu `now` (default: sekarang). Yang disematkan di atas. */
  listActive(now?: IsoDateTime): Promise<Result<Announcement[]>>;
}

export interface EventRepository extends Repository<Event> {
  /** Kegiatan berstatus published/ongoing/completed, terbaru dulu. */
  listPublished(query?: ListQuery): Promise<Result<PageResult<Event>>>;
  getPublishedBySlug(slug: string): Promise<Result<Event>>;
}

export interface GalleryRepository extends Repository<Gallery> {
  listPublished(): Promise<Result<Gallery[]>>;
}

export interface FaqRepository extends Repository<Faq> {
  listPublished(): Promise<Result<Faq[]>>;
}
