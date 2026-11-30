import type { BaseEntity, IsoDate, IsoDateTime, SoftDeletable, Uuid } from "./common";

export const CONTENT_STATUSES = ["draft", "published", "archived"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const POST_TYPES = ["news", "article"] as const;
export type PostType = (typeof POST_TYPES)[number];

export interface Post extends BaseEntity, SoftDeletable {
  type: PostType;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_url: string | null;
  status: ContentStatus;
  published_at: IsoDateTime | null;
  author_id: Uuid | null;
}

export interface Announcement extends BaseEntity {
  title: string;
  content: string;
  starts_at: IsoDateTime | null;
  ends_at: IsoDateTime | null;
  is_pinned: boolean;
  status: ContentStatus;
  created_by: Uuid | null;
}

export interface Banner extends BaseEntity {
  title: string;
  image_url: string;
  link_url: string | null;
  sort_order: number;
  starts_at: IsoDateTime | null;
  ends_at: IsoDateTime | null;
  status: ContentStatus;
}

export interface Gallery extends BaseEntity {
  title: string;
  description: string | null;
  image_url: string;
  event_id: Uuid | null;
  taken_at: IsoDate | null;
  sort_order: number;
  status: ContentStatus;
}

export interface Faq extends BaseEntity {
  question: string;
  answer: string;
  sort_order: number;
  status: ContentStatus;
}

export const FEEDBACK_STATUSES = ["new", "read", "responded", "archived"] as const;
export type FeedbackStatus = (typeof FEEDBACK_STATUSES)[number];

export interface Feedback extends BaseEntity {
  name: string;
  email: string | null;
  subject: string | null;
  message: string;
  rating: number | null; // 1-5
  status: FeedbackStatus;
  responded_by: Uuid | null;
  responded_at: IsoDateTime | null;
}

export const DIGITAL_ACCESS_LEVELS = ["public", "members"] as const;
export type DigitalAccessLevel = (typeof DIGITAL_ACCESS_LEVELS)[number];

export interface DigitalCollection extends BaseEntity, SoftDeletable {
  title: string;
  description: string | null;
  creator: string | null;
  category_id: Uuid | null;
  book_id: Uuid | null; // bila versi digital dari buku fisik
  file_url: string | null; // Supabase Storage
  file_type: string | null; // mis. "application/pdf"
  file_size_bytes: number | null;
  cover_url: string | null;
  access_level: DigitalAccessLevel;
  status: ContentStatus;
  published_at: IsoDateTime | null;
}

export const NOTIFICATION_TYPES = ["info", "loan_due", "reservation_ready", "fine", "system"] as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

export interface Notification extends BaseEntity {
  user_id: Uuid;
  type: NotificationType;
  title: string;
  message: string;
  link_url: string | null;
  is_read: boolean;
  read_at: IsoDateTime | null;
}
