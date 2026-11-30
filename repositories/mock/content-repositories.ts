import type { Announcement, Faq, Gallery, Post, PostType } from "@/types/content";
import type { Event } from "@/types/event";
import type { IsoDateTime, ListQuery, PageResult, Result } from "@/types/common";
import { fail, ok } from "@/lib/result";
import type { AnnouncementRepository, EventRepository, FaqRepository, GalleryRepository, PostRepository } from "../interfaces/content";
import { BaseMockRepository } from "./base-mock-repository";
import { matchesSearch, paginate, sortRows } from "./helpers";

const PUBLIC_EVENT_STATUSES: ReadonlyArray<Event["status"]> = ["published", "ongoing", "completed"];

export class MockPostRepository extends BaseMockRepository<Post> implements PostRepository {
  constructor(rows: Post[]) {
    super(rows, { entity: "Berita/artikel", searchFields: ["title", "excerpt"], uniqueFields: ["slug"], softDelete: true, defaultSort: "published_at" });
  }

  async listPublished(query?: ListQuery & { type?: PostType }): Promise<Result<PageResult<Post>>> {
    let items = this.live()
      .filter((p) => p.status === "published")
      .filter((p) => !query?.type || p.type === query.type)
      .filter((p) => matchesSearch([p.title, p.excerpt], query?.search));
    items = sortRows(items, query?.sort_by ?? "published_at", query?.sort_dir ?? "desc");
    return ok(paginate(items, query));
  }

  async getPublishedBySlug(slug: string): Promise<Result<Post>> {
    const row = this.live().find((p) => p.slug === slug && p.status === "published");
    return row ? ok({ ...row }) : fail("not_found", "Berita/artikel tidak ditemukan.");
  }
}

export class MockAnnouncementRepository extends BaseMockRepository<Announcement> implements AnnouncementRepository {
  constructor(rows: Announcement[]) {
    super(rows, { entity: "Pengumuman", searchFields: ["title"], defaultSort: "starts_at" });
  }

  async listActive(now: IsoDateTime = new Date().toISOString()): Promise<Result<Announcement[]>> {
    const t = Date.parse(now);
    const active = this.live()
      .filter((a) => a.status === "published")
      .filter((a) => (a.starts_at === null || Date.parse(a.starts_at) <= t) && (a.ends_at === null || Date.parse(a.ends_at) >= t))
      .sort((a, b) => Number(b.is_pinned) - Number(a.is_pinned) || Date.parse(b.starts_at ?? b.created_at) - Date.parse(a.starts_at ?? a.created_at));
    return ok(active.map((a) => ({ ...a })));
  }
}

export class MockEventRepository extends BaseMockRepository<Event> implements EventRepository {
  constructor(rows: Event[]) {
    super(rows, { entity: "Kegiatan", searchFields: ["title", "description"], uniqueFields: ["slug"], defaultSort: "starts_at" });
  }

  async listPublished(query?: ListQuery): Promise<Result<PageResult<Event>>> {
    let items = this.live()
      .filter((e) => PUBLIC_EVENT_STATUSES.includes(e.status))
      .filter((e) => matchesSearch([e.title, e.description], query?.search));
    items = sortRows(items, query?.sort_by ?? "starts_at", query?.sort_dir ?? "desc");
    return ok(paginate(items, query));
  }

  async getPublishedBySlug(slug: string): Promise<Result<Event>> {
    const row = this.live().find((e) => e.slug === slug && PUBLIC_EVENT_STATUSES.includes(e.status));
    return row ? ok({ ...row }) : fail("not_found", "Kegiatan tidak ditemukan.");
  }
}

export class MockGalleryRepository extends BaseMockRepository<Gallery> implements GalleryRepository {
  constructor(rows: Gallery[]) {
    super(rows, { entity: "Galeri", searchFields: ["title"], defaultSort: "sort_order" });
  }

  async listPublished(): Promise<Result<Gallery[]>> {
    return ok(sortRows(this.live().filter((g) => g.status === "published"), "sort_order").map((g) => ({ ...g })));
  }
}

export class MockFaqRepository extends BaseMockRepository<Faq> implements FaqRepository {
  constructor(rows: Faq[]) {
    super(rows, { entity: "FAQ", searchFields: ["question", "answer"], defaultSort: "sort_order" });
  }

  async listPublished(): Promise<Result<Faq[]>> {
    return ok(sortRows(this.live().filter((f) => f.status === "published"), "sort_order").map((f) => ({ ...f })));
  }
}
