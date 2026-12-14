import { NextRequest, NextResponse } from "next/server";
import { buildBookingLinksAndEmailContext } from "@/lib/booking-helpers";
import { sendBookingReminderEmail } from "@/lib/email";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  const authHeader = request.headers.get("authorization");

  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, sent48: 0, sent24: 0 });
  }

  const now = new Date();
  const in24h = new Date(now.getTime() + 24 * 3_600_000);
  const in48h = new Date(now.getTime() + 48 * 3_600_000);

  const settings = await prisma.bookingSettings.findUnique({
    where: { id: "default" },
  });
  const hostWhatsappNumber = settings?.whatsappNumber || "2347015636033";

  const [due48, due24] = await Promise.all([
    prisma.booking.findMany({
      where: {
        status: "CONFIRMED",
        reminder48SentAt: null,
        startAt: { gt: in24h, lte: in48h },
      },
    }),
    prisma.booking.findMany({
      where: {
        status: "CONFIRMED",
        reminder24SentAt: null,
        startAt: { gt: now, lte: in24h },
      },
    }),
  ]);

  let sent48 = 0;
  for (const booking of due48) {
    const { emailContext } = buildBookingLinksAndEmailContext({
      booking,
      hostWhatsappNumber,
      requestOrigin: request.nextUrl.origin,
    });
    await sendBookingReminderEmail({ ...emailContext, hoursBefore: 48 });
    await prisma.booking.update({
      where: { id: booking.id },
      data: { reminder48SentAt: new Date() },
    });
    sent48 += 1;
  }

  let sent24 = 0;
  for (const booking of due24) {
    const { emailContext } = buildBookingLinksAndEmailContext({
      booking,
      hostWhatsappNumber,
      requestOrigin: request.nextUrl.origin,
    });
    await sendBookingReminderEmail({ ...emailContext, hoursBefore: 24 });
    await prisma.booking.update({
      where: { id: booking.id },
      data: { reminder24SentAt: new Date() },
    });
    sent24 += 1;
  }

  return NextResponse.json({ ok: true, sent48, sent24 });
}
