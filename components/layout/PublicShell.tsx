import Link from "next/link";
import { APP_CONFIG } from "@/config/app";
import { AREAS } from "@/config/navigation";
import { NavLink } from "@/components/layout/NavLink";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

// Kerangka website publik: header + menu + footer sederhana.
export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link href="/" className="font-semibold">
            {APP_CONFIG.shortName}
          </Link>
          <Link href="/login" className="ml-auto rounded border px-3 py-1 text-sm hover:bg-gray-50">
            Masuk
          </Link>
        </div>
        <nav aria-label="Menu publik" className="mx-auto flex max-w-5xl flex-wrap gap-x-4 gap-y-1 px-4 pb-3 text-sm">
          {AREAS.public.items.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              activeClassName="font-semibold text-blue-800"
              inactiveClassName="text-gray-700 hover:underline"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 p-4 md:p-6">
        <Breadcrumb area="public" />
        {children}
      </main>
      <footer className="border-t bg-gray-50 px-4 py-4 text-xs text-gray-600">
        <div className="mx-auto max-w-5xl">
          <p className="font-semibold">{APP_CONFIG.name}</p>
          <p>NPP {APP_CONFIG.npp}</p>
          <p>{APP_CONFIG.location}</p>
        </div>
      </footer>
    </div>
  );
}
