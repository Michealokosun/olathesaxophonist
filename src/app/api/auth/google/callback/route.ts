import { NextRequest, NextResponse } from "next/server";
import {
  OAUTH_STATE_COOKIE,
  createSessionToken,
  getAdminCookieOptions,
  isAdminEmailAllowed,
} from "@/lib/auth";
import { ensureBookingDefaults } from "@/lib/booking-config";
import {
  createGoogleOAuthClient,
  getAppBaseUrl,
  listGoogleCalendars,
} from "@/lib/google-calendar";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const baseUrl = getAppBaseUrl(request.nextUrl.origin);
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const errorParam = request.nextUrl.searchParams.get("error");
  const expectedState = request.cookies.get(OAUTH_STATE_COOKIE)?.value;

  if (errorParam) {
    return NextResponse.redirect(`${baseUrl}/admin?error=oauth_denied`);
  }

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(`${baseUrl}/admin?error=invalid_state`);
  }

  try {
    const redirectUri = `${baseUrl}/api/auth/google/callback`;
    const client = createGoogleOAuthClient(redirectUri);
    const { tokens } = await client.getToken(code);

    if (!tokens.id_token) {
      return NextResponse.redirect(`${baseUrl}/admin?error=missing_id_token`);
    }

    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const email = payload?.email?.toLowerCase();

    if (!email || !payload?.email_verified) {
      return NextResponse.redirect(`${baseUrl}/admin?error=email_unverified`);
    }

    if (!isAdminEmailAllowed(email)) {
      return NextResponse.redirect(`${baseUrl}/admin?error=unauthorized_email`);
    }

    if (isDatabaseConfigured()) {
      await ensureBookingDefaults();
      const existing = await prisma.bookingSettings.findUnique({
        where: { id: "default" },
      });

      const refreshToken =
        tokens.refresh_token || existing?.googleRefreshToken || null;

      let readCalendarIds = existing?.readCalendarIds ?? [];
      let writeCalendarId = existing?.writeCalendarId ?? null;

      if (refreshToken && (!writeCalendarId || readCalendarIds.length === 0)) {
        try {
          const calendars = await listGoogleCalendars(refreshToken);
          const primary = calendars.find((c) => c.primary) || calendars[0];
          if (primary) {
            if (!writeCalendarId) writeCalendarId = primary.id;
            if (readCalendarIds.length === 0) readCalendarIds = [primary.id];
          }
        } catch (calError) {
          console.error("Failed to fetch initial Google calendars:", calError);
        }
      }

      await prisma.bookingSettings.update({
        where: { id: "default" },
        data: {
          googleAccountEmail: email,
          ...(tokens.refresh_token
            ? { googleRefreshToken: tokens.refresh_token }
            : {}),
          readCalendarIds,
          writeCalendarId,
        },
      });
    }

    const sessionToken = createSessionToken(email);
    const response = NextResponse.redirect(`${baseUrl}/admin`);
    response.cookies.set({
      ...getAdminCookieOptions(),
      value: sessionToken,
    });
    response.cookies.delete(OAUTH_STATE_COOKIE);
    return response;
  } catch (error) {
    console.error("Google OAuth callback failed:", error);
    return NextResponse.redirect(`${baseUrl}/admin?error=oauth_failed`);
  }
}
