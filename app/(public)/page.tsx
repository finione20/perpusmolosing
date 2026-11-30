import { PlaceholderPage } from "@/components/ui/PlaceholderPage";
import { DevSiteMap } from "@/components/layout/DevSiteMap";

export default function Page() {
  return (
    <>
      <PlaceholderPage area="public" href="/" />
      {/* Peta situs hanya untuk pemeriksaan saat pengembangan; tidak tampil di build produksi. */}
      {process.env.NODE_ENV !== "production" && <DevSiteMap />}
    </>
  );
}
