"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-xl font-bold">Terjadi kesalahan</h1>
      <p className="mt-2 text-sm text-gray-600">
        Maaf, halaman gagal dimuat.{error.digest ? ` (kode: ${error.digest})` : ""}
      </p>
      <button onClick={reset} className="mt-4 rounded border px-3 py-1 text-sm hover:bg-gray-50">
        Coba lagi
      </button>
    </main>
  );
}
