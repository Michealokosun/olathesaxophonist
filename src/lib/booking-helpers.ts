import crypto from "crypto";
import type { Booking } from "../../prisma/generated";
import type { BookingEmailContext } from "@/lib/email";
import { getAppBaseUrl } from "@/lib/google-calendar";
import { buildClientToHostWhatsappUrl } from "@/lib/whatsapp";

export function generateReferenceCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(6);
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `OLA-${suffix}`;
}

export function generateManageToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

export function canClientModifyBooking(
  booking: Pick<Booking, "status" | "startAt">,
  cancelCutoffDays: number,
): { allowed: boolean; reason?: string } {
  if (booking.status === "DECLINED" || booking.status === "CANCELLED") {
    return {
      allowed: false,
      reason: `This booking is already ${booking.status.toLowerCase()}.`,
    };
  }
  if (booking.status === "PENDING") {
    if (booking.startAt.getTime() <= Date.now()) {
      return {
        allowed: false,
        reason: "This requested event date has already passed.",
      };
    }
    return { allowed: true };
  }
  const cutoffMs = cancelCutoffDays * 86_400_000;
  if (booking.startAt.getTime() - Date.now() < cutoffMs) {
    return {
      allowed: false,
      reason: `Self-service changes close ${cancelCutoffDays} days before the gig. Please contact Ola directly on WhatsApp.`,
    };
  }
  return { allowed: true };
}

export function buildBookingLinksAndEmailContext(params: {
  booking: Booking;
  hostWhatsappNumber: string;
  requestOrigin?: string;
}): {
  manageUrl: string;
  adminUrl: string;
  whatsappUrl: string;
  emailContext: BookingEmailContext;
} {
  const baseUrl = getAppBaseUrl(params.requestOrigin);
  const manageUrl = `${baseUrl}/booking/${params.booking.manageToken}`;
  const adminUrl = `${baseUrl}/admin`;
  const whatsappUrl = buildClientToHostWhatsappUrl({
    hostWhatsappNumber: params.hostWhatsappNumber,
    referenceCode: params.booking.referenceCode,
    clientName: params.booking.clientName,
    packageName: params.booking.packageName,
    startAt: params.booking.startAt,
    endAt: params.booking.endAt,
    timeZone: params.booking.timeZone,
    eventType: params.booking.eventType,
    venueName: params.booking.venueName,
    venueAddress: params.booking.venueAddress,
    manageUrl,
  });

  return {
    manageUrl,
    adminUrl,
    whatsappUrl,
    emailContext: {
      referenceCode: params.booking.referenceCode,
      packageName: params.booking.packageName,
      packagePrice: params.booking.packagePrice,
      startAt: params.booking.startAt,
      endAt: params.booking.endAt,
      timeZone: params.booking.timeZone,
      clientName: params.booking.clientName,
      clientEmail: params.booking.clientEmail,
      clientPhone: params.booking.clientPhone,
      venueName: params.booking.venueName,
      venueAddress: params.booking.venueAddress,
      eventType: params.booking.eventType,
      notes: params.booking.notes,
      declineReason: params.booking.declineReason,
      manageUrl,
      adminUrl,
      whatsappUrl,
    },
  };
}
