import type { BaseEntity, IsoDateTime, Json, Uuid } from "./common";

export interface ReportTemplate extends BaseEntity {
  code: string;
  name: string;
  description: string | null;
  module: string;
  parameters_schema: Json | null;
  is_active: boolean;
}

export const REPORT_JOB_STATUSES = ["queued", "running", "completed", "failed"] as const;
export type ReportJobStatus = (typeof REPORT_JOB_STATUSES)[number];

export interface ReportJob extends BaseEntity {
  template_id: Uuid;
  requested_by: Uuid;
  parameters: Json | null;
  status: ReportJobStatus;
  file_url: string | null;
  started_at: IsoDateTime | null;
  completed_at: IsoDateTime | null;
  error_message: string | null;
}

// PK = key (bukan uuid)
export interface SystemSetting {
  key: string;
  value: Json;
  description: string | null;
  is_public: boolean;
  updated_by: Uuid | null;
  created_at: IsoDateTime;
  updated_at: IsoDateTime;
}
