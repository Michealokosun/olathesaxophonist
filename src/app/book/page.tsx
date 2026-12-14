import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";
import BookPageClient from "@/components/booking/BookPageClient";
import { getPublicBookingConfig } from "@/lib/booking-config";

export const dynamic = "force-dynamic";

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; date?: string }>;
}) {
  const params = await searchParams;
  const { packages, settings, databaseReady } = await getPublicBookingConfig();

  return (
    <>
      <SiteHeader />
      <main>
        <BookPageClient
          packages={packages}
          settings={settings}
          databaseReady={databaseReady}
          initialPackageSlug={params.package}
          initialDate={params.date}
        />
      </main>
      <SiteFooter />
    </>
  );
}
