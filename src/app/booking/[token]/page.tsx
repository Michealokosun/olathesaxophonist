import Link from "next/link";
import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";
import ManageBookingClient from "@/components/booking/ManageBookingClient";
import {
  buildBookingLinksAndEmailContext,
  canClientModifyBooking,
} from "@/lib/booking-helpers";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ManageBookingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  if (!isDatabaseConfigured()) {
    return (
      <>
        <SiteHeader />
        <main className="subpage-shell">
          <div className="subpage-container" style={{ maxWidth: 680 }}>
            <div className="booking-panel">
              <h2>Database not configured</h2>
              <p className="booking-panel-sub">
                Please configure <code>DATABASE_URL</code> to view bookings.
              </p>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  const booking = await prisma.booking.findUnique({
    where: { manageToken: token },
  });

  if (!booking) {
    return (
      <>
        <SiteHeader />
        <main className="subpage-shell">
          <div className="subpage-container" style={{ maxWidth: 680 }}>
            <div className="booking-panel">
              <span className="section-kicker">BOOKING NOT FOUND</span>
              <h1 style={{ fontFamily: "var(--serif)", margin: "10px 0 12px" }}>
                Invalid or expired link
              </h1>
              <p className="booking-panel-sub">
                We couldn&apos;t find a booking matching this link.
              </p>
              <Link href="/book" className="btn-gold-solid">
                Go to Booking Page
              </Link>
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  const settings = await prisma.bookingSettings.findUnique({
    where: { id: "default" },
  });
  const cancelCutoffDays = settings?.cancelCutoffDays ?? 7;
  const hostWhatsappNumber = settings?.whatsappNumber || "2347015636033";

  const modifyCheck = canClientModifyBooking(booking, cancelCutoffDays);
  const { whatsappUrl } = buildBookingLinksAndEmailContext({
    booking,
    hostWhatsappNumber,
  });

  return (
    <>
      <SiteHeader />
      <main>
        <ManageBookingClient
          token={token}
          initialBooking={{
            id: booking.id,
            referenceCode: booking.referenceCode,
            status: booking.status,
            packageId: booking.packageId,
            packageName: booking.packageName,
            packagePrice: booking.packagePrice,
            durationMinutes: booking.durationMinutes,
            startAt: booking.startAt.toISOString(),
            endAt: booking.endAt.toISOString(),
            timeZone: booking.timeZone,
            clientName: booking.clientName,
            clientEmail: booking.clientEmail,
            clientPhone: booking.clientPhone,
            venueName: booking.venueName,
            venueAddress: booking.venueAddress,
            eventType: booking.eventType,
            notes: booking.notes,
            declineReason: booking.declineReason,
          }}
          cancelCutoffDays={cancelCutoffDays}
          initialCanModify={modifyCheck.allowed}
          initialModifyBlockedReason={modifyCheck.reason || null}
          initialWhatsappUrl={whatsappUrl}
        />
      </main>
      <SiteFooter />
    </>
  );
}
