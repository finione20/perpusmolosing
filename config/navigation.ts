// SUMBER TUNGGAL rute dan navigasi. Halaman, menu, dan breadcrumb (Tahap 4) membaca dari sini.
// Catatan: ini baru struktur rute. Pembatasan akses per role dibuat di Tahap 8.
export type AreaKey = "public" | "auth" | "member" | "staff" | "head" | "pic" | "admin";

export interface NavItem {
  label: string;
  href: string;
}

export interface AreaConfig {
  key: AreaKey;
  label: string;
  basePath: string;
  items: NavItem[];
}

export const AREAS: Record<AreaKey, AreaConfig> = {
  public: {
    key: "public",
    label: "Website Publik",
    basePath: "/",
    items: [
      { label: "Beranda", href: "/" },
      { label: "Profil perpustakaan", href: "/profil" },
      { label: "Visi dan misi", href: "/visi-misi" },
      { label: "Struktur organisasi", href: "/struktur-organisasi" },
      { label: "Katalog buku", href: "/katalog" },
      { label: "Koleksi digital", href: "/koleksi-digital" },
      { label: "Berita dan artikel", href: "/berita" },
      { label: "Pengumuman", href: "/pengumuman" },
      { label: "Kegiatan", href: "/kegiatan" },
      { label: "Galeri", href: "/galeri" },
      { label: "Kontak", href: "/kontak" },
    ],
  },
  auth: {
    key: "auth",
    label: "Akses Akun",
    basePath: "/",
    items: [
      { label: "Masuk", href: "/login" },
      { label: "Daftar anggota", href: "/daftar" },
    ],
  },
  member: {
    key: "member",
    label: "Dashboard Anggota",
    basePath: "/member",
    items: [
      { label: "Dashboard", href: "/member" },
      { label: "Profil", href: "/member/profil" },
      { label: "Kartu anggota", href: "/member/kartu-anggota" },
      { label: "Buku dipinjam", href: "/member/buku-dipinjam" },
      { label: "Riwayat peminjaman", href: "/member/riwayat" },
      { label: "Reservasi", href: "/member/reservasi" },
      { label: "Buku favorit", href: "/member/favorit" },
      { label: "Koleksi digital", href: "/member/koleksi-digital" },
      { label: "Notifikasi", href: "/member/notifikasi" },
    ],
  },
  staff: {
    key: "staff",
    label: "Dashboard Petugas",
    basePath: "/staff",
    items: [
      { label: "Dashboard", href: "/staff" },
      { label: "Manajemen buku", href: "/staff/buku" },
      { label: "Katalogisasi", href: "/staff/katalogisasi" },
      { label: "Klasifikasi DDC", href: "/staff/ddc" },
      { label: "Manajemen eksemplar", href: "/staff/eksemplar" },
      { label: "Keanggotaan", href: "/staff/keanggotaan" },
      { label: "Peminjaman", href: "/staff/peminjaman" },
      { label: "Pengembalian", href: "/staff/pengembalian" },
      { label: "Reservasi", href: "/staff/reservasi" },
      { label: "Kunjungan", href: "/staff/kunjungan" },
      { label: "Pengadaan", href: "/staff/pengadaan" },
      { label: "Inventaris", href: "/staff/inventaris" },
      { label: "Persuratan", href: "/staff/persuratan" },
      { label: "Kegiatan", href: "/staff/kegiatan" },
      { label: "Berita", href: "/staff/berita" },
      { label: "Laporan", href: "/staff/laporan" },
    ],
  },
  head: {
    key: "head",
    label: "Dashboard Kepala Perpustakaan",
    basePath: "/head",
    items: [
      { label: "Dashboard monitoring", href: "/head" },
      { label: "Monitoring petugas", href: "/head/petugas" },
      { label: "Persetujuan", href: "/head/persetujuan" },
      { label: "Statistik", href: "/head/statistik" },
      { label: "Evaluasi", href: "/head/evaluasi" },
      { label: "Laporan", href: "/head/laporan" },
    ],
  },
  pic: {
    key: "pic",
    label: "Dashboard Penanggung Jawab",
    basePath: "/pic",
    items: [
      { label: "Ringkasan perpustakaan", href: "/pic" },
      { label: "Statistik", href: "/pic/statistik" },
      { label: "Laporan tahunan", href: "/pic/laporan-tahunan" },
      { label: "Program dan kegiatan", href: "/pic/program" },
      { label: "Anggaran", href: "/pic/anggaran" },
      { label: "Arsip dokumen", href: "/pic/arsip" },
    ],
  },
  admin: {
    key: "admin",
    label: "Super Admin",
    basePath: "/admin",
    items: [
      { label: "Dashboard Super Admin", href: "/admin" },
      { label: "Manajemen pengguna", href: "/admin/pengguna" },
      { label: "Role", href: "/admin/role" },
      { label: "Permission", href: "/admin/permission" },
      { label: "Pengaturan sistem", href: "/admin/pengaturan" },
      { label: "Identitas perpustakaan", href: "/admin/identitas" },
      { label: "Konfigurasi", href: "/admin/konfigurasi" },
      { label: "Audit log", href: "/admin/audit-log" },
      { label: "Backup dan keamanan", href: "/admin/keamanan" },
    ],
  },
};

export const AREA_ORDER: AreaKey[] = ["public", "auth", "member", "staff", "head", "pic", "admin"];

export function findNavItem(area: AreaKey, href: string): NavItem | undefined {
  return AREAS[area].items.find((item) => item.href === href);
}
