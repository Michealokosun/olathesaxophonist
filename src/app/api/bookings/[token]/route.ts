import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifySlotIsAvailable } from "@/lib/availability";
import {
  buildBookingLinksAndEmailContext,
  canClientModifyBooking,
} from "@/lib/booking-helpers";
import {
  sendBookingCancelledEmails,
  sendBookingRescheduledEmails,
} from "@/lib/email";
import { deleteGoogleCalendarEvent } from "@/lib/google-calendar";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const rescheduleSchema = z.object({
  startAt: z.string().datetime({ message: "Please select a valid new slot." }),
});

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ token: string }> },
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 },
    );
  }

  const { token } = await context.params;
  const booking = await prisma.booking.findUnique({
    where: { manageToken: token },
  });
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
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
    requestOrigin: request.nextUrl.origin,
  });

  return NextResponse.json({
    booking: {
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
      createdAt: booking.createdAt.toISOString(),
    },
    cancelCutoffDays,
    canModify: modifyCheck.allowed,
    modifyBlockedReason: modifyCheck.reason || null,
    whatsappUrl,
  });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ token: string }> },
) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`booking-reschedule:${ip}`, 10, 15 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many reschedule attempts. Please wait a few minutes." },
      { status: 429 },
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 },
    );
  }

  const { token } = await context.params;
  const booking = await prisma.booking.findUnique({
    where: { manageToken: token },
  });
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const settings = await prisma.bookingSettings.findUnique({
    where: { id: "default" },
  });
  const cancelCutoffDays = settings?.cancelCutoffDays ?? 7;
  const modifyCheck = canClientModifyBooking(booking, cancelCutoffDays);
  if (!modifyCheck.allowed) {
    return NextResponse.json(
      { error: modifyCheck.reason || "Booking cannot be rescheduled." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = rescheduleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid new time slot." },
      { status: 400 },
    );
  }

  const newStartAt = new Date(parsed.data.startAt);
  const newEndAt = new Date(
    newStartAt.getTime() + booking.durationMinutes * 60_000,
  );

  const slotCheck = await verifySlotIsAvailable({
    startAt: newStartAt,
    durationMinutes: booking.durationMinutes,
    excludeBookingId: booking.id,
  });
  if (!slotCheck.available) {
    return NextResponse.json(
      { error: slotCheck.reason || "Selected time slot is unavailable." },
      { status: 409 },
    );
  }

  if (
    booking.googleEventId &&
    booking.googleCalendarId &&
    settings?.googleRefreshToken
  ) {
    try {
      await deleteGoogleCalendarEvent({
        refreshToken: settings.googleRefreshToken,
        calendarId: booking.googleCalendarId,
        eventId: booking.googleEventId,
      });
    } catch (error) {
      console.error("Failed to remove old Google Calendar event on reschedule:", error);
    }
  }

  const updated = await prisma.booking.update({
    where: { id: booking.id },
    data: {
      startAt: newStartAt,
      endAt: newEndAt,
      status: "PENDING",
      googleEventId: null,
      googleCalendarId: null,
      approvedAt: null,
      reminder48SentAt: null,
      reminder24SentAt: null,
    },
  });

  const hostWhatsappNumber = settings?.whatsappNumber || "2347015636033";
  const { whatsappUrl, emailContext } = buildBookingLinksAndEmailContext({
    booking: updated,
    hostWhatsappNumber,
    requestOrigin: request.nextUrl.origin,
  });

  await sendBookingRescheduledEmails(emailContext);

  return NextResponse.json({
    booking: {
      id: updated.id,
      status: updated.status,
      startAt: updated.startAt.toISOString(),
      endAt: updated.endAt.toISOString(),
    },
    whatsappUrl,
  });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ token: string }> },
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 },
    );
  }

  const { token } = await context.params;
  const booking = await prisma.booking.findUnique({
    where: { manageToken: token },
  });
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const settings = await prisma.bookingSettings.findUnique({
    where: { id: "default" },
  });
  const cancelCutoffDays = settings?.cancelCutoffDays ?? 7;
  const modifyCheck = canClientModifyBooking(booking, cancelCutoffDays);
  if (!modifyCheck.allowed) {
    return NextResponse.json(
      { error: modifyCheck.reason || "Booking cannot be cancelled." },
      { status: 403 },
    );
  }

  if (
    booking.googleEventId &&
    booking.googleCalendarId &&
    settings?.googleRefreshToken
  ) {
    try {
      await deleteGoogleCalendarEvent({
        refreshToken: settings.googleRefreshToken,
        calendarId: booking.googleCalendarId,
        eventId: booking.googleEventId,
      });
    } catch (error) {
      console.error("Failed to remove Google Calendar event on cancel:", error);
    }
  }

  const updated = await prisma.booking.update({
    where: { id: booking.id },
    data: {
      status: "CANCELLED",
      cancelledAt: new Date(),
      googleEventId: null,
      googleCalendarId: null,
    },
  });

  const hostWhatsappNumber = settings?.whatsappNumber || "2347015636033";
  const { emailContext } = buildBookingLinksAndEmailContext({
    booking: updated,
    hostWhatsappNumber,
    requestOrigin: request.nextUrl.origin,
  });

  await sendBookingCancelledEmails({
    ...emailContext,
    cancelledBy: "client",
  });

  return NextResponse.json({ ok: true, status: updated.status });
}
