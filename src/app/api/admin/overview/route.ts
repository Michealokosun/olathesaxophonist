import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureBookingDefaults } from "@/lib/booking-config";
import {
  CalendarListEntry,
  isGoogleOAuthConfigured,
  listGoogleCalendars,
} from "@/lib/google-calendar";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      session,
      databaseReady: false,
      oauthConfigured: isGoogleOAuthConfigured(),
      settings: null,
      weekly: [],
      overrides: [],
      packages: [],
      calendars: [],
    });
  }

  await ensureBookingDefaults();

  const [settings, weekly, overrides, packages] = await Promise.all([
    prisma.bookingSettings.findUnique({ where: { id: "default" } }),
    prisma.weeklyAvailability.findMany({ orderBy: { dayOfWeek: "asc" } }),
    prisma.dateOverride.findMany({ orderBy: { date: "asc" } }),
    prisma.gigPackage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
  ]);

  let calendars: CalendarListEntry[] = [];
  if (settings?.googleRefreshToken && isGoogleOAuthConfigured()) {
    try {
      calendars = await listGoogleCalendars(settings.googleRefreshToken);
    } catch (error) {
      console.error("Could not list Google calendars:", error);
    }
  }

  return NextResponse.json({
    session,
    databaseReady: true,
    oauthConfigured: isGoogleOAuthConfigured(),
    googleConnected: Boolean(settings?.googleRefreshToken),
    settings: settings
      ? {
          timeZone: settings.timeZone,
          whatsappNumber: settings.whatsappNumber,
          serviceAreaNote: settings.serviceAreaNote,
          bufferBeforeMinutes: settings.bufferBeforeMinutes,
          bufferAfterMinutes: settings.bufferAfterMinutes,
          minNoticeHours: settings.minNoticeHours,
          maxAdvanceDays: settings.maxAdvanceDays,
          cancelCutoffDays: settings.cancelCutoffDays,
          slotIntervalMinutes: settings.slotIntervalMinutes,
          readCalendarIds: settings.readCalendarIds,
          writeCalendarId: settings.writeCalendarId,
          googleAccountEmail: settings.googleAccountEmail,
        }
      : null,
    weekly,
    overrides,
    packages,
    calendars,
  });
}
