import { JWT, OAuth2Client } from "google-auth-library";

export type BusyInterval = {
  start: string;
  end: string;
};

export type CalendarListEntry = {
  id: string;
  summary: string;
  primary?: boolean;
  accessRole?: string;
};

type FreeBusyResponse = {
  calendars?: Record<
    string,
    {
      busy?: BusyInterval[];
      errors?: Array<{ reason: string }>;
    }
  >;
};

const CALENDAR_FULL_SCOPE = "https://www.googleapis.com/auth/calendar";
const CALENDAR_FREEBUSY_SCOPE =
  "https://www.googleapis.com/auth/calendar.freebusy";

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim(),
  );
}

export function getAppBaseUrl(requestOrigin?: string): string {
  return (
    process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, "") ||
    requestOrigin ||
    "http://localhost:3000"
  );
}

export function createGoogleOAuthClient(redirectUri?: string): OAuth2Client {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    throw new Error(
      "GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be configured.",
    );
  }
  return new OAuth2Client(clientId, clientSecret, redirectUri);
}

export function buildGoogleAuthUrl(state: string, redirectUri: string): string {
  const client = createGoogleOAuthClient(redirectUri);
  return client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: ["openid", "email", "profile", CALENDAR_FULL_SCOPE],
    state,
  });
}

function getAuthenticatedOAuthClient(refreshToken: string): OAuth2Client {
  const client = createGoogleOAuthClient();
  client.setCredentials({ refresh_token: refreshToken });
  return client;
}

export async function listGoogleCalendars(
  refreshToken: string,
): Promise<CalendarListEntry[]> {
  const client = getAuthenticatedOAuthClient(refreshToken);
  const { data } = await client.request<{ items?: CalendarListEntry[] }>({
    url: "https://www.googleapis.com/calendar/v3/users/me/calendarList",
    method: "GET",
  });
  return (data.items ?? []).map((item) => ({
    id: item.id,
    summary: item.summary,
    primary: item.primary,
    accessRole: item.accessRole,
  }));
}

export async function getGoogleBusyPeriods(params: {
  timeMin: string;
  timeMax: string;
  timeZone: string;
  refreshToken?: string | null;
  calendarIds?: string[];
}): Promise<BusyInterval[]> {
  const { timeMin, timeMax, timeZone, refreshToken } = params;
  const requestedIds = (params.calendarIds ?? []).filter(Boolean);

  // Prefer connected OAuth refresh token when available
  if (refreshToken && isGoogleOAuthConfigured()) {
    const targets =
      requestedIds.length > 0
        ? requestedIds
        : [process.env.GOOGLE_CALENDAR_ID || "primary"].filter(Boolean);
    const client = getAuthenticatedOAuthClient(refreshToken);
    const { data } = await client.request<FreeBusyResponse>({
      url: "https://www.googleapis.com/calendar/v3/freeBusy",
      method: "POST",
      data: {
        timeMin,
        timeMax,
        timeZone,
        items: targets.map((id) => ({ id })),
      },
    });

    const merged: BusyInterval[] = [];
    for (const id of targets) {
      const entry = data.calendars?.[id];
      if (entry?.busy) {
        merged.push(...entry.busy);
      }
    }
    return merged;
  }

  // Fallback to Service Account JWT if configured (existing site behavior)
  const fallbackCalendarId =
    requestedIds[0] || process.env.GOOGLE_CALENDAR_ID?.trim();
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!fallbackCalendarId || !serviceAccountEmail || !privateKey) {
    return [];
  }

  const auth = new JWT({
    email: serviceAccountEmail,
    key: privateKey,
    scopes: [CALENDAR_FREEBUSY_SCOPE],
  });

  const { data } = await auth.request<FreeBusyResponse>({
    url: "https://www.googleapis.com/calendar/v3/freeBusy",
    method: "POST",
    data: {
      timeMin,
      timeMax,
      timeZone,
      items: [{ id: fallbackCalendarId }],
    },
  });

  return data.calendars?.[fallbackCalendarId]?.busy ?? [];
}

export async function createGoogleCalendarEvent(params: {
  refreshToken: string;
  calendarId: string;
  booking: {
    referenceCode: string;
    packageName: string;
    packagePrice?: string | null;
    startAt: Date;
    endAt: Date;
    timeZone: string;
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    venueName: string | null;
    venueAddress: string;
    eventType: string;
    notes?: string | null;
  };
}): Promise<{ eventId: string; calendarId: string }> {
  const client = getAuthenticatedOAuthClient(params.refreshToken);
  const { booking, calendarId } = params;

  const descriptionLines = [
    `Booking Reference: ${booking.referenceCode}`,
    `Package: ${booking.packageName}${booking.packagePrice ? ` (${booking.packagePrice})` : ""}`,
    `Event Type: ${booking.eventType}`,
    `Client: ${booking.clientName}`,
    `Phone / WhatsApp: ${booking.clientPhone}`,
    `Email: ${booking.clientEmail}`,
    ...(booking.venueName ? [`Venue: ${booking.venueName}`] : []),
    `Address: ${booking.venueAddress}`,
  ];
  if (booking.notes?.trim()) {
    descriptionLines.push("", `Notes / Song Requests:\n${booking.notes.trim()}`);
  }

  const { data } = await client.request<{ id?: string }>({
    url: `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?sendUpdates=all`,
    method: "POST",
    data: {
      summary: `${booking.packageName} — ${booking.clientName} (${booking.eventType})`,
      location: booking.venueName
        ? `${booking.venueName}, ${booking.venueAddress}`
        : booking.venueAddress,
      description: descriptionLines.join("\n"),
      start: {
        dateTime: booking.startAt.toISOString(),
        timeZone: booking.timeZone,
      },
      end: {
        dateTime: booking.endAt.toISOString(),
        timeZone: booking.timeZone,
      },
      attendees: [
        {
          email: booking.clientEmail,
          displayName: booking.clientName,
        },
      ],
    },
  });

  if (!data.id) {
    throw new Error("Google Calendar did not return an event ID.");
  }
  return { eventId: data.id, calendarId };
}

export async function deleteGoogleCalendarEvent(params: {
  refreshToken: string;
  calendarId: string;
  eventId: string;
}): Promise<void> {
  const client = getAuthenticatedOAuthClient(params.refreshToken);
  try {
    await client.request({
      url: `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(params.calendarId)}/events/${encodeURIComponent(params.eventId)}?sendUpdates=all`,
      method: "DELETE",
    });
  } catch (error) {
    const status =
      typeof error === "object" &&
      error !== null &&
      "status" in error &&
      typeof error.status === "number"
        ? error.status
        : undefined;
    if (status === 404 || status === 410) {
      return;
    }
    throw error;
  }
}
