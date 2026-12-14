import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlotsForDate } from "@/lib/availability";
import { FALLBACK_PACKAGES } from "@/lib/booking-config";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

function isValidDateKey(value: string | null): value is string {
  return value !== null && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(value);
}

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  const packageId = request.nextUrl.searchParams.get("packageId");
  const excludeBookingId =
    request.nextUrl.searchParams.get("excludeBookingId") || undefined;

  if (!isValidDateKey(date)) {
    return NextResponse.json(
      { error: "A date in YYYY-MM-DD format is required." },
      { status: 400 },
    );
  }

  let durationMinutes = 30;
  if (packageId) {
    if (isDatabaseConfigured()) {
      const pkg = await prisma.gigPackage.findUnique({
        where: { id: packageId },
        select: { durationMinutes: true },
      });
      if (pkg) {
        durationMinutes = pkg.durationMinutes;
      }
    } else {
      const fallback = FALLBACK_PACKAGES.find(
        (p) => p.id === packageId || p.slug === packageId,
      );
      if (fallback) {
        durationMinutes = fallback.durationMinutes;
      }
    }
  }

  try {
    const result = await getAvailableSlotsForDate({
      dateKey: date,
      durationMinutes,
      excludeBookingId,
    });
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    console.error("Failed to compute available slots:", error);
    return NextResponse.json(
      { error: "Could not load time slots for this date." },
      { status: 502 },
    );
  }
}
