import Link from "next/link";
import { AREAS, AREA_ORDER } from "@/config/navigation";

// Peta situs sementara untuk memeriksa semua rute. Dihapus/disembunyikan pada tahap tampilan.
export function DevSiteMap() {
  return (
    <section className="mt-8 border-t pt-4">
      <h2 className="text-lg font-semibold">Peta situs (sementara, untuk pemeriksaan rute)</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {AREA_ORDER.map((key) => (
          <div key={key}>
            <h3 className="text-sm font-semibold">{AREAS[key].label}</h3>
            <ul className="mt-1 list-disc pl-5 text-sm">
              {AREAS[key].items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-blue-700 hover:underline">
                    {item.label}
                  </Link>{" "}
                  <code className="text-xs text-gray-500">{item.href}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
