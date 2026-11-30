# NEXT_STEPS

## Langkah pengguna (verifikasi Tahap 5 + 6a)
Hapus folder proyek lama kecuali `node_modules` (dan `.env.local`), ekstrak ZIP baru, lalu jalankan:
```
npm run typecheck
npm run build
npm run dev
```
Laporkan hasilnya (salin pesan eror bila ada; jangan `npm audit fix --force`).

Periksa di browser `http://localhost:3000/katalog`:
- Banner kuning "Data demo (mode MOCK)" tampil, semua judul berawalan `[DEMO]`.
- Halaman 1 berisi 6 buku, "Halaman 1 dari 2", tautan "Berikutnya" menuju halaman 2 (1 buku).
- Cari `penulis contoh c` hasilnya 2 buku; cari `zzz` menampilkan pesan tidak ada hasil.
- Buku "Buku Draf" TIDAK tampil.
- Dengan `DATA_MODE=SUPABASE` di `.env.local`, halaman menampilkan kotak merah "Katalog belum dapat ditampilkan" (wajar, Supabase belum ada). Kembalikan ke `MOCK`.
- Opsional: cek visual dashboard `/staff` dan `/staff/buku` (sidebar, breadcrumb, tombol Menu di layar sempit).

Mohon konfirmasi keputusan no. 20 (tabel tambahan `book_subjects`, `book_favorites`; belum dipakai di 6a).

## Tahap 6b: repository anggota, sirkulasi, dan sisanya (berikutnya, setelah 6a terverifikasi)
Ikuti pola 6a (`repositories/interfaces/*`, `repositories/mock/*`, data tambahan di `mock-data.ts` SATU file, factory, `services/*`). Pecah bila perlu:
- 6b-1: `MemberRepository`, `MemberCategoryRepository`, `MembershipApplicationRepository`, `MembershipCardRepository`, status history.
- 6b-2: sirkulasi: `LoanRepository` (+ `LoanItem`), `ReturnRepository`, `RenewalRepository`, `ReservationRepository`, `FineRepository`, `PaymentRepository`, `CirculationPolicyRepository`.
  Mock harus menegakkan aturan: satu eksemplar hanya punya SATU `loan_item` berstatus `on_loan`; batas pinjam, durasi, denda dari `circulation_policies`; operasi pinjam/kembali/perpanjang bersifat atomik di mock (nanti RPC/transaksi di SQL, Tahap 7).
- 6b-3: pengunjung, pengadaan, inventaris, administrasi/surat, kegiatan (registrasi/absensi/sertifikat), laporan, notifikasi, audit log.
Kriteria selesai tiap bagian: `npm run typecheck` dan `build` lolos; tidak ada impor mock/repository dari UI; halaman placeholder terkait yang dipilih menunjukkan data mock berlabel DEMO atau tetap placeholder dengan jelas; docs diperbarui.

## Sesudahnya
Tahap 7 (SQL migration; wajib mencerminkan `types/` termasuk nilai status dan constraint unik yang sudah ditiru mock), Tahap 8 (permission/guard + hapus banner "Akses terbuka sementara"), 9, 10, 11, 12.
