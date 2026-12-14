import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { ensureBookingDefaults } from "@/lib/booking-config";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

const settingsSchema = z.object({
  timeZone: z.string().trim().min(2).max(80),
  whatsappNumber: z.string().trim().min(7).max(25),
  serviceAreaNote: z.string().trim().min(5).max(500),
  bufferBeforeMinutes: z.number().int().min(0).max(480),
  bufferAfterMinutes: z.number().int().min(0).max(480),
  minNoticeHours: z.number().int().min(0).max(720),
  maxAdvanceDays: z.number().int().min(7).max(730),
  cancelCutoffDays: z.number().int().min(0).max(90),
  slotIntervalMinutes: z.number().int().min(15).max(120),
  readCalendarIds: z.array(z.string()).optional(),
  writeCalendarId: z.string().nullable().optional(),
});

export async function PATCH(request: NextRequest) {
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

  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid settings input." },
      { status: 400 },
    );
  }

  await ensureBookingDefaults();
  const data = parsed.data;
  const digits = data.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 7) {
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp number with country code." },
      { status: 400 },
    );
  }

  const updated = await prisma.bookingSettings.update({
    where: { id: "default" },
    data: {
      timeZone: data.timeZone,
      whatsappNumber: digits,
      serviceAreaNote: data.serviceAreaNote,
      bufferBeforeMinutes: data.bufferBeforeMinutes,
      bufferAfterMinutes: data.bufferAfterMinutes,
      minNoticeHours: data.minNoticeHours,
      maxAdvanceDays: data.maxAdvanceDays,
      cancelCutoffDays: data.cancelCutoffDays,
      slotIntervalMinutes: data.slotIntervalMinutes,
      ...(data.readCalendarIds !== undefined
        ? { readCalendarIds: data.readCalendarIds }
        : {}),
      ...(data.writeCalendarId !== undefined
        ? { writeCalendarId: data.writeCalendarId }
        : {}),
    },
  });

  return NextResponse.json({
    settings: {
      timeZone: updated.timeZone,
      whatsappNumber: updated.whatsappNumber,
      serviceAreaNote: updated.serviceAreaNote,
      bufferBeforeMinutes: updated.bufferBeforeMinutes,
      bufferAfterMinutes: updated.bufferAfterMinutes,
      minNoticeHours: updated.minNoticeHours,
      maxAdvanceDays: updated.maxAdvanceDays,
      cancelCutoffDays: updated.cancelCutoffDays,
      slotIntervalMinutes: updated.slotIntervalMinutes,
      readCalendarIds: updated.readCalendarIds,
      writeCalendarId: updated.writeCalendarId,
    },
  });
}
