import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureBookingDefaults } from "@/lib/booking-config";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { buildHostToClientWhatsappUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ bookings: [] });
  }

  await ensureBookingDefaults();
  const statusFilter = request.nextUrl.searchParams.get("status");

  const bookings = await prisma.booking.findMany({
    where:
      statusFilter &&
      ["PENDING", "CONFIRMED", "DECLINED", "CANCELLED"].includes(statusFilter)
        ? {
            status: statusFilter as
              | "PENDING"
              | "CONFIRMED"
              | "DECLINED"
              | "CANCELLED",
          }
        : undefined,
    orderBy: [{ startAt: "asc" }],
  });

  const activeBookings = bookings.filter(
    (b) => b.status === "PENDING" || b.status === "CONFIRMED",
  );

  const enriched = bookings.map((booking) => {
    const overlaps: Array<{
      id: string;
      referenceCode: string;
      status: string;
      clientName: string;
    }> = [];

    if (booking.status === "PENDING" || booking.status === "CONFIRMED") {
      const bStart = booking.startAt.getTime();
      const bEnd = booking.endAt.getTime();
      for (const other of activeBookings) {
        if (other.id === booking.id) continue;
        const gapAfter =
          Math.max(other.bufferAfterMinutes, booking.bufferBeforeMinutes) *
          60_000;
        const gapBefore =
          Math.max(booking.bufferAfterMinutes, other.bufferBeforeMinutes) *
          60_000;
        if (
          bStart < other.endAt.getTime() + gapAfter &&
          bEnd + gapBefore > other.startAt.getTime()
        ) {
          overlaps.push({
            id: other.id,
            referenceCode: other.referenceCode,
            status: other.status,
            clientName: other.clientName,
          });
        }
      }
    }

    return {
      id: booking.id,
      referenceCode: booking.referenceCode,
      manageToken: booking.manageToken,
      status: booking.status,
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
      googleEventId: booking.googleEventId,
      createdAt: booking.createdAt.toISOString(),
      overlaps,
      whatsappUrl: buildHostToClientWhatsappUrl({
        clientPhone: booking.clientPhone,
        clientName: booking.clientName,
        referenceCode: booking.referenceCode,
        packageName: booking.packageName,
      }),
    };
  });

  return NextResponse.json({ bookings: enriched });
}
