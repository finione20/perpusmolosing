# DECISIONS

| # | Keputusan | Alasan | Status |
|---|---|---|---|
| 1 | Folder proyek `molosing-library-system` | Nama jelas, sama dengan nama skill awal | Final |
| 2 | Tabel `users` = profil aplikasi dengan `id` FK ke `auth.users.id` | Hindari duplikasi identitas login Supabase | Direncanakan (Tahap 7) |
| 3 | Route group per area (`(public)`, `(member)`, `(staff)`, `(head)`, `(pic)`, `(admin)`, `(auth)`) | Layout dan guard terpisah per role | Struktur dibuat |
| 4 | Versi: Next ^15.5, React ^19, TypeScript ^5.6, Tailwind ^3.4 (bukan v4), tanpa ESLint dulu | Stabil dan sederhana; rentang caret karena versi tidak bisa diverifikasi tanpa internet. `package-lock.json` akan terbentuk saat `npm install` pertama pengguna | Final, versi aktual dicatat setelah install |
| 5 | `DATA_MODE` (server env) default `MOCK`, nilai tak dikenal jatuh ke MOCK | Build aman tanpa kredensial | Final |
| 6 | `app/page.tsx` placeholder sementara | Agar app bisa dibuka; dipindah ke `(public)` di Tahap 3 | Sementara |
| 7 | `config/navigation.ts` = sumber tunggal rute/menu; `docs/ROUTES.md` dihasilkan darinya | Hindari menu dan halaman tidak sinkron | Final |
| 8 | Satu `page.tsx` per rute (bukan dynamic `[slug]`) memakai `PlaceholderPage` | Tiap modul nanti diganti halaman aslinya tanpa menyentuh yang lain | Final |
| 9 | Prefix URL: publik tanpa prefix; `/member`, `/staff`, `/head`, `/pic`, `/admin`; auth di `/login` & `/daftar` | Route group `(x)` tidak muncul di URL, prefix mencegah bentrok (mis. `/kegiatan` vs `/staff/kegiatan`) | Final |
| 10 | `app/page.tsx` dihapus; beranda ada di `app/(public)/page.tsx` | Dua `page.tsx` untuk `/` akan membuat build gagal | Final |
| 11 | `DashboardShell` (client) menyimpan state buka/tutup sidebar mobile; `Sidebar`, `Header`, `Breadcrumb`, `NavLink` client karena memakai `usePathname`/event | Aktifkan menu aktif + toggle tanpa library tambahan | Final |
| 12 | Menu aktif: item pertama (dashboard) cocok persis; item lain cocok persis atau prefix `href/` (siap untuk halaman detail) | Dashboard tidak ikut aktif di semua sub-halaman | Final (`lib/nav.ts`) |
| 13 | Breadcrumb dibentuk dari `config/navigation.ts`, bukan dari teks URL | Label konsisten dan bahasa Indonesia | Final |
| 14 | Dropdown "Pindah area" memakai elemen `<details>` bawaan HTML | Tanpa JS tambahan, sesuai prinsip UI sederhana | Final |
| 15 | `DevSiteMap` hanya tampil bila `NODE_ENV !== "production"` | Berguna saat dev, tidak bocor ke produksi | Final |
| 16 | Banner kuning "Akses terbuka sementara" di Header dashboard | Jujur: belum ada login/guard sampai Tahap 8 | Hapus saat Tahap 8 selesai |
| 17 | Field di `types/` memakai **snake_case = nama kolom DB** (bukan camelCase) | Tanpa lapisan konversi; cocok dengan keluaran Supabase; mock konsisten dengan DB | Final |
| 18 | Nilai status/enum ditulis sebagai `const` array + union type (mis. `LOAN_STATUSES`/`LoanStatus`) | Satu sumber untuk UI, validasi, dan CHECK constraint SQL (Tahap 7 harus menyalin persis) | Final |
| 19 | ID = `Uuid` (string), tanggal = `IsoDate`/`IsoDateTime` (string), uang = `number` rupiah | Sederhana, aman untuk JSON; di SQL gunakan `uuid`, `date`/`timestamptz`, `numeric(14,2)` | Final |
| 20 | Tabel TAMBAHAN di luar daftar brief: `book_subjects` (relasi buku-subjek) dan `book_favorites` (menu Buku favorit) | Brief punya tabel `subjects` dan menu favorit tetapi tidak punya penghubungnya | Perlu persetujuan pengguna (default: dipakai) |
| 21 | Tabel penghubung tanpa `id`: `user_roles`, `role_permissions`, `book_authors`, `book_subjects`, `book_favorites`; `system_settings` ber-PK `key` | PK gabungan lebih benar untuk many-to-many | Final |
| 22 | `Result<T>` + `AppError` + `ErrorCode` di `types/common.ts` jadi bentuk hasil service/repository | Error handling konsisten, UI tidak menerima exception mentah | Final |
| 23 | Satu transaksi `Loan` (header) punya banyak `LoanItem`; status pengembalian per item; `Loan.status` hanya `active/completed/cancelled` | Mendukung pengembalian sebagian | Final |
| 24 | Tipe gabungan untuk tampilan (`BookListItem`, `StaffPublicItem`) ada di `types/views.ts`, bukan di `types/database.ts` | Bukan tabel; menghindari UI mengimpor tipe repository | Final |
| 25 | `Repository<T extends BaseEntity>`: `list/getById/create/update/remove` mengembalikan `Result`. `remove` = soft delete bila entitas punya `deleted_at`, selain itu hapus fisik. Tabel penghubung tanpa `id` tidak memakai interface ini (dibuat khusus bila perlu) | Konsisten dengan keputusan 21-23 | Final |
| 26 | Semua data mock di SATU file `repositories/mock/mock-data.ts`, bertipe `Database`, judul/nama berawalan `[DEMO]`, e-mail `@example.invalid`. Hanya fakta dari brief (nama, NPP, desa/kecamatan/kabupaten/provinsi) yang dipakai; kontak, visi, misi, sejarah dikosongkan | Tidak mengarang data resmi | Final |
| 27 | Mock = array di memori, disalin `structuredClone` per proses; meniru constraint unik (`conflict`), soft delete, `updated_at`. Perubahan hilang saat server restart | Mock harus berperilaku seperti DB agar migrasi ke Supabase mulus | Final |
| 28 | Factory `repositories/index.ts` (`getRepositories()`) satu-satunya pemilih mock/supabase lewat `DATA_MODE`. Mode SUPABASE memakai Proxy yang mengembalikan `not_implemented` sampai Tahap 10 | Jujur: tidak ada klaim terkoneksi | Final sampai Tahap 10 |
| 29 | Service menormalisasi `page`/`page_size` (min 1, maks 100) dan `search` (trim); ukuran halaman katalog 6 | Validasi di satu tempat; ukuran kecil agar paginasi terlihat dengan data demo | Final |
| 30 | Katalog publik hanya mengembalikan JUMLAH eksemplar (total/tersedia), tanpa barcode atau nomor inventaris. `listCopiesOfBook` ditandai untuk staf (guard akses menyusul Tahap 8) | Data eksemplar bukan konsumsi publik | Final |
| 31 | `/katalog` memakai `searchParams` (form GET `?q=&page=`) sehingga dirender dinamis, tidak lagi static | Pencarian dan paginasi nyata tanpa JS klien | Final |
| 32 | `server-only` belum dipasang (butuh paket npm); pemisahan server/klien dijaga lewat aturan: `repositories/` hanya diimpor `services/`, dan service hanya dipanggil dari server component/action | Menghindari dependency baru tanpa internet | Tinjau saat Tahap 8 |
