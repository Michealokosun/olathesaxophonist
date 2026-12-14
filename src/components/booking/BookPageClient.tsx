"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Info,
  MessageCircle,
  X,
} from "lucide-react";
import BookingCalendarPicker, {
  AvailableSlot,
} from "@/components/booking/BookingCalendarPicker";
import type {
  PublicPackageDTO,
  PublicSettingsDTO,
} from "@/lib/booking-config";

const COUNTRY_CODES = [
  { code: "+234", label: "+234 (NG)" },
  { code: "+44", label: "+44 (UK)" },
  { code: "+1", label: "+1 (US/CA)" },
  { code: "+233", label: "+233 (GH)" },
  { code: "+27", label: "+27 (ZA)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+49", label: "+49 (DE)" },
];

const EVENT_TYPES = [
  "Wedding Ceremony / Reception",
  "Birthday / Private Serenade",
  "Corporate / VIP Event",
  "Proposal / Anniversary",
  "Social Party / Celebration",
  "Restaurant / Lounge",
  "Other",
];

const STEPS = [
  { id: 1, label: "Package" },
  { id: 2, label: "Date & Time" },
  { id: 3, label: "Details" },
  { id: 4, label: "Review" },
] as const;

type WizardStep = 1 | 2 | 3 | 4;

type Props = {
  packages: PublicPackageDTO[];
  settings: PublicSettingsDTO;
  databaseReady: boolean;
  initialPackageSlug?: string;
  initialDate?: string;
};

type SubmissionResult = {
  referenceCode: string;
  manageToken: string;
  manageUrl: string;
  whatsappUrl: string;
  booking: {
    packageName: string;
    startAt: string;
    endAt: string;
    venueName: string;
    venueAddress: string;
  };
};

function findInitialPackage(
  packages: PublicPackageDTO[],
  initialPackageSlug?: string,
): PublicPackageDTO | undefined {
  if (!initialPackageSlug) return undefined;
  const normalized = initialPackageSlug.toLowerCase();
  return packages.find(
    (p) =>
      p.slug === normalized ||
      p.id === initialPackageSlug ||
      p.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") === normalized,
  );
}

export default function BookPageClient({
  packages,
  settings,
  databaseReady,
  initialPackageSlug,
  initialDate,
}: Props) {
  const preselectedPkg = findInitialPackage(packages, initialPackageSlug);

  const [step, setStep] = useState<WizardStep>(preselectedPkg ? 2 : 1);
  const [maxVisitedStep, setMaxVisitedStep] = useState<WizardStep>(
    preselectedPkg ? 2 : 1,
  );
  const [policyOpen, setPolicyOpen] = useState(false);

  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    preselectedPkg?.id ?? packages[0]?.id ?? "",
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(
    initialDate && /^\d{4}-\d{2}-\d{2}$/.test(initialDate) ? initialDate : null,
  );
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+234");
  const [phoneLocal, setPhoneLocal] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [venueName, setVenueName] = useState("");
  const [venueAddress, setVenueAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [stepError, setStepError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);
  const [redirectCountdown, setRedirectCountdown] = useState(2);

  const selectedPackage = packages.find((p) => p.id === selectedPkgId);

  useEffect(() => {
    if (!submitted) return;
    if (redirectCountdown <= 0) {
      window.location.assign(submitted.whatsappUrl);
      return;
    }
    const timer = window.setTimeout(() => {
      setRedirectCountdown((c) => c - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [submitted, redirectCountdown]);

  const goToStep = (next: WizardStep) => {
    setStepError(null);
    setStep(next);
    setMaxVisitedStep((prev) => (next > prev ? next : prev));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDetailsNext = () => {
    setStepError(null);
    if (clientName.trim().length < 2) {
      setStepError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      setStepError("Please enter a valid email address.");
      return;
    }
    const cleanedLocal = phoneLocal.replace(/\D/g, "").replace(/^0+/, "");
    if (cleanedLocal.length < 6) {
      setStepError("Please enter a valid WhatsApp phone number.");
      return;
    }
    if (venueName.trim().length < 2) {
      setStepError("Please enter the venue name.");
      return;
    }
    if (venueAddress.trim().length < 5) {
      setStepError("Please enter the venue street address.");
      return;
    }
    goToStep(4);
  };

  const handleSubmit = async () => {
    setStepError(null);
    if (!selectedPackage || !selectedSlot) {
      setStepError("Please select a package and time slot.");
      return;
    }

    const cleanedLocal = phoneLocal.replace(/\D/g, "").replace(/^0+/, "");
    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: selectedPackage.id,
          startAt: selectedSlot.startAt,
          clientName: clientName.trim(),
          clientEmail: clientEmail.trim(),
          clientPhone: `${countryCode}${cleanedLocal}`,
          venueName: venueName.trim(),
          venueAddress: venueAddress.trim(),
          eventType,
          notes: notes.trim(),
          website,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStepError(data.error || "Could not submit booking request.");
        setSubmitting(false);
        return;
      }

      setSubmitted(data as SubmissionResult);
      setRedirectCountdown(2);
    } catch {
      setStepError("Network error while submitting your request.");
    } finally {
      setSubmitting(false);
    }
  };

  const formattedDateDisplay = selectedDate
    ? new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(`${selectedDate}T12:00:00Z`))
    : null;

  if (submitted) {
    return (
      <div className="subpage-shell">
        <div className="wizard-shell" style={{ maxWidth: 620 }}>
          <div className="wizard-card">
            <span className="section-kicker">
              REQUEST SAVED · {submitted.referenceCode}
            </span>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(30px, 4vw, 42px)",
                fontWeight: 500,
                margin: "10px 0 10px",
              }}
            >
              Opening <em>WhatsApp</em>…
            </h1>
            <p className="booking-panel-sub" style={{ marginBottom: 18 }}>
              Redirecting in <strong>{Math.max(0, redirectCountdown)}s</strong>{" "}
              so you can message Ola directly to confirm your event.
            </p>

            <div className="wizard-review-list" style={{ marginBottom: 22 }}>
              <div className="wizard-review-row">
                <div>
                  <small>Package</small>
                  <strong>{submitted.booking.packageName}</strong>
                </div>
                <span className="status-badge status-PENDING">
                  Pending Approval
                </span>
              </div>
              <div className="wizard-review-row">
                <div>
                  <small>Venue</small>
                  <span>
                    {submitted.booking.venueName},{" "}
                    {submitted.booking.venueAddress}
                  </span>
                </div>
              </div>
            </div>

            <div className="admin-actions">
              <a
                href={submitted.whatsappUrl}
                className="btn-gold-solid"
                rel="noreferrer"
              >
                <MessageCircle size={16} /> Continue to WhatsApp
              </a>
              <Link
                href={`/booking/${submitted.manageToken}`}
                className="btn-outline-dark"
              >
                <CheckCircle2 size={16} /> Manage Request
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="subpage-shell">
      <div className="wizard-shell">
        <div className="wizard-top-row">
          <div>
            <span className="section-kicker">BOOK A PERFORMANCE</span>
            <h1>
              Reserve your <em>date</em>
            </h1>
          </div>
          <button
            type="button"
            className="wizard-policy-trigger"
            onClick={() => setPolicyOpen(true)}
          >
            <Info size={14} /> Booking &amp; travel policy
          </button>
        </div>

        {!databaseReady && (
          <div className="alert-warning" style={{ marginBottom: 16 }}>
            Database (<code>DATABASE_URL</code>) is not connected yet. You can
            preview packages and slots; submissions activate once PostgreSQL is
            configured.
          </div>
        )}

        {/* 4-Step Progress Stepper */}
        <nav aria-label="Booking progress" className="wizard-stepper">
          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isDone = step > item.id;
            const canJump =
              item.id <= maxVisitedStep &&
              !(item.id >= 3 && !selectedSlot) &&
              !(item.id === 4 && !clientName.trim());

            return (
              <button
                key={item.id}
                type="button"
                disabled={!canJump}
                onClick={() => canJump && goToStep(item.id as WizardStep)}
                className={`wizard-step-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""} ${canJump ? "clickable" : ""}`}
              >
                <span className="wizard-step-num">
                  {isDone ? <Check size={13} /> : item.id}
                </span>
                <span className="wizard-step-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Compact Selection Summary on Steps 2 & 3 */}
        {(step === 2 || step === 3) && selectedPackage && (
          <div className="wizard-summary-pill">
            <div className="wizard-summary-items">
              <strong>{selectedPackage.name}</strong>
              <span className="wizard-summary-sep">·</span>
              <span>
                {selectedPackage.durationMinutes} min
                {selectedPackage.priceLabel
                  ? ` (${selectedPackage.priceLabel})`
                  : ""}
              </span>
              {selectedSlot && formattedDateDisplay && (
                <>
                  <span className="wizard-summary-sep">·</span>
                  <strong>
                    {formattedDateDisplay}, {selectedSlot.label}
                  </strong>
                </>
              )}
            </div>
            <button
              type="button"
              className="wizard-edit-btn"
              onClick={() => goToStep(1)}
            >
              Change
            </button>
          </div>
        )}

        {/* Active Step Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="wizard-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {step === 1 && (
              <div>
                <div className="wizard-card-head">
                  <h2>Choose a package</h2>
                  <p>Select the experience that best fits your occasion.</p>
                </div>

                <div className="wizard-pkg-grid">
                  {packages.map((pkg) => {
                    const isSelected = pkg.id === selectedPkgId;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        className={`wizard-pkg-card ${isSelected ? "selected" : ""}`}
                        onClick={() => {
                          if (pkg.id !== selectedPkgId) {
                            setSelectedPkgId(pkg.id);
                            setSelectedSlot(null);
                          }
                        }}
                      >
                        <div className="wizard-pkg-main">
                          <strong>
                            {pkg.code}. {pkg.name}
                          </strong>
                          <span>{pkg.description}</span>
                        </div>
                        <div className="wizard-pkg-right">
                          {pkg.priceLabel && (
                            <span className="wizard-pkg-price">
                              {pkg.priceLabel}
                            </span>
                          )}
                          <span className="wizard-pkg-duration">
                            {pkg.durationMinutes} min
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="wizard-footer">
                  <button
                    type="button"
                    className="wizard-next-btn"
                    disabled={!selectedPackage}
                    onClick={() => goToStep(2)}
                  >
                    Continue to Date &amp; Time <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && selectedPackage && (
              <div>
                <div className="wizard-card-head">
                  <h2>Pick a date &amp; time</h2>
                  <p>
                    Only available dates and slots with travel buffer are shown.
                  </p>
                </div>

                <BookingCalendarPicker
                  packageId={selectedPackage.id}
                  timeZone={settings.timeZone}
                  selectedDate={selectedDate}
                  selectedSlot={selectedSlot}
                  onSelectDate={setSelectedDate}
                  onSelectSlot={setSelectedSlot}
                  splitLayout
                />

                <div className="wizard-footer">
                  <button
                    type="button"
                    className="wizard-back-btn"
                    onClick={() => goToStep(1)}
                  >
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button
                    type="button"
                    className="wizard-next-btn"
                    disabled={!selectedSlot}
                    onClick={() => goToStep(3)}
                  >
                    Continue to Details <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="wizard-card-head">
                  <h2>Your contact &amp; venue</h2>
                  <p>Tell Ola who you are and where the event takes place.</p>
                </div>

                <div className="form-grid">
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hp-field"
                  />

                  <div className="wizard-section-label">Contact Info</div>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label htmlFor="clientName">Full Name *</label>
                      <input
                        id="clientName"
                        className="field-input"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Chinedu Okafor"
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="clientEmail">Email *</label>
                      <input
                        id="clientEmail"
                        type="email"
                        className="field-input"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="phoneLocal">WhatsApp Number *</label>
                    <div className="phone-input-row">
                      <select
                        aria-label="Country code"
                        className="field-select"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="phoneLocal"
                        type="tel"
                        className="field-input"
                        value={phoneLocal}
                        onChange={(e) => setPhoneLocal(e.target.value)}
                        placeholder="801 234 5678"
                      />
                    </div>
                  </div>

                  <div className="wizard-form-section">
                    <div className="wizard-section-label">Event &amp; Venue</div>
                    <div className="form-grid">
                      <div className="form-row-2">
                        <div className="field-group">
                          <label htmlFor="eventType">Event Type *</label>
                          <select
                            id="eventType"
                            className="field-select"
                            value={eventType}
                            onChange={(e) => setEventType(e.target.value)}
                          >
                            {EVENT_TYPES.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="field-group">
                          <label htmlFor="venueName">Venue Name *</label>
                          <input
                            id="venueName"
                            className="field-input"
                            value={venueName}
                            onChange={(e) => setVenueName(e.target.value)}
                            placeholder="Hotel, hall, or residence"
                          />
                        </div>
                      </div>

                      <div className="field-group">
                        <label htmlFor="venueAddress">
                          Venue Street Address *
                        </label>
                        <input
                          id="venueAddress"
                          className="field-input"
                          value={venueAddress}
                          onChange={(e) => setVenueAddress(e.target.value)}
                          placeholder="Street, area, and city"
                        />
                      </div>

                      <div className="field-group">
                        <label htmlFor="notes">
                          Song Requests / Notes (Optional)
                        </label>
                        <textarea
                          id="notes"
                          rows={2}
                          className="field-textarea"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Special songs, timing cues, or sound setup..."
                        />
                      </div>
                    </div>
                  </div>

                  {stepError && <div className="alert-error">{stepError}</div>}
                </div>

                <div className="wizard-footer">
                  <button
                    type="button"
                    className="wizard-back-btn"
                    onClick={() => goToStep(2)}
                  >
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button
                    type="button"
                    className="wizard-next-btn"
                    onClick={handleDetailsNext}
                  >
                    Review Request <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && selectedPackage && selectedSlot && (
              <div>
                <div className="wizard-card-head">
                  <h2>Review &amp; send</h2>
                  <p>
                    After submitting, WhatsApp will open so you can verify your
                    request directly with Ola.
                  </p>
                </div>

                <div className="wizard-review-list">
                  <div className="wizard-review-row">
                    <div>
                      <small>Package</small>
                      <strong>{selectedPackage.name}</strong>
                      <span>
                        {selectedPackage.durationMinutes} min
                        {selectedPackage.priceLabel
                          ? ` · Starting at ${selectedPackage.priceLabel}`
                          : ""}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="wizard-edit-btn"
                      onClick={() => goToStep(1)}
                    >
                      Edit
                    </button>
                  </div>

                  <div className="wizard-review-row">
                    <div>
                      <small>Date &amp; Time</small>
                      <strong>
                        {formattedDateDisplay} at {selectedSlot.label}
                      </strong>
                      <span>{settings.timeZone}</span>
                    </div>
                    <button
                      type="button"
                      className="wizard-edit-btn"
                      onClick={() => goToStep(2)}
                    >
                      Edit
                    </button>
                  </div>

                  <div className="wizard-review-row">
                    <div>
                      <small>Contact &amp; Venue</small>
                      <strong>
                        {clientName} · {countryCode}
                        {phoneLocal.replace(/\D/g, "").replace(/^0+/, "")}
                      </strong>
                      <span>
                        {eventType} at {venueName}, {venueAddress}
                      </span>
                      {notes.trim() && (
                        <>
                          <br />
                          <span>Notes: {notes.trim()}</span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      className="wizard-edit-btn"
                      onClick={() => goToStep(3)}
                    >
                      Edit
                    </button>
                  </div>
                </div>

                {stepError && (
                  <div className="alert-error" style={{ marginTop: 16 }}>
                    {stepError}
                  </div>
                )}

                <div className="wizard-footer">
                  <button
                    type="button"
                    className="wizard-back-btn"
                    onClick={() => goToStep(3)}
                  >
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button
                    type="button"
                    className="btn-gold-solid"
                    style={{ marginLeft: "auto" }}
                    disabled={submitting || !databaseReady}
                    onClick={handleSubmit}
                  >
                    <MessageCircle size={15} />
                    {submitting
                      ? "Saving Request..."
                      : "Submit & Open WhatsApp"}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Policy & Travel Info Modal */}
      <AnimatePresence>
        {policyOpen && (
          <motion.div
            className="policy-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPolicyOpen(false)}
          >
            <motion.section
              className="policy-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="wizard-policy-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="policy-modal-close"
                aria-label="Close policy"
                onClick={() => setPolicyOpen(false)}
              >
                <X size={18} />
              </button>
              <span className="section-kicker">GOOD TO KNOW</span>
              <h2 id="wizard-policy-title">
                Booking <em>policy</em>
              </h2>
              <p>{settings.serviceAreaNote}</p>
              <ul>
                <li>No online payment now — requests go to WhatsApp first.</li>
                <li>A 70% deposit is arranged offline only after approval.</li>
                <li>
                  Minimum {settings.minNoticeHours} hours notice and{" "}
                  {settings.bufferBeforeMinutes}-minute travel/setup buffer.
                </li>
                <li>
                  Self-service reschedule or cancel up to{" "}
                  {settings.cancelCutoffDays} days before the gig.
                </li>
              </ul>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
