import type { BaseEntity, IsoDate, IsoDateTime, SoftDeletable, Uuid } from "./common";

export const ASSET_STATUSES = ["in_use", "stored", "under_maintenance", "disposed"] as const;
export type AssetStatus = (typeof ASSET_STATUSES)[number];

export interface InventoryAsset extends BaseEntity, SoftDeletable {
  asset_number: string; // unik
  name: string;
  asset_category: string | null;
  brand: string | null;
  acquired_at: IsoDate | null;
  acquisition_cost: number | null; // rupiah
  procurement_item_id: Uuid | null;
  location_id: Uuid | null;
  condition: "good" | "fair" | "poor" | "damaged";
  status: AssetStatus;
  notes: string | null;
}

export const ASSET_MUTATION_TYPES = ["acquired", "moved", "condition_change", "disposed"] as const;
export type AssetMutationType = (typeof ASSET_MUTATION_TYPES)[number];

export interface InventoryMutation extends BaseEntity {
  asset_id: Uuid;
  mutation_type: AssetMutationType;
  from_location_id: Uuid | null;
  to_location_id: Uuid | null;
  mutated_at: IsoDateTime;
  mutated_by: Uuid | null;
  notes: string | null;
}

export const STOCK_OPNAME_STATUSES = ["draft", "in_progress", "completed"] as const;
export type StockOpnameStatus = (typeof STOCK_OPNAME_STATUSES)[number];

export interface StockOpname extends BaseEntity {
  opname_number: string;
  title: string;
  location_id: Uuid | null; // null = seluruh perpustakaan
  status: StockOpnameStatus;
  started_at: IsoDateTime | null;
  completed_at: IsoDateTime | null;
  conducted_by: Uuid | null;
  notes: string | null;
}

export interface StockOpnameItem extends BaseEntity {
  opname_id: Uuid;
  copy_id: Uuid;
  is_found: boolean | null; // null = belum diperiksa
  checked_at: IsoDateTime | null;
  checked_by: Uuid | null;
  notes: string | null;
}

export const MAINTENANCE_STATUSES = ["scheduled", "done", "cancelled"] as const;
export type MaintenanceStatus = (typeof MAINTENANCE_STATUSES)[number];

export interface AssetMaintenance extends BaseEntity {
  asset_id: Uuid;
  maintenance_date: IsoDate;
  description: string;
  cost: number | null; // rupiah
  performed_by: string | null;
  status: MaintenanceStatus;
  next_due_date: IsoDate | null;
}
