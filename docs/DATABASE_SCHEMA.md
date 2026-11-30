# DATABASE_SCHEMA

Status: **belum dikerjakan** (Tahap 7). Berisi rencana saja.

Daftar domain tabel yang akan dibuat (lihat skill `perpustakaan-molosing`, references/DATABASE_TABLES.md): Pengguna, Identitas, Koleksi, Anggota, Sirkulasi, Pengunjung, Pengadaan & inventaris, Administrasi, Kegiatan, Konten, Laporan.

Aturan kunci: satu buku banyak eksemplar; barcode dan nomor inventaris eksemplar unik; satu peminjaman banyak item; sirkulasi atomik (cegah pinjam ganda); tabel `users` = profil yang FK ke `auth.users.id`.
