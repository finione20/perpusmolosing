# Sistem Informasi Perpustakaan Molosing

- **NPP:** 7101123D0000006
- **Lokasi:** Desa Motabang, Kec. Lolak, Kab. Bolaang Mongondow, Sulawesi Utara, Indonesia
- **Platform:** website responsif
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), GitHub, Vercel

> **Status: FASE FONDASI, Tahap 1-6a dikerjakan (struktur, routing 59 halaman, layout, tipe data, repository mock + service).**
> Tahap 1-4 teruji build di Windows; Tahap 5-6a menunggu verifikasi `typecheck`/`build` pengguna. Lihat `docs/PROGRESS.md`.
> Semua data di mode `MOCK` adalah **data demo** (berawalan `[DEMO]`), bukan data resmi perpustakaan.

## Melanjutkan proyek (Claude baru / akun lain)
1. Pasang skill `perpustakaan-molosing` (skillperpus.zip).
2. Unggah ZIP proyek ini.
3. Katakan: "Lanjutkan proyek Perpustakaan Molosing dari checkpoint terakhir."
Baca `docs/HANDOFF.md`, `docs/PROGRESS.md`, `docs/NEXT_STEPS.md`.

## Instalasi & menjalankan (Node 20+)
```bash
npm install          # pasang dependency (butuh internet)
copy .env.example .env.local   # Windows (Mac/Linux: cp)
npm run dev          # http://localhost:3000
npm run build        # uji build produksi
npm run typecheck    # cek tipe TypeScript
```
**Mengekstrak ZIP checkpoint baru:** hapus dulu folder proyek lama (simpan `.env.local`), sebab ekstrak ke folder lama tidak menghapus file usang (mis. `app/page.tsx` lama).
Pastikan `package.json` berada langsung di folder tempat kamu menjalankan perintah (hati-hati folder bersarang saat ekstrak ZIP).
Mode `DATA_MODE=MOCK` tidak butuh kredensial Supabase.

## Environment
Salin `.env.example` menjadi `.env.local`. Mode awal `DATA_MODE=MOCK` tidak butuh kredensial Supabase. Jangan commit file `.env*` berisi secret.

## Dokumentasi
Semua di folder `docs/`: PROJECT_ARCHITECTURE, DATABASE_SCHEMA, PROGRESS, NEXT_STEPS, HANDOFF, CHECKPOINT, DECISIONS.
