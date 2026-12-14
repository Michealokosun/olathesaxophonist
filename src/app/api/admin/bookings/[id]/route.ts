import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { verifySlotIsAvailable } from "@/lib/availability";
import { buildBookingLinksAndEmailContext } from "@/lib/booking-helpers";
import {
  sendBookingApprovedEmail,
  sendBookingCancelledEmails,
  sendBookingDeclinedEmail,
} from "@/lib/email";
import {
  createGoogleCalendarEvent,
  deleteGoogleCalendarEvent,
} from "@/lib/google-calendar";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

const actionSchema = z.object({
  action: z.enum(["approve", "decline", "cancel"]),
  declineReason: z.string().trim().max(600).optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = actionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid action payload." },
      { status: 400 },
    );
  }

  const { id } = await context.params;
  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const settings = await prisma.bookingSettings.findUnique({
    where: { id: "default" },
  });
  const hostWhatsappNumber = settings?.whatsappNumber || "2347015636033";

  if (parsed.data.action === "approve") {
    if (booking.status === "CONFIRMED") {
      return NextResponse.json(
        { error: "Booking is already confirmed." },
        { status: 400 },
      );
    }

    const slotCheck = await verifySlotIsAvailable({
      startAt: booking.startAt,
      durationMinutes: booking.durationMinutes,
      excludeBookingId: booking.id,
    });
    if (!slotCheck.available) {
      return NextResponse.json(
        {
          error:
            slotCheck.reason ||
            "Cannot approve: time slot conflicts with a confirmed gig or calendar event.",
        },
        { status: 409 },
      );
    }

    let googleEventId: string | null = booking.googleEventId;
    let googleCalendarId: string | null = booking.googleCalendarId;
    let calendarWarning: string | null = null;

    const targetCalendarId =
      settings?.writeCalendarId || process.env.GOOGLE_CALENDAR_ID || "primary";

    if (settings?.googleRefreshToken && targetCalendarId) {
      try {
        const created = await createGoogleCalendarEvent({
          refreshToken: settings.googleRefreshToken,
          calendarId: targetCalendarId,
          booking,
        });
        googleEventId = created.eventId;
        googleCalendarId = created.calendarId;
      } catch (error) {
        console.error("Failed to create Google Calendar event:", error);
        calendarWarning =
          "Booking confirmed in database, but creating the Google Calendar event failed.";
      }
    } else {
      calendarWarning =
        "Booking confirmed. Connect Google Calendar in Admin Settings to automatically create calendar events.";
    }

    const updated = await prisma.booking.update({
      where: { id: booking.id },
      data: {
        status: "CONFIRMED",
        approvedAt: new Date(),
        declineReason: null,
        googleEventId,
        googleCalendarId,
      },
    });

    const { emailContext } = buildBookingLinksAndEmailContext({
      booking: updated,
      hostWhatsappNumber,
      requestOrigin: request.nextUrl.origin,
    });
    await sendBookingApprovedEmail(emailContext);

    return NextResponse.json({
      booking: updated,
      warning: calendarWarning,
    });
  }

  if (parsed.data.action === "decline") {
    const updated = await prisma.booking.update({
      where: { id: booking.id },
      data: {
        status: "DECLINED",
        declinedAt: new Date(),
        declineReason: parsed.data.declineReason?.trim() || null,
      },
    });

    const { emailContext } = buildBookingLinksAndEmailContext({
      booking: updated,
      hostWhatsappNumber,
      requestOrigin: request.nextUrl.origin,
    });
    await sendBookingDeclinedEmail(emailContext);

    return NextResponse.json({ booking: updated });
  }

  // Cancel by host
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
      console.error("Failed to delete Google Calendar event on host cancel:", error);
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

  const { emailContext } = buildBookingLinksAndEmailContext({
    booking: updated,
    hostWhatsappNumber,
    requestOrigin: request.nextUrl.origin,
  });
  await sendBookingCancelledEmails({
    ...emailContext,
    cancelledBy: "host",
  });

  return NextResponse.json({ booking: updated });
}
