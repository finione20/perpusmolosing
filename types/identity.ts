import type { BaseEntity, IsoDate, Json, SoftDeletable, Uuid } from "./common";

export interface LibraryProfile extends BaseEntity {
  name: string;
  npp: string; // 7101123D0000006
  address: string | null;
  village: string | null;
  district: string | null;
  regency: string | null;
  province: string | null;
  country: string;
  phone: string | null;
  email: string | null;
  website: string | null;
  vision: string | null;
  mission: string | null;
  history: string | null;
  logo_url: string | null;
  operating_hours: Json | null;
  established_at: IsoDate | null;
  latitude: number | null;
  longitude: number | null;
}

export interface OrganizationUnit extends BaseEntity {
  code: string;
  name: string;
  parent_id: Uuid | null;
  description: string | null;
  sort_order: number;
}

export interface StaffPosition extends BaseEntity {
  code: string;
  name: string;
  description: string | null;
  is_leadership: boolean;
}

export const EMPLOYMENT_STATUSES = ["active", "on_leave", "resigned", "retired"] as const;
export type EmploymentStatus = (typeof EMPLOYMENT_STATUSES)[number];

export interface StaffProfile extends BaseEntity, SoftDeletable {
  user_id: Uuid; // unik: satu pengguna satu profil petugas
  staff_number: string | null;
  position_id: Uuid | null;
  unit_id: Uuid | null;
  employment_status: EmploymentStatus;
  start_date: IsoDate | null;
  end_date: IsoDate | null;
  bio: string | null;
  photo_url: string | null;
  show_on_public_page: boolean; // untuk halaman Struktur Organisasi
  sort_order: number;
}
