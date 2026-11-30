# PROJECT_ARCHITECTURE

Status: rancangan struktur (Tahap 1). Belum ada kode aplikasi.

## Pola
Modular monolith. Alur data: **UI (app/, components/) → services/ → repositories/interfaces → implementasi mock ATAU supabase**. Tidak ada query database di komponen UI.

## Struktur folder
| Folder | Fungsi |
|---|---|
| `app/` | Routing App Router. Route group per area: `(public)`, `(auth)`, `(member)`, `(staff)`, `(head)`, `(pic)`, `(admin)` |
| `components/layout` `ui` `data` | Komponen reusable: layout/sidebar/header, elemen UI dasar, tabel/form/empty state |
| `modules/` | Logika dan komponen khusus per domain (buku, anggota, sirkulasi, dst.) |
| `services/` | Logika bisnis, memanggil repository |
| `repositories/interfaces` | Kontrak repository per domain |
| `repositories/mock` | Implementasi mock + mock data terpusat (satu lokasi) |
| `repositories/supabase` | Implementasi Supabase (sama kontraknya dengan mock) |
| `lib/supabase`, `lib/auth` | Klien Supabase (server/browser), helper auth |
| `types/` | Tipe model dan enum, selaras dengan tabel DB |
| `hooks/` | React hooks |
| `config/` | Konfigurasi terpusat: mode data, navigasi, permission, env |
| `supabase/migrations/` | SQL migration |
| `docs/` | Dokumentasi dan checkpoint |

## Mode data
Satu config memilih `MOCK` atau `SUPABASE` (env `DATA_MODE`). Satu factory repository mengembalikan implementasi sesuai mode. Mode `SUPABASE` dianggap siap hanya setelah kredensial diisi dan koneksi diuji.

## Keamanan
Cek akses di server (middleware + guard server) dan RLS Supabase. Menyembunyikan menu bukan keamanan. Service-role key hanya server.

Detail lengkap ada di skill `perpustakaan-molosing` (references/ARCHITECTURE.md).
