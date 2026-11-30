# HANDOFF: Perpustakaan Molosing

## Ringkasan
Sistem Informasi Perpustakaan Molosing (NPP 7101123D0000006), Next.js App Router + TypeScript + Tailwind + Supabase, deploy Vercel. Fase: **fondasi**. Pengguna (Windows, PowerShell, `D:\molosing-library-system`) memakai Claude gratis, satu tahap per sesi.

## Keadaan terakhir (akhir sesi 7)
- Tahap 1-4 teruji build/typecheck oleh pengguna (sesi 4). Tahap 5 (`types/`, 67 tabel) dan **Tahap 6a** dibuat di lingkungan Claude; lolos `tsc --strict` (dengan stub JSX/`next/link`) dan 23 uji perilaku di sana, tetapi **belum dijalankan pengguna** (`npm run typecheck`/`build`/`dev`).
- Arsitektur aktif: UI -> `services/*` -> `getRepositories()` (`repositories/index.ts`, memilih lewat `DATA_MODE`) -> `repositories/mock/*` (data hanya di `mock-data.ts`) atau `repositories/supabase/*` (stub `not_implemented`). 9 repository: books, bookCopies, posts, announcements, events, galleries, faqs, libraryProfile, staffProfiles. Kontrak di `repositories/interfaces/*`; `Repository<T>` generik di `base.ts`.
- Halaman bukti: `/katalog` (pencarian `?q=`, paginasi `?page=`, 6 per halaman, banner DEMO, empty state, error state). Halaman lain masih `PlaceholderPage`; konten publik lain (berita, pengumuman, kegiatan, galeri, profil, struktur organisasi) sudah punya service tetapi belum dipakai halamannya.
- 59 halaman placeholder di 7 area (lihat `docs/ROUTES.md`; `/katalog` kini halaman nyata), `config/navigation.ts` sumber tunggal rute, `DashboardShell`/`Sidebar`/`Header`/`Breadcrumb`/`NavLink`/`PublicShell`/`AuthShell`, `lib/nav.ts`, `DevSiteMap` (dev saja), `loading/error/not-found`.
- Mode data: MOCK default. Supabase: belum terkoneksi, belum ada paket `@supabase/*`. Belum ada autentikasi/guard (banner kuning di dashboard). Git belum di-init. `npm audit`: 2 vulnerabilities belum ditinjau.

## Keputusan penting
`docs/DECISIONS.md` (no. 1-32). Yang paling relevan untuk 6b: no. 22 (`Result`), 23 (loan/loan_item), 25-28 (pola repository/mock/factory), 30 (data publik minimal).

## File penting
`config/navigation.ts`, `config/data-mode.ts`, `components/ui/PlaceholderPage.tsx`, `components/layout/DashboardShell.tsx`, `components/layout/Breadcrumb.tsx`, `lib/nav.ts`, `types/database.ts`, `types/common.ts`, `repositories/interfaces/base.ts`, `repositories/mock/base-mock-repository.ts`, `repositories/mock/mock-data.ts`, `repositories/index.ts`, `services/book-service.ts`, `docs/ROUTES.md`, `docs/PROGRESS.md`, `docs/NEXT_STEPS.md`.

## Peringatan penting: ekstrak ZIP baru
Mengekstrak ZIP baru ke folder lama hanya menimpa file, TIDAK menghapus file yang sudah dihapus di versi baru. Di sesi 4 `app/page.tsx` (lama, Tahap 2) tersisa di komputer pengguna sehingga `/` menampilkan halaman lama. Pastikan `app/page.tsx` TIDAK ada (beranda ada di `app/(public)/page.tsx`). Saran: hapus folder proyek lama sebelum ekstrak (simpan `.env.local` jika ada).

## Risiko
Tinjau `npm audit` sebelum deploy. Jika pengguna melampirkan pesan eror, perbaiki dulu.

## Aturan arsitektur yang harus dijaga
`repositories/` hanya diimpor oleh `services/`; UI hanya memanggil `services/`; `mock-data.ts` hanya diimpor `repositories/mock/*`; tidak ada query DB atau `fetch` di komponen; semua data demo berlabel `[DEMO]`; mock wajib meniru constraint DB (unik, soft delete, atomik untuk sirkulasi).

## Cara melanjutkan (salin ke Claude baru)
"Aktifkan skill perpustakaan-molosing. Baca docs/HANDOFF.md, PROGRESS.md, NEXT_STEPS.md dari ZIP terlampir, verifikasi dengan isi folder, ringkas kondisi. Jika aku melampirkan hasil npm install/typecheck/build atau pesan eror, perbaiki dulu; jika tidak, kerjakan HANYA Tahap 6b (lihat NEXT_STEPS; ikuti pola 6a) tanpa merombak struktur. Setelah selesai perbarui semua dokumen checkpoint dan buat ZIP checkpoint baru."
