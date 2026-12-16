import { formatZonedDate, formatZonedTime } from "@/lib/timezone";

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildClientToHostWhatsappUrl(params: {
  hostWhatsappNumber: string;
  referenceCode: string;
  clientName: string;
  packageName: string;
  startAt: Date;
  endAt: Date;
  timeZone: string;
  eventType: string;
  venueName: string | null;
  venueAddress: string;
  manageUrl?: string;
}): string {
  const digits = normalizePhoneDigits(params.hostWhatsappNumber);
  const dateStr = formatZonedDate(params.startAt, params.timeZone);
  const startStr = formatZonedTime(params.startAt, params.timeZone);
  const endStr = formatZonedTime(params.endAt, params.timeZone);

  const lines = [
    `Hello Ola, I just submitted a saxophone gig booking request on your website.`,
    ``,
    `Booking Ref: ${params.referenceCode}`,
    `Name: ${params.clientName}`,
    `Package: ${params.packageName}`,
    `Date: ${dateStr}`,
    `Time: ${startStr} - ${endStr} (${params.timeZone})`,
    `Event Type: ${params.eventType}`,
    `Venue: ${params.venueName ? `${params.venueName}, ` : ""}${params.venueAddress}`,
  ];

  if (params.manageUrl) {
    lines.push(`Manage Link: ${params.manageUrl}`);
  }

  lines.push(``, `Please let me know once you've reviewed it so we can finalize!`);

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildHostToClientWhatsappUrl(params: {
  clientPhone: string;
  clientName: string;
  referenceCode: string;
  packageName: string;
}): string {
  const digits = normalizePhoneDigits(params.clientPhone);
  const message = `Hello ${params.clientName}, this is Ola the Saxophonist regarding your booking request ${params.referenceCode} (${params.packageName}). Let's confirm your event details!`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
