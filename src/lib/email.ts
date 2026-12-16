import { BrevoClient } from "@getbrevo/brevo";
import { formatZonedDate, formatZonedTime } from "@/lib/timezone";

function getBrevoClient(): BrevoClient | null {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return null;
  return new BrevoClient({ apiKey });
}

function getBrevoSender(): { email: string; name: string } | null {
  const raw =
    process.env.BREVO_FROM_EMAIL?.trim() ||
    process.env.BREVO_SENDER_EMAIL?.trim();
  const explicitName = process.env.BREVO_FROM_NAME?.trim();

  if (raw) {
    const match = raw.match(/^(.*?)\s*<([^>]+)>$/);
    if (match) {
      const parsedName = match[1].replace(/^["']|["']$/g, "").trim();
      const parsedEmail = match[2].trim();
      return {
        email: parsedEmail,
        name: explicitName || parsedName || "Ola the Saxophonist",
      };
    }
    return {
      email: raw,
      name: explicitName || "Ola the Saxophonist",
    };
  }

  const fallbackEmail =
    process.env.HOST_NOTIFICATION_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim();
  if (!fallbackEmail) return null;

  return {
    email: fallbackEmail,
    name: explicitName || "Ola the Saxophonist",
  };
}

function getHostEmail(): string | null {
  return (
    process.env.HOST_NOTIFICATION_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    null
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEmailShell(params: {
  eyebrow: string;
  title: string;
  intro: string;
  details: Array<{ label: string; value: string }>;
  ctaLabel?: string;
  ctaUrl?: string;
  secondaryNote?: string;
}): string {
  const rows = params.details
    .map(
      ({ label, value }) => `
        <tr>
          <td style="padding:8px 0;color:#8f877d;font-size:12px;width:130px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 0;color:#1c1c1c;font-size:13px;font-weight:500;">${escapeHtml(value)}</td>
        </tr>
      `,
    )
    .join("");

  const ctaBlock =
    params.ctaLabel && params.ctaUrl
      ? `<p style="margin:26px 0 0;">
           <a href="${escapeHtml(params.ctaUrl)}" style="display:inline-block;background:#1c1c1c;color:#fff8e6;text-decoration:none;padding:13px 22px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">
             ${escapeHtml(params.ctaLabel)}
           </a>
         </p>`
      : "";

  const secondaryBlock = params.secondaryNote
    ? `<p style="margin:18px 0 0;color:#5f5851;font-size:13px;line-height:1.6;">${escapeHtml(params.secondaryNote)}</p>`
    : "";

  return `
    <div style="background:#fff8e6;padding:32px 16px;font-family:'DM Sans',Arial,sans-serif;color:#1c1c1c;">
      <div style="max-width:580px;margin:0 auto;background:#ffffff;border:1px solid #e6dcc8;padding:32px;">
        <p style="margin:0 0 8px;font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#94784f;font-weight:700;">
          ${escapeHtml(params.eyebrow)}
        </p>
        <h1 style="margin:0 0 14px;font-family:Georgia,serif;font-size:28px;line-height:1.2;color:#1c1c1c;font-weight:500;">
          ${escapeHtml(params.title)}
        </h1>
        <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#4a443d;">
          ${escapeHtml(params.intro)}
        </p>
        <table style="width:100%;border-collapse:collapse;border-top:1px solid #ece3d1;border-bottom:1px solid #ece3d1;padding:10px 0;">
          ${rows}
        </table>
        ${secondaryBlock}
        ${ctaBlock}
      </div>
      <p style="max-width:580px;margin:16px auto 0;font-size:11px;color:#8f877d;text-align:center;">
        Michael Ola — Ola the Saxophonist · Benin City, Nigeria
      </p>
    </div>
  `;
}

async function safeSendEmail(payload: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<void> {
  const brevo = getBrevoClient();
  if (!brevo) {
    console.warn("BREVO_API_KEY is not set; skipping email:", payload.subject);
    return;
  }
  const sender = getBrevoSender();
  if (!sender) {
    console.warn(
      "BREVO_FROM_EMAIL is not set; skipping email:",
      payload.subject,
    );
    return;
  }
  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender,
      to: [{ email: payload.to }],
      subject: payload.subject,
      htmlContent: payload.html,
      ...(payload.replyTo ? { replyTo: { email: payload.replyTo } } : {}),
    });
  } catch (error) {
    console.error("Brevo email delivery failed:", error);
  }
}

export type BookingEmailContext = {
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
  manageUrl: string;
  adminUrl: string;
  whatsappUrl?: string;
  declineReason?: string | null;
};

function buildBookingDetailsList(ctx: BookingEmailContext) {
  const dateStr = formatZonedDate(ctx.startAt, ctx.timeZone);
  const timeStr = `${formatZonedTime(ctx.startAt, ctx.timeZone)} – ${formatZonedTime(ctx.endAt, ctx.timeZone)} (${ctx.timeZone})`;
  return [
    { label: "Booking Ref", value: ctx.referenceCode },
    {
      label: "Package",
      value: ctx.packagePrice
        ? `${ctx.packageName} (${ctx.packagePrice})`
        : ctx.packageName,
    },
    { label: "Date", value: dateStr },
    { label: "Time", value: timeStr },
    { label: "Event Type", value: ctx.eventType },
    {
      label: "Venue",
      value: ctx.venueName
        ? `${ctx.venueName}, ${ctx.venueAddress}`
        : ctx.venueAddress,
    },
  ];
}

export async function sendBookingRequestEmails(ctx: BookingEmailContext) {
  const hostEmail = getHostEmail();
  const details = buildBookingDetailsList(ctx);

  await safeSendEmail({
    to: ctx.clientEmail,
    subject: `Gig Request Received (${ctx.referenceCode}) — Ola the Saxophonist`,
    html: renderEmailShell({
      eyebrow: "BOOKING REQUEST RECEIVED",
      title: "One more step: confirm on WhatsApp",
      intro: `Hi ${ctx.clientName}, your saxophone booking request has been logged as Pending Approval. Please send your quick WhatsApp DM if you haven't already so Ola can verify your event details and confirm availability.`,
      details,
      secondaryNote:
        "You can check your request status, reschedule, or cancel anytime using your personal manage link below.",
      ctaLabel: ctx.whatsappUrl
        ? "Open WhatsApp DM"
        : "View Your Booking Request",
      ctaUrl: ctx.whatsappUrl || ctx.manageUrl,
    }),
  });

  if (hostEmail) {
    await safeSendEmail({
      to: hostEmail,
      replyTo: ctx.clientEmail,
      subject: `New Gig Request: ${ctx.clientName} (${ctx.referenceCode})`,
      html: renderEmailShell({
        eyebrow: "NEW PENDING BOOKING",
        title: `${ctx.clientName} requested ${ctx.packageName}`,
        intro:
          "A visitor submitted a gig request and is being redirected to your WhatsApp DM. Once you verify with them on WhatsApp, approve or decline this request in your admin dashboard.",
        details: [
          ...details,
          { label: "Client Name", value: ctx.clientName },
          { label: "Phone / WhatsApp", value: ctx.clientPhone },
          { label: "Email", value: ctx.clientEmail },
          ...(ctx.notes?.trim()
            ? [{ label: "Notes", value: ctx.notes.trim() }]
            : []),
        ],
        ctaLabel: "Review in Admin Dashboard",
        ctaUrl: ctx.adminUrl,
      }),
    });
  }
}

export async function sendBookingApprovedEmail(ctx: BookingEmailContext) {
  await safeSendEmail({
    to: ctx.clientEmail,
    subject: `Booking Confirmed (${ctx.referenceCode}) — Ola the Saxophonist`,
    html: renderEmailShell({
      eyebrow: "GIG CONFIRMED",
      title: "Your saxophone performance is booked!",
      intro: `Great news ${ctx.clientName} — Ola has approved your booking request. A calendar invitation has been sent to your email, and reminders will arrive 48 hours and 24 hours before the event.`,
      details: buildBookingDetailsList(ctx),
      secondaryNote:
        "Need to make changes? You can reschedule or cancel up to 7 days before your event from your booking link.",
      ctaLabel: "Manage Booking",
      ctaUrl: ctx.manageUrl,
    }),
  });
}

export async function sendBookingDeclinedEmail(ctx: BookingEmailContext) {
  await safeSendEmail({
    to: ctx.clientEmail,
    subject: `Booking Update (${ctx.referenceCode}) — Ola the Saxophonist`,
    html: renderEmailShell({
      eyebrow: "BOOKING UPDATE",
      title: "Unable to confirm this time slot",
      intro: `Hi ${ctx.clientName}, thank you for reaching out about your ${ctx.eventType}. Unfortunately, Ola cannot confirm this booking request.`,
      details: buildBookingDetailsList(ctx),
      secondaryNote: ctx.declineReason?.trim()
        ? `Note from Ola: "${ctx.declineReason.trim()}"`
        : "Feel free to choose another date on the booking page or message Ola directly on WhatsApp.",
      ctaLabel: "View Request Details",
      ctaUrl: ctx.manageUrl,
    }),
  });
}

export async function sendBookingCancelledEmails(
  ctx: BookingEmailContext & { cancelledBy: "client" | "host" },
) {
  const hostEmail = getHostEmail();
  const details = buildBookingDetailsList(ctx);

  await safeSendEmail({
    to: ctx.clientEmail,
    subject: `Booking Cancelled (${ctx.referenceCode}) — Ola the Saxophonist`,
    html: renderEmailShell({
      eyebrow: "BOOKING CANCELLED",
      title: "Your booking has been cancelled",
      intro:
        ctx.cancelledBy === "client"
          ? `Hi ${ctx.clientName}, your cancellation for ${ctx.referenceCode} has been processed.`
          : `Hi ${ctx.clientName}, your booking ${ctx.referenceCode} has been cancelled by the host.`,
      details,
      ctaLabel: "Book Another Date",
      ctaUrl: ctx.manageUrl,
    }),
  });

  if (hostEmail && ctx.cancelledBy === "client") {
    await safeSendEmail({
      to: hostEmail,
      subject: `Client Cancelled Booking (${ctx.referenceCode})`,
      html: renderEmailShell({
        eyebrow: "CLIENT CANCELLATION",
        title: `${ctx.clientName} cancelled ${ctx.referenceCode}`,
        intro:
          "The client cancelled this booking from their self-service link. Any linked calendar event has been removed.",
        details,
        ctaLabel: "Open Admin Dashboard",
        ctaUrl: ctx.adminUrl,
      }),
    });
  }
}

export async function sendBookingRescheduledEmails(ctx: BookingEmailContext) {
  const hostEmail = getHostEmail();
  const details = buildBookingDetailsList(ctx);

  await safeSendEmail({
    to: ctx.clientEmail,
    subject: `Reschedule Requested (${ctx.referenceCode}) — Ola the Saxophonist`,
    html: renderEmailShell({
      eyebrow: "RESCHEDULE REQUESTED",
      title: "Your new time is pending approval",
      intro: `Hi ${ctx.clientName}, we've updated your booking to the new time below. Because logistics and travel must be re-verified, your request is back to Pending Approval until Ola confirms.`,
      details,
      ctaLabel: "View Booking Status",
      ctaUrl: ctx.manageUrl,
    }),
  });

  if (hostEmail) {
    await safeSendEmail({
      to: hostEmail,
      replyTo: ctx.clientEmail,
      subject: `Reschedule Request: ${ctx.clientName} (${ctx.referenceCode})`,
      html: renderEmailShell({
        eyebrow: "RESCHEDULE PENDING APPROVAL",
        title: `${ctx.clientName} rescheduled ${ctx.referenceCode}`,
        intro:
          "The client selected a new time slot via their manage link. Any previous Google Calendar event was removed; please review and approve the new time.",
        details: [
          ...details,
          { label: "Phone / WhatsApp", value: ctx.clientPhone },
        ],
        ctaLabel: "Review in Admin Dashboard",
        ctaUrl: ctx.adminUrl,
      }),
    });
  }
}

export async function sendBookingReminderEmail(
  ctx: BookingEmailContext & { hoursBefore: 48 | 24 },
) {
  const hostEmail = getHostEmail();
  const details = buildBookingDetailsList(ctx);

  await safeSendEmail({
    to: ctx.clientEmail,
    subject: `Reminder: Your Saxophone Gig is in ${ctx.hoursBefore} Hours (${ctx.referenceCode})`,
    html: renderEmailShell({
      eyebrow: `${ctx.hoursBefore}-HOUR REMINDER`,
      title: `Your event is coming up soon`,
      intro: `Hi ${ctx.clientName}, this is a friendly reminder for your upcoming confirmed performance with Ola the Saxophonist.`,
      details,
      ctaLabel: "View Booking Details",
      ctaUrl: ctx.manageUrl,
    }),
  });

  if (hostEmail) {
    await safeSendEmail({
      to: hostEmail,
      subject: `Gig Reminder (${ctx.hoursBefore}h): ${ctx.packageName} — ${ctx.clientName}`,
      html: renderEmailShell({
        eyebrow: `${ctx.hoursBefore}-HOUR GIG REMINDER`,
        title: `Upcoming performance: ${ctx.clientName}`,
        intro: `Reminder for your confirmed saxophone gig at ${ctx.venueName || ctx.venueAddress}.`,
        details: [
          ...details,
          { label: "Phone / WhatsApp", value: ctx.clientPhone },
          ...(ctx.notes?.trim()
            ? [{ label: "Notes", value: ctx.notes.trim() }]
            : []),
        ],
        ctaLabel: "Open Admin Dashboard",
        ctaUrl: ctx.adminUrl,
      }),
    });
  }
}
