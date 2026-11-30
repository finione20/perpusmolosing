import type { BaseEntity, IsoDate, IsoDateTime, SoftDeletable, Uuid } from "./common";

export interface Author extends BaseEntity {
  name: string;
  bio: string | null;
}

export interface Publisher extends BaseEntity {
  name: string;
  city: string | null;
  address: string | null;
}

export interface Category extends BaseEntity {
  name: string;
  slug: string;
  parent_id: Uuid | null;
  description: string | null;
}

export interface Subject extends BaseEntity {
  name: string;
  slug: string;
}

export const CLASSIFICATION_SCHEMES = ["DDC"] as const;
export type ClassificationScheme = (typeof CLASSIFICATION_SCHEMES)[number];

export interface Classification extends BaseEntity {
  scheme: ClassificationScheme;
  code: string; // mis. "005.133"
  name: string;
  parent_id: Uuid | null;
  level: number;
}

export interface Location extends BaseEntity {
  code: string;
  name: string;
  description: string | null;
  parent_id: Uuid | null;
}

export const ACQUISITION_TYPES = ["purchase", "donation", "exchange", "grant", "other"] as const;
export type AcquisitionType = (typeof ACQUISITION_TYPES)[number];

export interface AcquisitionSource extends BaseEntity {
  name: string;
  type: AcquisitionType;
  description: string | null;
}

export const BOOK_STATUSES = ["draft", "published", "archived"] as const;
export type BookStatus = (typeof BOOK_STATUSES)[number];

// Satu judul (bibliografi). Eksemplar fisik ada di BookCopy.
export interface Book extends BaseEntity, SoftDeletable {
  title: string;
  subtitle: string | null;
  isbn: string | null;
  publisher_id: Uuid | null;
  publication_year: number | null;
  edition: string | null;
  language: string;
  pages: number | null;
  abstract: string | null;
  cover_url: string | null;
  category_id: Uuid | null;
  classification_id: Uuid | null;
  call_number: string | null;
  status: BookStatus;
}

export const AUTHOR_ROLES = ["author", "editor", "translator", "illustrator"] as const;
export type AuthorRole = (typeof AUTHOR_ROLES)[number];

// Tabel penghubung (PK gabungan book_id + author_id + role)
export interface BookAuthor {
  book_id: Uuid;
  author_id: Uuid;
  role: AuthorRole;
  sort_order: number;
}

// Tabel penghubung TAMBAHAN (tidak ada di daftar awal, dibutuhkan relasi buku-subjek)
export interface BookSubject {
  book_id: Uuid;
  subject_id: Uuid;
}

// Tabel penghubung TAMBAHAN untuk menu "Buku favorit" anggota
export interface BookFavorite {
  member_id: Uuid;
  book_id: Uuid;
  created_at: IsoDateTime;
}

export const COPY_CONDITIONS = ["good", "fair", "poor", "damaged"] as const;
export type CopyCondition = (typeof COPY_CONDITIONS)[number];

export const COPY_STATUSES = [
  "available",
  "on_loan",
  "reserved",
  "in_repair",
  "lost",
  "withdrawn",
] as const;
export type CopyStatus = (typeof COPY_STATUSES)[number];

// Eksemplar fisik. barcode dan inventory_number WAJIB unik.
export interface BookCopy extends BaseEntity, SoftDeletable {
  book_id: Uuid;
  barcode: string;
  inventory_number: string;
  location_id: Uuid | null;
  acquisition_source_id: Uuid | null;
  acquired_at: IsoDate | null;
  price: number | null; // rupiah
  condition: CopyCondition;
  status: CopyStatus;
  notes: string | null;
}

export const MOVEMENT_TYPES = ["acquired", "moved", "repaired", "withdrawn", "lost", "found"] as const;
export type MovementType = (typeof MOVEMENT_TYPES)[number];

export interface CollectionMovement extends BaseEntity {
  copy_id: Uuid;
  movement_type: MovementType;
  from_location_id: Uuid | null;
  to_location_id: Uuid | null;
  moved_by: Uuid | null;
  moved_at: IsoDateTime;
  notes: string | null;
}
