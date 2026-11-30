// Tipe tampilan (hasil gabungan beberapa tabel) untuk halaman. Bukan tabel database.
import type { Uuid } from "./common";

// Satu baris katalog publik. Hanya hitungan eksemplar, tanpa barcode/nomor inventaris.
export interface BookListItem {
  id: Uuid;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  authors: string[];
  category_name: string | null;
  publisher_name: string | null;
  publication_year: number | null;
  call_number: string | null;
  total_copies: number; // eksemplar aktif (tidak termasuk status lost/withdrawn)
  available_copies: number; // eksemplar berstatus available
}

// Petugas yang boleh tampil di halaman Struktur Organisasi.
export interface StaffPublicItem {
  id: Uuid;
  full_name: string;
  position_name: string | null;
  unit_name: string | null;
  photo_url: string | null;
  bio: string | null;
}
