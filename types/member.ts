import type { BaseEntity, IsoDate, IsoDateTime, SoftDeletable, Uuid } from "./common";

export interface MemberCategory extends BaseEntity {
  code: string;
  name: string;
  description: string | null;
  membership_duration_months: number;
  is_active: boolean;
}

export const MEMBER_STATUSES = ["pending", "active", "suspended", "expired", "inactive"] as const;
export type MemberStatus = (typeof MEMBER_STATUSES)[number];

export const GENDERS = ["male", "female"] as const;
export type Gender = (typeof GENDERS)[number];

export interface Member extends BaseEntity, SoftDeletable {
  user_id: Uuid | null; // terisi bila anggota punya akun login
  member_number: string; // unik
  full_name: string;
  id_number: string | null; // NIK, data sensitif: batasi akses (RLS)
  gender: Gender | null;
  birth_place: string | null;
  birth_date: IsoDate | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  occupation: string | null;
  institution: string | null;
  category_id: Uuid;
  photo_url: string | null;
  status: MemberStatus;
  joined_at: IsoDate | null;
  expires_at: IsoDate | null;
}

export const CARD_STATUSES = ["active", "expired", "lost", "replaced", "revoked"] as const;
export type CardStatus = (typeof CARD_STATUSES)[number];

export interface MembershipCard extends BaseEntity {
  member_id: Uuid;
  card_number: string; // unik
  issued_at: IsoDate;
  expires_at: IsoDate | null;
  status: CardStatus;
  printed_at: IsoDateTime | null;
}

export const APPLICATION_STATUSES = ["submitted", "under_review", "approved", "rejected"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface MembershipApplication extends BaseEntity {
  user_id: Uuid | null;
  full_name: string;
  id_number: string | null;
  gender: Gender | null;
  birth_place: string | null;
  birth_date: IsoDate | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  occupation: string | null;
  institution: string | null;
  category_id: Uuid | null;
  status: ApplicationStatus;
  reviewed_by: Uuid | null;
  reviewed_at: IsoDateTime | null;
  rejection_reason: string | null;
  member_id: Uuid | null; // terisi setelah disetujui
}

export interface MembershipStatusHistory {
  id: Uuid;
  member_id: Uuid;
  old_status: MemberStatus | null;
  new_status: MemberStatus;
  reason: string | null;
  changed_by: Uuid | null;
  changed_at: IsoDateTime;
}
