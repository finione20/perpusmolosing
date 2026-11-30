# ROUTES

Dihasilkan dari `config/navigation.ts`. Total halaman: 59. Semua PLACEHOLDER kecuali `/katalog` (halaman nyata dengan data mock, sejak Tahap 6a). Belum ada guard akses (Tahap 8).

| Area | Menu | URL | File |
|---|---|---|---|
| Website Publik | Beranda | `/` | `app/(public)/page.tsx` |
| Website Publik | Profil perpustakaan | `/profil` | `app/(public)/profil/page.tsx` |
| Website Publik | Visi dan misi | `/visi-misi` | `app/(public)/visi-misi/page.tsx` |
| Website Publik | Struktur organisasi | `/struktur-organisasi` | `app/(public)/struktur-organisasi/page.tsx` |
| Website Publik | Katalog buku | `/katalog` | `app/(public)/katalog/page.tsx` |
| Website Publik | Koleksi digital | `/koleksi-digital` | `app/(public)/koleksi-digital/page.tsx` |
| Website Publik | Berita dan artikel | `/berita` | `app/(public)/berita/page.tsx` |
| Website Publik | Pengumuman | `/pengumuman` | `app/(public)/pengumuman/page.tsx` |
| Website Publik | Kegiatan | `/kegiatan` | `app/(public)/kegiatan/page.tsx` |
| Website Publik | Galeri | `/galeri` | `app/(public)/galeri/page.tsx` |
| Website Publik | Kontak | `/kontak` | `app/(public)/kontak/page.tsx` |
| Akses Akun | Masuk | `/login` | `app/(auth)/login/page.tsx` |
| Akses Akun | Daftar anggota | `/daftar` | `app/(auth)/daftar/page.tsx` |
| Dashboard Anggota | Dashboard | `/member` | `app/(member)/member/page.tsx` |
| Dashboard Anggota | Profil | `/member/profil` | `app/(member)/member/profil/page.tsx` |
| Dashboard Anggota | Kartu anggota | `/member/kartu-anggota` | `app/(member)/member/kartu-anggota/page.tsx` |
| Dashboard Anggota | Buku dipinjam | `/member/buku-dipinjam` | `app/(member)/member/buku-dipinjam/page.tsx` |
| Dashboard Anggota | Riwayat peminjaman | `/member/riwayat` | `app/(member)/member/riwayat/page.tsx` |
| Dashboard Anggota | Reservasi | `/member/reservasi` | `app/(member)/member/reservasi/page.tsx` |
| Dashboard Anggota | Buku favorit | `/member/favorit` | `app/(member)/member/favorit/page.tsx` |
| Dashboard Anggota | Koleksi digital | `/member/koleksi-digital` | `app/(member)/member/koleksi-digital/page.tsx` |
| Dashboard Anggota | Notifikasi | `/member/notifikasi` | `app/(member)/member/notifikasi/page.tsx` |
| Dashboard Petugas | Dashboard | `/staff` | `app/(staff)/staff/page.tsx` |
| Dashboard Petugas | Manajemen buku | `/staff/buku` | `app/(staff)/staff/buku/page.tsx` |
| Dashboard Petugas | Katalogisasi | `/staff/katalogisasi` | `app/(staff)/staff/katalogisasi/page.tsx` |
| Dashboard Petugas | Klasifikasi DDC | `/staff/ddc` | `app/(staff)/staff/ddc/page.tsx` |
| Dashboard Petugas | Manajemen eksemplar | `/staff/eksemplar` | `app/(staff)/staff/eksemplar/page.tsx` |
| Dashboard Petugas | Keanggotaan | `/staff/keanggotaan` | `app/(staff)/staff/keanggotaan/page.tsx` |
| Dashboard Petugas | Peminjaman | `/staff/peminjaman` | `app/(staff)/staff/peminjaman/page.tsx` |
| Dashboard Petugas | Pengembalian | `/staff/pengembalian` | `app/(staff)/staff/pengembalian/page.tsx` |
| Dashboard Petugas | Reservasi | `/staff/reservasi` | `app/(staff)/staff/reservasi/page.tsx` |
| Dashboard Petugas | Kunjungan | `/staff/kunjungan` | `app/(staff)/staff/kunjungan/page.tsx` |
| Dashboard Petugas | Pengadaan | `/staff/pengadaan` | `app/(staff)/staff/pengadaan/page.tsx` |
| Dashboard Petugas | Inventaris | `/staff/inventaris` | `app/(staff)/staff/inventaris/page.tsx` |
| Dashboard Petugas | Persuratan | `/staff/persuratan` | `app/(staff)/staff/persuratan/page.tsx` |
| Dashboard Petugas | Kegiatan | `/staff/kegiatan` | `app/(staff)/staff/kegiatan/page.tsx` |
| Dashboard Petugas | Berita | `/staff/berita` | `app/(staff)/staff/berita/page.tsx` |
| Dashboard Petugas | Laporan | `/staff/laporan` | `app/(staff)/staff/laporan/page.tsx` |
| Dashboard Kepala Perpustakaan | Dashboard monitoring | `/head` | `app/(head)/head/page.tsx` |
| Dashboard Kepala Perpustakaan | Monitoring petugas | `/head/petugas` | `app/(head)/head/petugas/page.tsx` |
| Dashboard Kepala Perpustakaan | Persetujuan | `/head/persetujuan` | `app/(head)/head/persetujuan/page.tsx` |
| Dashboard Kepala Perpustakaan | Statistik | `/head/statistik` | `app/(head)/head/statistik/page.tsx` |
| Dashboard Kepala Perpustakaan | Evaluasi | `/head/evaluasi` | `app/(head)/head/evaluasi/page.tsx` |
| Dashboard Kepala Perpustakaan | Laporan | `/head/laporan` | `app/(head)/head/laporan/page.tsx` |
| Dashboard Penanggung Jawab | Ringkasan perpustakaan | `/pic` | `app/(pic)/pic/page.tsx` |
| Dashboard Penanggung Jawab | Statistik | `/pic/statistik` | `app/(pic)/pic/statistik/page.tsx` |
| Dashboard Penanggung Jawab | Laporan tahunan | `/pic/laporan-tahunan` | `app/(pic)/pic/laporan-tahunan/page.tsx` |
| Dashboard Penanggung Jawab | Program dan kegiatan | `/pic/program` | `app/(pic)/pic/program/page.tsx` |
| Dashboard Penanggung Jawab | Anggaran | `/pic/anggaran` | `app/(pic)/pic/anggaran/page.tsx` |
| Dashboard Penanggung Jawab | Arsip dokumen | `/pic/arsip` | `app/(pic)/pic/arsip/page.tsx` |
| Super Admin | Dashboard Super Admin | `/admin` | `app/(admin)/admin/page.tsx` |
| Super Admin | Manajemen pengguna | `/admin/pengguna` | `app/(admin)/admin/pengguna/page.tsx` |
| Super Admin | Role | `/admin/role` | `app/(admin)/admin/role/page.tsx` |
| Super Admin | Permission | `/admin/permission` | `app/(admin)/admin/permission/page.tsx` |
| Super Admin | Pengaturan sistem | `/admin/pengaturan` | `app/(admin)/admin/pengaturan/page.tsx` |
| Super Admin | Identitas perpustakaan | `/admin/identitas` | `app/(admin)/admin/identitas/page.tsx` |
| Super Admin | Konfigurasi | `/admin/konfigurasi` | `app/(admin)/admin/konfigurasi/page.tsx` |
| Super Admin | Audit log | `/admin/audit-log` | `app/(admin)/admin/audit-log/page.tsx` |
| Super Admin | Backup dan keamanan | `/admin/keamanan` | `app/(admin)/admin/keamanan/page.tsx` |
