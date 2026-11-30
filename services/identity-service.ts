// Service identitas perpustakaan dan petugas yang tampil di halaman publik.
import { getRepositories } from "@/repositories";
import type { LibraryProfile } from "@/types/identity";
import type { Result } from "@/types/common";
import type { StaffPublicItem } from "@/types/views";

export function getLibraryProfile(): Promise<Result<LibraryProfile>> {
  return getRepositories().libraryProfile.get();
}

export function listPublicStaff(): Promise<Result<StaffPublicItem[]>> {
  return getRepositories().staffProfiles.listPublic();
}
