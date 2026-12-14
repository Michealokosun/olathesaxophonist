import { NextRequest, NextResponse } from "next/server";
import { getMonthAvailability } from "@/lib/availability";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

function isValidMonth(month: string | null): month is string {
  return month !== null && /^\d{4}-(0[1-9]|1[0-2])$/.test(month);
}

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const month = request.nextUrl.searchParams.get("month");
  const packageId = request.nextUrl.searchParams.get("packageId");

  if (!isValidMonth(month)) {
    return NextResponse.json(
      { error: "A month in YYYY-MM format is required." },
      { status: 400 },
    );
  }

  try {
    let durationMinutes = 30;
    if (packageId && isDatabaseConfigured()) {
      const pkg = await prisma.gigPackage.findUnique({
        where: { id: packageId },
        select: { durationMinutes: true },
      });
      if (pkg) {
        durationMinutes = pkg.durationMinutes;
      }
    }

    const result = await getMonthAvailability({
      monthKey: month,
      durationMinutes,
    });

    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    console.error("Failed to load calendar availability:", error);
    return NextResponse.json(
      { error: "Could not read availability right now." },
      { status: 502 },
    );
  }
}
