// Factory repository. Satu-satunya tempat yang memilih implementasi berdasarkan DATA_MODE (config/data-mode.ts).
// Hanya boleh diimpor oleh services/. JANGAN diimpor dari komponen UI.
import { DATA_MODE } from "@/config/data-mode";
import type { Repositories } from "./interfaces";
import { createMockRepositories } from "./mock";
import { createSupabaseRepositories } from "./supabase";

let cached: Repositories | undefined;

export function getRepositories(): Repositories {
  if (!cached) {
    cached = DATA_MODE === "SUPABASE" ? createSupabaseRepositories() : createMockRepositories();
  }
  return cached;
}
