// Pembacaan environment variable terpusat.
// Kehadiran variabel BUKAN bukti Supabase terkoneksi; koneksi harus diuji terpisah.
export const publicEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
} as const;

// SERVER ONLY. Jangan diimpor dari komponen client.
export function getServiceRoleKey(): string {
  return process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
}

export const hasSupabaseCredentials =
  publicEnv.supabaseUrl !== "" && publicEnv.supabaseAnonKey !== "";
