import { AREAS, findNavItem, type AreaKey } from "@/config/navigation";

interface Props {
  area: AreaKey;
  href: string;
}

// Halaman sementara untuk setiap modul. Diganti halaman asli per modul pada tahap berikutnya.
export function PlaceholderPage({ area, href }: Props) {
  const areaConfig = AREAS[area];
  const item = findNavItem(area, href);
  return (
    <section>
      <p className="text-xs uppercase tracking-wide text-gray-500">{areaConfig.label}</p>
      <h1 className="mt-1 text-2xl font-bold">{item?.label ?? "Halaman"}</h1>
      <p className="mt-1 text-sm text-gray-500">
        Rute: <code>{href}</code>
      </p>
      <div className="mt-4 rounded border border-yellow-400 bg-yellow-50 p-3 text-sm">
        <strong>Placeholder.</strong> Halaman ini baru kerangka rute. Belum terhubung ke data, form,
        maupun hak akses.
      </div>
    </section>
  );
}
