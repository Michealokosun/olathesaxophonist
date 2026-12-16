import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifySlotIsAvailable } from "@/lib/availability";
import { ensureBookingDefaults } from "@/lib/booking-config";
import {
  buildBookingLinksAndEmailContext,
  generateManageToken,
  generateReferenceCode,
} from "@/lib/booking-helpers";
import { sendBookingRequestEmails } from "@/lib/email";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const createBookingSchema = z.object({
  packageId: z.string().min(1, "Please select a performance package."),
  startAt: z.string().datetime({ message: "Please select a valid time slot." }),
  clientName: z.string().trim().min(2, "Full name is required.").max(120),
  clientEmail: z.string().trim().email("Please enter a valid email address."),
  clientPhone: z
    .string()
    .trim()
    .min(7, "Please enter a valid WhatsApp phone number.")
    .max(25),
  venueName: z.string().trim().max(160).nullable().optional(),
  venueAddress: z
    .string()
    .trim()
    .min(5, "Venue street address is required.")
    .max(300),
  eventType: z.string().trim().min(2, "Event type is required.").max(80),
  notes: z.string().trim().max(1500).optional(),
  website: z.string().optional(), // honeypot field
});

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`booking-create:${ip}`, 8, 15 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many booking requests. Please wait a few minutes." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Booking database is not configured yet. Please set DATABASE_URL and run Prisma migrations.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = createBookingSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || "Invalid booking form input." },
      { status: 400 },
    );
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ error: "Request rejected." }, { status: 400 });
  }

  const normalizedPhoneDigits = data.clientPhone.replace(/[^\d+]/g, "");
  if (normalizedPhoneDigits.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { error: "Please provide a valid phone number with country code." },
      { status: 400 },
    );
  }

  try {
    await ensureBookingDefaults();

    const [pkg, settings] = await Promise.all([
      prisma.gigPackage.findUnique({ where: { id: data.packageId } }),
      prisma.bookingSettings.findUnique({ where: { id: "default" } }),
    ]);

    if (!pkg || !pkg.active) {
      return NextResponse.json(
        { error: "Selected package is unavailable." },
        { status: 404 },
      );
    }

    const startAt = new Date(data.startAt);
    const endAt = new Date(startAt.getTime() + pkg.durationMinutes * 60_000);

    const slotCheck = await verifySlotIsAvailable({
      startAt,
      durationMinutes: pkg.durationMinutes,
    });
    if (!slotCheck.available) {
      return NextResponse.json(
        { error: slotCheck.reason || "Selected time slot is no longer open." },
        { status: 409 },
      );
    }

    const referenceCode = generateReferenceCode();
    const manageToken = generateManageToken();

    const booking = await prisma.booking.create({
      data: {
        referenceCode,
        manageToken,
        status: "PENDING",
        packageId: pkg.id,
        packageName: pkg.name,
        packagePrice: pkg.priceLabel,
        durationMinutes: pkg.durationMinutes,
        bufferBeforeMinutes: slotCheck.bufferBeforeMinutes,
        bufferAfterMinutes: slotCheck.bufferAfterMinutes,
        startAt,
        endAt,
        timeZone: slotCheck.timeZone,
        clientName: data.clientName,
        clientEmail: data.clientEmail.toLowerCase(),
        clientPhone: normalizedPhoneDigits.startsWith("+")
          ? normalizedPhoneDigits
          : `+${normalizedPhoneDigits}`,
        venueName: data.venueName?.trim() || null,
        venueAddress: data.venueAddress,
        eventType: data.eventType,
        notes: data.notes?.trim() || null,
      },
    });

    const hostWhatsappNumber = settings?.whatsappNumber || "2347015636033";
    const { manageUrl, whatsappUrl, emailContext } =
      buildBookingLinksAndEmailContext({
        booking,
        hostWhatsappNumber,
        requestOrigin: request.nextUrl.origin,
      });

    await sendBookingRequestEmails(emailContext);

    return NextResponse.json(
      {
        referenceCode: booking.referenceCode,
        manageToken: booking.manageToken,
        manageUrl,
        whatsappUrl,
        booking: {
          id: booking.id,
          status: booking.status,
          packageName: booking.packageName,
          packagePrice: booking.packagePrice,
          startAt: booking.startAt.toISOString(),
          endAt: booking.endAt.toISOString(),
          timeZone: booking.timeZone,
          venueName: booking.venueName,
          venueAddress: booking.venueAddress,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to create booking:", error);
    return NextResponse.json(
      { error: "Could not submit booking request. Please try again." },
      { status: 500 },
    );
  }
}
