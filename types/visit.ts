import type { BaseEntity, IsoDateTime, Uuid } from "./common";

export interface VisitorCategory extends BaseEntity {
  code: string;
  name: string;
  is_active: boolean;
}

export interface VisitPurpose extends BaseEntity {
  code: string;
  name: string;
  is_active: boolean;
}

export interface Visit extends BaseEntity {
  member_id: Uuid | null; // null = pengunjung non-anggota
  visitor_name: string;
  visitor_category_id: Uuid | null;
  purpose_id: Uuid | null;
  visited_at: IsoDateTime;
  checked_out_at: IsoDateTime | null;
  recorded_by: Uuid | null;
  notes: string | null;
}
