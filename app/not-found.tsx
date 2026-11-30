import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-gray-600">Alamat yang kamu buka tidak tersedia.</p>
      <Link href="/" className="mt-4 inline-block text-blue-700 hover:underline">
        Kembali ke beranda
      </Link>
    </main>
  );
}
