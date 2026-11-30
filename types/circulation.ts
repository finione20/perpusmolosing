import type { BaseEntity, IsoDate, IsoDateTime, Uuid } from "./common";

export interface CirculationPolicy extends BaseEntity {
  member_category_id: Uuid;
  max_loan_items: number;
  loan_period_days: number;
  max_renewals: number;
  renewal_period_days: number;
  fine_per_day: number; // rupiah
  max_fine: number | null; // rupiah
  reservation_hold_days: number;
  is_active: boolean;
}

export const LOAN_STATUSES = ["active", "completed", "cancelled"] as const;
export type LoanStatus = (typeof LOAN_STATUSES)[number];

// Satu transaksi pinjam (header). Bisa banyak LoanItem.
export interface Loan extends BaseEntity {
  loan_number: string; // unik
  member_id: Uuid;
  loaned_by: Uuid | null; // petugas
  loan_date: IsoDateTime;
  status: LoanStatus;
  notes: string | null;
}

export const LOAN_ITEM_STATUSES = ["on_loan", "returned", "lost", "damaged"] as const;
export type LoanItemStatus = (typeof LOAN_ITEM_STATUSES)[number];

// Satu eksemplar dalam satu transaksi. Satu eksemplar hanya boleh punya SATU item aktif (on_loan).
export interface LoanItem extends BaseEntity {
  loan_id: Uuid;
  copy_id: Uuid;
  due_date: IsoDate;
  returned_at: IsoDateTime | null;
  status: LoanItemStatus;
  renewal_count: number;
}

export interface Return extends BaseEntity {
  loan_item_id: Uuid;
  returned_at: IsoDateTime;
  received_by: Uuid | null;
  condition_on_return: "good" | "fair" | "poor" | "damaged";
  notes: string | null;
}

export interface Renewal extends BaseEntity {
  loan_item_id: Uuid;
  previous_due_date: IsoDate;
  new_due_date: IsoDate;
  renewed_by: Uuid | null;
  renewed_at: IsoDateTime;
}

export const RESERVATION_STATUSES = ["pending", "ready", "fulfilled", "cancelled", "expired"] as const;
export type ReservationStatus = (typeof RESERVATION_STATUSES)[number];

export interface Reservation extends BaseEntity {
  member_id: Uuid;
  book_id: Uuid;
  status: ReservationStatus;
  reserved_at: IsoDateTime;
  ready_at: IsoDateTime | null;
  expires_at: IsoDateTime | null;
  fulfilled_loan_id: Uuid | null;
}

export const FINE_REASONS = ["overdue", "lost", "damaged"] as const;
export type FineReason = (typeof FINE_REASONS)[number];

export const FINE_STATUSES = ["unpaid", "partially_paid", "paid", "waived"] as const;
export type FineStatus = (typeof FINE_STATUSES)[number];

export interface Fine extends BaseEntity {
  member_id: Uuid;
  loan_item_id: Uuid | null;
  reason: FineReason;
  days_overdue: number | null;
  amount: number; // rupiah
  status: FineStatus;
  waived_by: Uuid | null;
  waived_reason: string | null;
}

export const PAYMENT_METHODS = ["cash", "transfer", "other"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export interface Payment extends BaseEntity {
  fine_id: Uuid;
  amount: number; // rupiah
  method: PaymentMethod;
  receipt_number: string | null;
  paid_at: IsoDateTime;
  received_by: Uuid | null;
  notes: string | null;
}
