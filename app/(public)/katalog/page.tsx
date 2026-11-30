import Link from "next/link";
import { isMockMode } from "@/config/data-mode";
import { AREAS, findNavItem } from "@/config/navigation";
import { listCatalog } from "@/services/book-service";

interface Props {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}

function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function pageHref(q: string, page: number): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/katalog?${qs}` : "/katalog";
}

// Halaman bukti alur UI → service → repository (Tahap 6a). Belum ada filter kategori, detail buku, maupun sampul.
export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const q = first(sp.q).trim();
  const page = Number.parseInt(first(sp.page), 10);
  const result = await listCatalog({ search: q, page: Number.isFinite(page) ? page : 1 });
  const title = findNavItem("public", "/katalog")?.label ?? "Katalog buku";

  return (
    <section>
      <p className="text-xs uppercase tracking-wide text-gray-500">{AREAS.public.label}</p>
      <h1 className="mt-1 text-2xl font-bold">{title}</h1>

      {isMockMode && (
        <div className="mt-4 rounded border border-yellow-400 bg-yellow-50 p-3 text-sm">
          <strong>Data demo (mode MOCK).</strong> Semua buku di bawah adalah contoh untuk menguji alur sistem, bukan koleksi
          resmi Perpustakaan Molosing.
        </div>
      )}

      <form action="/katalog" method="get" className="mt-4 flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Cari judul, penulis, atau nomor panggil"
          className="w-full max-w-md rounded border border-gray-300 px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded bg-gray-800 px-4 py-2 text-sm text-white">
          Cari
        </button>
      </form>

      {!result.ok ? (
        <div role="alert" className="mt-4 rounded border border-red-400 bg-red-50 p-3 text-sm">
          <strong>Katalog belum dapat ditampilkan.</strong> {result.error.message}
        </div>
      ) : result.data.items.length === 0 ? (
        <p className="mt-6 rounded border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
          {q ? `Tidak ada buku yang cocok dengan “${q}”.` : "Belum ada buku di katalog."}
        </p>
      ) : (
        <>
          <p className="mt-4 text-sm text-gray-500">
            {result.data.total} buku ditemukan{q ? ` untuk “${q}”` : ""}.
          </p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-300 bg-gray-50">
                  <th className="p-2">Judul</th>
                  <th className="p-2">Penulis</th>
                  <th className="p-2">Kategori</th>
                  <th className="p-2">No. panggil</th>
                  <th className="p-2">Tersedia</th>
                </tr>
              </thead>
              <tbody>
                {result.data.items.map((book) => (
                  <tr key={book.id} className="border-b border-gray-200 align-top">
                    <td className="p-2 font-medium">{book.title}</td>
                    <td className="p-2">{book.authors.length > 0 ? book.authors.join(", ") : "-"}</td>
                    <td className="p-2">{book.category_name ?? "-"}</td>
                    <td className="p-2">{book.call_number ?? "-"}</td>
                    <td className="p-2">
                      {book.available_copies} dari {book.total_copies}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {result.data.total > result.data.page_size && (
            <nav aria-label="Halaman katalog" className="mt-4 flex items-center gap-4 text-sm">
              {result.data.page > 1 ? (
                <Link href={pageHref(q, result.data.page - 1)} className="underline">
                  Sebelumnya
                </Link>
              ) : (
                <span className="text-gray-400">Sebelumnya</span>
              )}
              <span>
                Halaman {result.data.page} dari {Math.ceil(result.data.total / result.data.page_size)}
              </span>
              {result.data.page * result.data.page_size < result.data.total ? (
                <Link href={pageHref(q, result.data.page + 1)} className="underline">
                  Berikutnya
                </Link>
              ) : (
                <span className="text-gray-400">Berikutnya</span>
              )}
            </nav>
          )}
        </>
      )}
    </section>
  );
}
