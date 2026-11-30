import type { BaseEntity, IsoDateTime, Json, SoftDeletable, Uuid } from "./common";

export const ROLE_CODES = [
  "super_admin",
  "person_in_charge",
  "library_head",
  "administration_staff",
  "collection_staff",
  "circulation_staff",
  "member",
] as const;
export type RoleCode = (typeof ROLE_CODES)[number];

export const USER_STATUSES = ["active", "inactive", "suspended"] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

// Profil aplikasi. `id` = auth.users.id (Supabase Auth), bukan duplikasi akun login.
export interface User extends BaseEntity, SoftDeletable {
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  status: UserStatus;
  last_login_at: IsoDateTime | null;
}

export interface Role extends BaseEntity {
  code: RoleCode;
  name: string;
  description: string | null;
  is_system: boolean;
}

export interface Permission extends BaseEntity {
  code: string; // mis. "books.create" (daftar resmi di config/permissions, Tahap 8)
  name: string;
  module: string;
  description: string | null;
}

// Tabel penghubung (PK gabungan user_id + role_id)
export interface UserRole {
  user_id: Uuid;
  role_id: Uuid;
  assigned_by: Uuid | null;
  assigned_at: IsoDateTime;
}

// Tabel penghubung (PK gabungan role_id + permission_id)
export interface RolePermission {
  role_id: Uuid;
  permission_id: Uuid;
  created_at: IsoDateTime;
}

export interface AuditLog {
  id: Uuid;
  actor_id: Uuid | null;
  action: string; // mis. "loan.create"
  entity_type: string;
  entity_id: string | null;
  old_data: Json | null;
  new_data: Json | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: IsoDateTime;
}
