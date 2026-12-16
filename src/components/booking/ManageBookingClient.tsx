"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MessageCircle, RefreshCw, XCircle } from "lucide-react";
import BookingCalendarPicker, {
  AvailableSlot,
} from "@/components/booking/BookingCalendarPicker";

export type ManageBookingView = {
  id: string;
  referenceCode: string;
  status: "PENDING" | "CONFIRMED" | "DECLINED" | "CANCELLED";
  packageId: string;
  packageName: string;
  packagePrice: string | null;
  durationMinutes: number;
  startAt: string;
  endAt: string;
  timeZone: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  venueName: string | null;
  venueAddress: string;
  eventType: string;
  notes: string | null;
  declineReason: string | null;
};

type Props = {
  token: string;
  initialBooking: ManageBookingView;
  cancelCutoffDays: number;
  initialCanModify: boolean;
  initialModifyBlockedReason: string | null;
  initialWhatsappUrl: string;
};

export default function ManageBookingClient({
  token,
  initialBooking,
  cancelCutoffDays,
  initialCanModify,
  initialModifyBlockedReason,
  initialWhatsappUrl,
}: Props) {
  const [booking, setBooking] = useState(initialBooking);
  const [canModify, setCanModify] = useState(initialCanModify);
  const [blockedReason, setBlockedReason] = useState(initialModifyBlockedReason);
  const [whatsappUrl, setWhatsappUrl] = useState(initialWhatsappUrl);

  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const startDateObj = new Date(booking.startAt);
  const endDateObj = new Date(booking.endAt);
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    timeZone: booking.timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(startDateObj);
  const formattedTime = `${new Intl.DateTimeFormat("en-US", {
    timeZone: booking.timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(startDateObj)} – ${new Intl.DateTimeFormat("en-US", {
    timeZone: booking.timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(endDateObj)}`;

  const handleReschedule = async () => {
    if (!selectedSlot) return;
    setBusy(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/bookings/${token}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startAt: selectedSlot.startAt }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Could not reschedule booking.",
        });
        return;
      }

      setBooking((prev) => ({
        ...prev,
        startAt: data.booking.startAt,
        endAt: data.booking.endAt,
        status: data.booking.status,
      }));
      if (data.whatsappUrl) setWhatsappUrl(data.whatsappUrl);
      setRescheduleOpen(false);
      setSelectedSlot(null);
      setFeedback({
        type: "success",
        text: "Your new time has been saved and moved back to Pending Approval. Message Ola on WhatsApp to confirm.",
      });
    } catch {
      setFeedback({ type: "error", text: "Network error while rescheduling." });
    } finally {
      setBusy(false);
    }
  };

  const handleCancel = async () => {
    if (
      !window.confirm(
        "Are you sure you want to cancel this booking request? This cannot be undone.",
      )
    ) {
      return;
    }

    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/bookings/${token}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Could not cancel booking.",
        });
        return;
      }

      setBooking((prev) => ({ ...prev, status: "CANCELLED" }));
      setCanModify(false);
      setBlockedReason("This booking has been cancelled.");
      setRescheduleOpen(false);
      setFeedback({
        type: "success",
        text: "Your booking has been cancelled.",
      });
    } catch {
      setFeedback({ type: "error", text: "Network error while cancelling." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="subpage-shell">
      <div className="subpage-container" style={{ maxWidth: 820 }}>
        <div className="subpage-header">
          <span className="section-kicker">BOOKING REFERENCE · {booking.referenceCode}</span>
          <h1>
            Manage your <em>gig</em>
          </h1>
          <p className="subpage-lead">
            Status:{" "}
            <span className={`status-badge status-${booking.status}`}>
              {booking.status}
            </span>
          </p>
        </div>

        <div className="booking-panel">
          {booking.status === "PENDING" && (
            <div className="alert-warning" style={{ marginBottom: 20 }}>
              <strong>Waiting for WhatsApp verification &amp; host approval.</strong>{" "}
              If you haven&apos;t messaged Ola yet, use the WhatsApp button below
              with your reference code <strong>{booking.referenceCode}</strong>.
            </div>
          )}

          {booking.status === "DECLINED" && booking.declineReason && (
            <div className="alert-error" style={{ marginBottom: 20 }}>
              <strong>Note from Ola:</strong> {booking.declineReason}
            </div>
          )}

          {feedback && (
            <div
              className={
                feedback.type === "success" ? "alert-success" : "alert-error"
              }
              style={{ marginBottom: 20 }}
            >
              {feedback.text}
            </div>
          )}

          <div className="admin-meta-grid">
            <div>
              <small>Package</small>
              <strong>
                {booking.packageName}
                {booking.packagePrice ? ` (${booking.packagePrice})` : ""}
              </strong>
            </div>
            <div>
              <small>Date &amp; Time ({booking.timeZone})</small>
              <strong>
                {formattedDate}
                <br />
                {formattedTime}
              </strong>
            </div>
            <div>
              <small>Event Type</small>
              <strong>{booking.eventType}</strong>
            </div>
            <div>
              <small>Venue</small>
              <strong>
                {booking.venueName && (
                  <>
                    {booking.venueName}
                    <br />
                  </>
                )}
                {booking.venueAddress}
              </strong>
            </div>
            <div>
              <small>Client</small>
              <strong>
                {booking.clientName}
                <br />
                {booking.clientEmail} · {booking.clientPhone}
              </strong>
            </div>
            {booking.notes && (
              <div>
                <small>Notes &amp; Song Requests</small>
                <span>{booking.notes}</span>
              </div>
            )}
          </div>

          <div className="admin-actions" style={{ marginTop: 22 }}>
            {(booking.status === "PENDING" || !canModify) && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-solid"
              >
                <MessageCircle size={15} /> Message Ola on WhatsApp
              </a>
            )}

            {canModify && (
              <>
                <button
                  type="button"
                  className="btn-outline-dark"
                  disabled={busy}
                  onClick={() => setRescheduleOpen((v) => !v)}
                >
                  <RefreshCw size={15} />{" "}
                  {rescheduleOpen ? "Close Reschedule" : "Reschedule Time"}
                </button>
                <button
                  type="button"
                  className="btn-danger-outline"
                  disabled={busy}
                  onClick={handleCancel}
                >
                  <XCircle size={15} /> Cancel Booking
                </button>
              </>
            )}

            <Link href="/book" className="btn-outline-dark">
              <Calendar size={15} /> Book Another Gig
            </Link>
          </div>

          {!canModify && blockedReason && (
            <p className="booking-panel-sub" style={{ marginTop: 14, marginBottom: 0 }}>
              {blockedReason}
            </p>
          )}

          {canModify && (
            <p className="booking-panel-sub" style={{ marginTop: 14, marginBottom: 0 }}>
              Confirmed gigs can be rescheduled or cancelled up to{" "}
              {cancelCutoffDays} days before the event. Rescheduling returns the
              booking to Pending Approval.
            </p>
          )}

          {rescheduleOpen && canModify && (
            <div style={{ marginTop: 24, borderTop: "1px solid #ece3d1", paddingTop: 20 }}>
              <h3 style={{ fontFamily: "var(--serif)", margin: "0 0 8px" }}>
                Choose a new date &amp; start time
              </h3>
              <BookingCalendarPicker
                packageId={booking.packageId}
                timeZone={booking.timeZone}
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
                onSelectDate={setSelectedDate}
                onSelectSlot={setSelectedSlot}
                excludeBookingId={booking.id}
              />
              {selectedSlot && (
                <div style={{ marginTop: 18 }}>
                  <button
                    type="button"
                    className="submit-btn"
                    disabled={busy}
                    onClick={handleReschedule}
                  >
                    {busy
                      ? "Updating Booking..."
                      : `Confirm Reschedule to ${selectedDate} at ${selectedSlot.label}`}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
