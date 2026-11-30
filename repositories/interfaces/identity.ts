import type { LibraryProfile, StaffProfile } from "@/types/identity";
import type { Result, UpdateInput } from "@/types/common";
import type { StaffPublicItem } from "@/types/views";
import type { Repository } from "./base";

// Profil perpustakaan hanya satu baris, jadi bukan Repository generik.
export interface LibraryProfileRepository {
  get(): Promise<Result<LibraryProfile>>;
  update(input: UpdateInput<LibraryProfile>): Promise<Result<LibraryProfile>>;
}

export interface StaffProfileRepository extends Repository<StaffProfile> {
  /** Petugas aktif dengan `show_on_public_page = true`, berurut `sort_order`. */
  listPublic(): Promise<Result<StaffPublicItem[]>>;
}
