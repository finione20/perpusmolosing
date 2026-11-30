import type { BaseEntity, IsoDateTime, Uuid } from "./common";

export const EVENT_STATUSES = ["draft", "published", "ongoing", "completed", "cancelled"] as const;
export type EventStatus = (typeof EVENT_STATUSES)[number];

export interface Event extends BaseEntity {
  title: string;
  slug: string;
  description: string | null;
  location: string | null;
  starts_at: IsoDateTime;
  ends_at: IsoDateTime | null;
  capacity: number | null;
  registration_required: boolean;
  cover_url: string | null;
  status: EventStatus;
  created_by: Uuid | null;
}

export const REGISTRATION_STATUSES = ["registered", "waitlisted", "cancelled"] as const;
export type RegistrationStatus = (typeof REGISTRATION_STATUSES)[number];

export interface EventRegistration extends BaseEntity {
  event_id: Uuid;
  member_id: Uuid | null;
  participant_name: string;
  contact: string | null;
  status: RegistrationStatus;
  registered_at: IsoDateTime;
}

export interface EventAttendance extends BaseEntity {
  registration_id: Uuid;
  attended_at: IsoDateTime;
  recorded_by: Uuid | null;
}

export interface EventCertificate extends BaseEntity {
  attendance_id: Uuid;
  certificate_number: string; // unik
  issued_at: IsoDateTime;
  file_url: string | null;
}
