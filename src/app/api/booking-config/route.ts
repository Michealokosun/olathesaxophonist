import { NextResponse } from "next/server";
import { getPublicBookingConfig } from "@/lib/booking-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = await getPublicBookingConfig();
  return NextResponse.json(config, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
