import type { BaseEntity, IsoDate, IsoDateTime, Uuid } from "./common";

export const ACTIVE_STATUSES = ["active", "inactive"] as const;
export type ActiveStatus = (typeof ACTIVE_STATUSES)[number];

export interface Supplier extends BaseEntity {
  name: string;
  contact_person: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  status: ActiveStatus;
}

export const PROCUREMENT_REQUEST_STATUSES = [
  "draft",
  "submitted",
  "approved",
  "rejected",
  "fulfilled",
  "cancelled",
] as const;
export type ProcurementRequestStatus = (typeof PROCUREMENT_REQUEST_STATUSES)[number];

export interface ProcurementRequest extends BaseEntity {
  request_number: string;
  requested_by: Uuid;
  title: string;
  description: string | null;
  justification: string | null;
  estimated_amount: number | null; // rupiah
  status: ProcurementRequestStatus;
  approved_by: Uuid | null;
  approved_at: IsoDateTime | null;
  rejection_reason: string | null;
}

export const PROCUREMENT_STATUSES = ["ordered", "partially_received", "received", "cancelled"] as const;
export type ProcurementStatus = (typeof PROCUREMENT_STATUSES)[number];

export interface Procurement extends BaseEntity {
  procurement_number: string;
  request_id: Uuid | null;
  supplier_id: Uuid | null;
  acquisition_source_id: Uuid | null;
  procurement_date: IsoDate;
  total_amount: number; // rupiah
  status: ProcurementStatus;
  received_at: IsoDate | null;
  notes: string | null;
}

export const PROCUREMENT_ITEM_TYPES = ["book", "asset", "other"] as const;
export type ProcurementItemType = (typeof PROCUREMENT_ITEM_TYPES)[number];

export interface ProcurementItem extends BaseEntity {
  procurement_id: Uuid;
  item_type: ProcurementItemType;
  title: string;
  book_id: Uuid | null;
  quantity: number;
  unit_price: number; // rupiah
  notes: string | null;
}
