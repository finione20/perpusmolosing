// Satu sumber konfigurasi mode data.
// MOCK     = data sementara (tanpa kredensial, aman untuk build)
// SUPABASE = database asli (butuh kredensial dan koneksi yang sudah diuji)
export type DataMode = "MOCK" | "SUPABASE";

function resolveDataMode(): DataMode {
  const raw = (process.env.DATA_MODE ?? "MOCK").toUpperCase();
  if (raw === "MOCK" || raw === "SUPABASE") return raw;
  // Nilai tidak dikenal: jatuh ke MOCK agar build tidak rusak.
  console.warn(`DATA_MODE "${raw}" tidak dikenal, memakai MOCK.`);
  return "MOCK";
}

export const DATA_MODE: DataMode = resolveDataMode();
export const isMockMode = DATA_MODE === "MOCK";
