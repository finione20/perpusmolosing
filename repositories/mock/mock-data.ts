// SATU-SATUNYA lokasi data mock. Seluruh isi adalah DATA DEMO, bukan data resmi Perpustakaan Molosing.
// Setiap judul/nama diberi awalan "[DEMO]". Bentuk data = tipe baris di types/ (snake_case, sama dengan kolom DB).
// Hanya boleh diimpor oleh repositories/mock/*. JANGAN diimpor dari komponen UI atau service.
import type { Database } from "@/types/database";

export type MockTableName =
  | "users"
  | "staff_positions"
  | "organization_units"
  | "staff_profiles"
  | "library_profiles"
  | "publishers"
  | "authors"
  | "book_authors"
  | "categories"
  | "classifications"
  | "locations"
  | "books"
  | "book_copies"
  | "posts"
  | "announcements"
  | "events"
  | "galleries"
  | "faqs";

export type MockData = { [K in MockTableName]: Database[K][] };

const TS = "2026-01-01T00:00:00Z";
const base = { created_at: TS, updated_at: TS };

// UUID deterministik: grup = jenis tabel, n = nomor urut. Valid secara format, jelas palsu.
const uid = (group: number, n: number): string =>
  `${group.toString(16).padStart(8, "0")}-0000-4000-8000-${n.toString(16).padStart(12, "0")}`;

const G = { user: 1, position: 2, unit: 3, staff: 4, publisher: 5, author: 6, category: 7, classification: 8, location: 9, book: 10, copy: 11, post: 12, announcement: 13, event: 14, gallery: 15, faq: 16, profile: 17 };

// ---- Pengguna & identitas ----
const users: MockData["users"] = [
  { ...base, id: uid(G.user, 1), email: "demo-petugas-1@example.invalid", full_name: "[DEMO] Petugas Contoh 1", phone: null, avatar_url: null, status: "active", last_login_at: null, deleted_at: null },
  { ...base, id: uid(G.user, 2), email: "demo-petugas-2@example.invalid", full_name: "[DEMO] Petugas Contoh 2", phone: null, avatar_url: null, status: "active", last_login_at: null, deleted_at: null },
  { ...base, id: uid(G.user, 3), email: "demo-petugas-3@example.invalid", full_name: "[DEMO] Petugas Contoh 3 (tidak ditampilkan)", phone: null, avatar_url: null, status: "active", last_login_at: null, deleted_at: null },
];

const staff_positions: MockData["staff_positions"] = [
  { ...base, id: uid(G.position, 1), code: "head", name: "Kepala Perpustakaan", description: null, is_leadership: true },
  { ...base, id: uid(G.position, 2), code: "circulation", name: "Petugas Sirkulasi", description: null, is_leadership: false },
];

const organization_units: MockData["organization_units"] = [
  { ...base, id: uid(G.unit, 1), code: "mgmt", name: "Pengelola", parent_id: null, description: null, sort_order: 1 },
  { ...base, id: uid(G.unit, 2), code: "services", name: "Layanan", parent_id: null, description: null, sort_order: 2 },
];

const staff_profiles: MockData["staff_profiles"] = [
  { ...base, id: uid(G.staff, 1), user_id: uid(G.user, 1), staff_number: null, position_id: uid(G.position, 1), unit_id: uid(G.unit, 1), employment_status: "active", start_date: null, end_date: null, bio: null, photo_url: null, show_on_public_page: true, sort_order: 1, deleted_at: null },
  { ...base, id: uid(G.staff, 2), user_id: uid(G.user, 2), staff_number: null, position_id: uid(G.position, 2), unit_id: uid(G.unit, 2), employment_status: "active", start_date: null, end_date: null, bio: null, photo_url: null, show_on_public_page: true, sort_order: 2, deleted_at: null },
  { ...base, id: uid(G.staff, 3), user_id: uid(G.user, 3), staff_number: null, position_id: uid(G.position, 2), unit_id: uid(G.unit, 2), employment_status: "active", start_date: null, end_date: null, bio: null, photo_url: null, show_on_public_page: false, sort_order: 3, deleted_at: null },
];

// Hanya fakta dari brief (nama, NPP, wilayah). Kontak, visi, misi, sejarah sengaja dikosongkan: belum ada data resmi.
const library_profiles: MockData["library_profiles"] = [
  {
    ...base, id: uid(G.profile, 1), name: "[DEMO] Perpustakaan Molosing", npp: "7101123D0000006", address: null,
    village: "Motabang", district: "Lolak", regency: "Bolaang Mongondow", province: "Sulawesi Utara", country: "Indonesia",
    phone: null, email: null, website: null, vision: null, mission: null, history: null, logo_url: null,
    operating_hours: null, established_at: null, latitude: null, longitude: null,
  },
];

// ---- Koleksi ----
const publishers: MockData["publishers"] = [
  { ...base, id: uid(G.publisher, 1), name: "[DEMO] Penerbit Contoh A", city: null, address: null },
  { ...base, id: uid(G.publisher, 2), name: "[DEMO] Penerbit Contoh B", city: null, address: null },
];

const authors: MockData["authors"] = [1, 2, 3, 4, 5].map((n) => ({
  ...base, id: uid(G.author, n), name: `[DEMO] Penulis Contoh ${String.fromCharCode(64 + n)}`, bio: null,
}));

const categories: MockData["categories"] = [
  { ...base, id: uid(G.category, 1), name: "Umum", slug: "umum", parent_id: null, description: null },
  { ...base, id: uid(G.category, 2), name: "Sains dan Teknologi", slug: "sains-teknologi", parent_id: null, description: null },
  { ...base, id: uid(G.category, 3), name: "Sastra", slug: "sastra", parent_id: null, description: null },
  { ...base, id: uid(G.category, 4), name: "Anak", slug: "anak", parent_id: null, description: null },
];

// Kelas utama DDC (standar umum), dipakai sebagai contoh.
const classifications: MockData["classifications"] = [
  { ...base, id: uid(G.classification, 1), scheme: "DDC", code: "000", name: "Karya umum, ilmu komputer", parent_id: null, level: 1 },
  { ...base, id: uid(G.classification, 2), scheme: "DDC", code: "300", name: "Ilmu sosial", parent_id: null, level: 1 },
  { ...base, id: uid(G.classification, 3), scheme: "DDC", code: "500", name: "Sains", parent_id: null, level: 1 },
  { ...base, id: uid(G.classification, 4), scheme: "DDC", code: "800", name: "Sastra", parent_id: null, level: 1 },
];

const locations: MockData["locations"] = [
  { ...base, id: uid(G.location, 1), code: "RAK-A", name: "[DEMO] Rak A", description: null, parent_id: null },
];

interface BookSeed {
  n: number;
  title: string;
  category: number;
  classification: number;
  call_number: string;
  year: number | null;
  publisher: number | null;
  authors: number[];
  status: "draft" | "published" | "archived";
  copies: Array<"available" | "on_loan" | "reserved" | "in_repair" | "lost" | "withdrawn">;
}

const bookSeeds: BookSeed[] = [
  { n: 1, title: "[DEMO] Dasar-dasar Pemrograman", category: 2, classification: 1, call_number: "000 DEM d", year: 2020, publisher: 1, authors: [1], status: "published", copies: ["available", "on_loan"] },
  { n: 2, title: "[DEMO] Pengantar Ilmu Sosial", category: 1, classification: 2, call_number: "300 DEM p", year: 2018, publisher: 2, authors: [2, 3], status: "published", copies: ["available"] },
  { n: 3, title: "[DEMO] Mengenal Alam Sekitar", category: 2, classification: 3, call_number: "500 DEM m", year: 2021, publisher: 1, authors: [3], status: "published", copies: ["on_loan", "on_loan"] },
  { n: 4, title: "[DEMO] Kumpulan Cerita Pendek", category: 3, classification: 4, call_number: "800 DEM k", year: 2019, publisher: 2, authors: [4], status: "published", copies: ["available", "available", "reserved"] },
  { n: 5, title: "[DEMO] Dongeng untuk Anak Desa", category: 4, classification: 4, call_number: "800 DEM d", year: 2022, publisher: 1, authors: [5], status: "published", copies: ["available", "lost"] },
  { n: 6, title: "[DEMO] Belajar Menghitung dengan Gembira", category: 4, classification: 3, call_number: "500 DEM b", year: null, publisher: null, authors: [1, 5], status: "published", copies: ["in_repair"] },
  { n: 7, title: "[DEMO] Panduan Pengelolaan Perpustakaan Desa", category: 1, classification: 1, call_number: "000 DEM p", year: 2023, publisher: 2, authors: [2], status: "published", copies: ["available"] },
  { n: 8, title: "[DEMO] Buku Draf (tidak boleh tampil di katalog publik)", category: 1, classification: 1, call_number: "000 DEM x", year: 2024, publisher: 1, authors: [1], status: "draft", copies: [] },
];

const books: MockData["books"] = bookSeeds.map((s) => ({
  ...base, id: uid(G.book, s.n), title: s.title, subtitle: null, isbn: null,
  publisher_id: s.publisher ? uid(G.publisher, s.publisher) : null, publication_year: s.year, edition: null,
  language: "id", pages: null, abstract: "Data demo untuk uji alur UI → service → repository.", cover_url: null,
  category_id: uid(G.category, s.category), classification_id: uid(G.classification, s.classification),
  call_number: s.call_number, status: s.status, deleted_at: null,
}));

const book_authors: MockData["book_authors"] = bookSeeds.flatMap((s) =>
  s.authors.map((a, i) => ({ book_id: uid(G.book, s.n), author_id: uid(G.author, a), role: "author" as const, sort_order: i + 1 })),
);

const book_copies: MockData["book_copies"] = bookSeeds.flatMap((s) =>
  s.copies.map((status, i) => ({
    ...base, id: uid(G.copy, s.n * 10 + i + 1), book_id: uid(G.book, s.n),
    barcode: `DEMO-B${s.n}-${i + 1}`, inventory_number: `DEMO/INV/${s.n}-${i + 1}`,
    location_id: uid(G.location, 1), acquisition_source_id: null, acquired_at: null, price: null,
    condition: "good" as const, status, notes: null, deleted_at: null,
  })),
);

// ---- Konten publik ----
const posts: MockData["posts"] = [
  { ...base, id: uid(G.post, 1), type: "news", title: "[DEMO] Berita Contoh Pertama", slug: "demo-berita-contoh-pertama", excerpt: "Ringkasan berita demo.", content: "Isi berita demo. Bukan berita resmi.", cover_url: null, status: "published", published_at: "2026-11-01T08:00:00Z", author_id: uid(G.user, 1), deleted_at: null },
  { ...base, id: uid(G.post, 2), type: "article", title: "[DEMO] Artikel Contoh Kedua", slug: "demo-artikel-contoh-kedua", excerpt: "Ringkasan artikel demo.", content: "Isi artikel demo. Bukan artikel resmi.", cover_url: null, status: "published", published_at: "2026-11-15T08:00:00Z", author_id: uid(G.user, 1), deleted_at: null },
  { ...base, id: uid(G.post, 3), type: "news", title: "[DEMO] Berita Draf (tidak boleh tampil)", slug: "demo-berita-draf", excerpt: null, content: "Draf.", cover_url: null, status: "draft", published_at: null, author_id: uid(G.user, 1), deleted_at: null },
];

const announcements: MockData["announcements"] = [
  { ...base, id: uid(G.announcement, 1), title: "[DEMO] Pengumuman Disematkan", content: "Isi pengumuman demo.", starts_at: "2026-11-01T00:00:00Z", ends_at: null, is_pinned: true, status: "published", created_by: uid(G.user, 1) },
  { ...base, id: uid(G.announcement, 2), title: "[DEMO] Pengumuman Sudah Berakhir", content: "Tidak boleh tampil sebagai aktif.", starts_at: "2026-01-01T00:00:00Z", ends_at: "2026-02-01T00:00:00Z", is_pinned: false, status: "published", created_by: uid(G.user, 1) },
];

const events: MockData["events"] = [
  { ...base, id: uid(G.event, 1), title: "[DEMO] Kegiatan Contoh Mendatang", slug: "demo-kegiatan-mendatang", description: "Deskripsi kegiatan demo.", location: null, starts_at: "2027-01-15T09:00:00Z", ends_at: null, capacity: null, registration_required: false, cover_url: null, status: "published", created_by: uid(G.user, 1) },
  { ...base, id: uid(G.event, 2), title: "[DEMO] Kegiatan Contoh Selesai", slug: "demo-kegiatan-selesai", description: "Deskripsi kegiatan demo.", location: null, starts_at: "2026-10-10T09:00:00Z", ends_at: "2026-10-10T12:00:00Z", capacity: null, registration_required: false, cover_url: null, status: "completed", created_by: uid(G.user, 1) },
  { ...base, id: uid(G.event, 3), title: "[DEMO] Kegiatan Draf (tidak boleh tampil)", slug: "demo-kegiatan-draf", description: null, location: null, starts_at: "2027-03-01T09:00:00Z", ends_at: null, capacity: null, registration_required: false, cover_url: null, status: "draft", created_by: uid(G.user, 1) },
];

// image_url kosong: belum ada aset gambar. UI jangan merender <img> bila kosong.
const galleries: MockData["galleries"] = [
  { ...base, id: uid(G.gallery, 1), title: "[DEMO] Foto Contoh 1", description: null, image_url: "", event_id: null, taken_at: null, sort_order: 1, status: "published" },
  { ...base, id: uid(G.gallery, 2), title: "[DEMO] Foto Contoh 2", description: null, image_url: "", event_id: uid(G.event, 2), taken_at: null, sort_order: 2, status: "published" },
];

const faqs: MockData["faqs"] = [
  { ...base, id: uid(G.faq, 1), question: "[DEMO] Pertanyaan contoh 1?", answer: "Jawaban demo.", sort_order: 1, status: "published" },
  { ...base, id: uid(G.faq, 2), question: "[DEMO] Pertanyaan contoh 2?", answer: "Jawaban demo.", sort_order: 2, status: "published" },
];

export const mockData: MockData = {
  users, staff_positions, organization_units, staff_profiles, library_profiles,
  publishers, authors, book_authors, categories, classifications, locations, books, book_copies,
  posts, announcements, events, galleries, faqs,
};
