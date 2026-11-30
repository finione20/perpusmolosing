import Link from "next/link";
import { APP_CONFIG } from "@/config/app";

// Kerangka halaman masuk/daftar: minimal.
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-4 block text-center font-semibold">
          {APP_CONFIG.shortName}
        </Link>
        <div className="rounded border p-6">{children}</div>
        <p className="mt-3 text-center text-xs text-gray-500">
          <Link href="/" className="hover:underline">
            Kembali ke beranda
          </Link>
        </p>
      </div>
    </div>
  );
}
