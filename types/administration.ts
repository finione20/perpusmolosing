import type { BaseEntity, IsoDate, IsoDateTime, Uuid } from "./common";

export const INCOMING_LETTER_STATUSES = ["received", "dispositioned", "archived"] as const;
export type IncomingLetterStatus = (typeof INCOMING_LETTER_STATUSES)[number];

export interface IncomingLetter extends BaseEntity {
  agenda_number: string;
  letter_number: string | null;
  sender: string;
  letter_date: IsoDate | null;
  received_at: IsoDate;
  subject: string;
  summary: string | null;
  file_url: string | null; // Supabase Storage
  status: IncomingLetterStatus;
  received_by: Uuid | null;
}

export const OUTGOING_LETTER_STATUSES = ["draft", "approved", "sent", "archived"] as const;
export type OutgoingLetterStatus = (typeof OUTGOING_LETTER_STATUSES)[number];

export interface OutgoingLetter extends BaseEntity {
  letter_number: string | null;
  recipient: string;
  letter_date: IsoDate | null;
  subject: string;
  summary: string | null;
  file_url: string | null;
  status: OutgoingLetterStatus;
  created_by: Uuid | null;
  approved_by: Uuid | null;
}

export const DISPOSITION_STATUSES = ["pending", "in_progress", "done"] as const;
export type DispositionStatus = (typeof DISPOSITION_STATUSES)[number];

export interface LetterDisposition extends BaseEntity {
  incoming_letter_id: Uuid;
  from_user_id: Uuid;
  to_user_id: Uuid;
  instruction: string;
  due_date: IsoDate | null;
  status: DispositionStatus;
  completed_at: IsoDateTime | null;
}

export const ARCHIVE_VISIBILITIES = ["internal", "restricted", "public"] as const;
export type ArchiveVisibility = (typeof ARCHIVE_VISIBILITIES)[number];

export interface DocumentArchive extends BaseEntity {
  title: string;
  archive_category: string | null;
  document_number: string | null;
  document_date: IsoDate | null;
  description: string | null;
  file_url: string | null;
  visibility: ArchiveVisibility;
  archived_by: Uuid | null;
}
