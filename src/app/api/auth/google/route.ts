import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { OAUTH_STATE_COOKIE } from "@/lib/auth";
import {
  buildGoogleAuthUrl,
  getAppBaseUrl,
  isGoogleOAuthConfigured,
} from "@/lib/google-calendar";

export async function GET(request: NextRequest) {
  if (!isGoogleOAuthConfigured()) {
    const baseUrl = getAppBaseUrl(request.nextUrl.origin);
    return NextResponse.redirect(`${baseUrl}/admin?error=oauth_not_configured`);
  }

  const state = crypto.randomBytes(24).toString("hex");
  const baseUrl = getAppBaseUrl(request.nextUrl.origin);
  const redirectUri = `${baseUrl}/api/auth/google/callback`;
  const authUrl = buildGoogleAuthUrl(state, redirectUri);

  const response = NextResponse.redirect(authUrl);
  response.cookies.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  });
  return response;
}
