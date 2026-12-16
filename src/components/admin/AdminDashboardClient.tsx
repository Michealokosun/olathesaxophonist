"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  LogOut,
  MessageCircle,
  Plus,
  Trash2,
  X,
} from "lucide-react";

type BookingItem = {
  id: string;
  referenceCode: string;
  manageToken: string;
  status: "PENDING" | "CONFIRMED" | "DECLINED" | "CANCELLED";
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
  googleEventId: string | null;
  overlaps: Array<{
    id: string;
    referenceCode: string;
    status: string;
    clientName: string;
  }>;
  whatsappUrl: string;
};

type PackageItem = {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string;
  priceLabel: string | null;
  durationMinutes: number;
  active: boolean;
};

type WeeklyDay = {
  dayOfWeek: number;
  enabled: boolean;
  startTime: string;
  endTime: string;
};

type OverrideItem = {
  id: string;
  date: string;
  isBlocked: boolean;
  startTime: string | null;
  endTime: string | null;
  note: string | null;
};

type CalendarItem = {
  id: string;
  summary: string;
  primary?: boolean;
};

type SettingsData = {
  timeZone: string;
  whatsappNumber: string;
  serviceAreaNote: string;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  minNoticeHours: number;
  maxAdvanceDays: number;
  cancelCutoffDays: number;
  slotIntervalMinutes: number;
  readCalendarIds: string[];
  writeCalendarId: string | null;
  googleAccountEmail: string | null;
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function AdminDashboardClient({
  adminEmail,
}: {
  adminEmail: string;
}) {
  const [tab, setTab] = useState<
    "bookings" | "packages" | "availability" | "settings"
  >("bookings");
  const [loading, setLoading] = useState(true);
  const [databaseReady, setDatabaseReady] = useState(true);
  const [googleConnected, setGoogleConnected] = useState(false);

  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [declineTargetId, setDeclineTargetId] = useState<string | null>(null);
  const [declineReason, setDeclineReason] = useState("");

  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [newPkgName, setNewPkgName] = useState("");
  const [newPkgPrice, setNewPkgPrice] = useState("");
  const [newPkgDuration, setNewPkgDuration] = useState(60);
  const [newPkgDesc, setNewPkgDesc] = useState("");

  const [weekly, setWeekly] = useState<WeeklyDay[]>([]);
  const [overrides, setOverrides] = useState<OverrideItem[]>([]);
  const [overrideDate, setOverrideDate] = useState("");
  const [overrideBlocked, setOverrideBlocked] = useState(true);
  const [overrideStart, setOverrideStart] = useState("10:00");
  const [overrideEnd, setOverrideEnd] = useState("22:00");
  const [overrideNote, setOverrideNote] = useState("");

  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [calendars, setCalendars] = useState<CalendarItem[]>([]);
  const [banner, setBanner] = useState<{
    type: "success" | "error" | "warning";
    text: string;
  } | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [ovRes, bkRes] = await Promise.all([
        fetch("/api/admin/overview", { cache: "no-store" }),
        fetch("/api/admin/bookings", { cache: "no-store" }),
      ]);
      if (ovRes.ok) {
        const ov = await ovRes.json();
        setDatabaseReady(ov.databaseReady);
        setGoogleConnected(Boolean(ov.googleConnected));
        setSettings(ov.settings);
        setWeekly(ov.weekly ?? []);
        setOverrides(ov.overrides ?? []);
        setPackages(ov.packages ?? []);
        setCalendars(ov.calendars ?? []);
      }
      if (bkRes.ok) {
        const bk = await bkRes.json();
        setBookings(bk.bookings ?? []);
      }
    } catch {
      setBanner({ type: "error", text: "Failed to load admin dashboard data." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleBookingAction = async (
    id: string,
    action: "approve" | "decline" | "cancel",
    reason?: string,
  ) => {
    setBanner(null);
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, declineReason: reason }),
    });
    const data = await res.json();
    if (!res.ok) {
      setBanner({ type: "error", text: data.error || "Action failed." });
      return;
    }

    setDeclineTargetId(null);
    setDeclineReason("");
    setBanner({
      type: data.warning ? "warning" : "success",
      text:
        data.warning ||
        `Booking updated (${action}). Client email notification sent.`,
    });
    await loadAll();
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setBanner(null);

    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timeZone: settings.timeZone,
        whatsappNumber: settings.whatsappNumber,
        serviceAreaNote: settings.serviceAreaNote,
        bufferBeforeMinutes: Number(settings.bufferBeforeMinutes),
        bufferAfterMinutes: Number(settings.bufferAfterMinutes),
        minNoticeHours: Number(settings.minNoticeHours),
        maxAdvanceDays: Number(settings.maxAdvanceDays),
        cancelCutoffDays: Number(settings.cancelCutoffDays),
        slotIntervalMinutes: Number(settings.slotIntervalMinutes),
        readCalendarIds: settings.readCalendarIds,
        writeCalendarId: settings.writeCalendarId,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setBanner({ type: "error", text: data.error || "Could not save settings." });
      return;
    }
    setBanner({ type: "success", text: "Booking & calendar settings saved." });
  };

  const handleSaveWeekly = async () => {
    setBanner(null);
    const res = await fetch("/api/admin/availability", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ days: weekly }),
    });
    const data = await res.json();
    if (!res.ok) {
      setBanner({
        type: "error",
        text: data.error || "Could not save weekly availability.",
      });
      return;
    }
    setWeekly(data.weekly);
    setBanner({ type: "success", text: "Weekly hours updated." });
  };

  const handleAddOverride = async (e: FormEvent) => {
    e.preventDefault();
    if (!overrideDate) return;
    setBanner(null);
    const res = await fetch("/api/admin/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: overrideDate,
        isBlocked: overrideBlocked,
        startTime: overrideBlocked ? null : overrideStart,
        endTime: overrideBlocked ? null : overrideEnd,
        note: overrideNote || null,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setBanner({ type: "error", text: data.error || "Could not save override." });
      return;
    }
    setOverrideDate("");
    setOverrideNote("");
    setBanner({ type: "success", text: "Date override saved." });
    await loadAll();
  };

  const handleDeleteOverride = async (id: string) => {
    const res = await fetch(`/api/admin/availability?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadAll();
    }
  };

  const handleCreatePackage = async (e: FormEvent) => {
    e.preventDefault();
    setBanner(null);
    const res = await fetch("/api/admin/packages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newPkgName,
        priceLabel: newPkgPrice || null,
        durationMinutes: Number(newPkgDuration),
        description: newPkgDesc,
        active: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setBanner({ type: "error", text: data.error || "Could not add package." });
      return;
    }
    setNewPkgName("");
    setNewPkgPrice("");
    setNewPkgDesc("");
    setBanner({ type: "success", text: "Package created." });
    await loadAll();
  };

  const handleTogglePackage = async (pkg: PackageItem) => {
    const res = await fetch("/api/admin/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: pkg.id, active: !pkg.active }),
    });
    if (res.ok) await loadAll();
  };

  const handleSavePackageEdits = async (pkg: PackageItem) => {
    setBanner(null);
    const res = await fetch("/api/admin/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: pkg.id,
        name: pkg.name,
        priceLabel: pkg.priceLabel,
        durationMinutes: Number(pkg.durationMinutes),
        description: pkg.description,
      }),
    });
    if (res.ok) {
      setBanner({ type: "success", text: `Saved "${pkg.name}".` });
      await loadAll();
    } else {
      setBanner({ type: "error", text: "Failed to save package changes." });
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.reload();
  };

  const filteredBookings =
    statusFilter === "ALL"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  return (
    <div className="subpage-shell">
      <div className="subpage-container">
        <div className="admin-topbar">
          <div>
            <span className="section-kicker">HOST DASHBOARD</span>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 500,
                margin: "6px 0 4px",
              }}
            >
              Gig Bookings &amp; Schedule
            </h1>
            <p className="booking-panel-sub" style={{ margin: 0 }}>
              Signed in as <strong>{adminEmail}</strong> · Google Calendar:{" "}
              <strong>{googleConnected ? "Connected" : "Not connected"}</strong>
            </p>
          </div>
          <div className="admin-actions">
            <a href="/api/auth/google" className="btn-outline-dark">
              <Calendar size={14} />{" "}
              {googleConnected ? "Reconnect Google Calendar" : "Connect Google Calendar"}
            </a>
            <button
              type="button"
              className="btn-outline-dark"
              onClick={handleLogout}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>

        {!databaseReady && (
          <div className="alert-error" style={{ marginBottom: 20 }}>
            <strong>DATABASE_URL is not configured.</strong> Set PostgreSQL{" "}
            <code>DATABASE_URL</code> and run <code>npx prisma db push</code> to
            store bookings and settings.
          </div>
        )}

        {banner && (
          <div
            className={
              banner.type === "success"
                ? "alert-success"
                : banner.type === "warning"
                  ? "alert-warning"
                  : "alert-error"
            }
            style={{ marginBottom: 20 }}
          >
            {banner.text}
          </div>
        )}

        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${tab === "bookings" ? "active" : ""}`}
            onClick={() => setTab("bookings")}
          >
            Bookings ({bookings.filter((b) => b.status === "PENDING").length} Pending)
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === "packages" ? "active" : ""}`}
            onClick={() => setTab("packages")}
          >
            Packages ({packages.length})
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === "availability" ? "active" : ""}`}
            onClick={() => setTab("availability")}
          >
            Hours &amp; Overrides
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === "settings" ? "active" : ""}`}
            onClick={() => setTab("settings")}
          >
            Settings &amp; Calendars
          </button>
        </div>

        {loading && <p className="booking-panel-sub">Loading dashboard…</p>}

        {!loading && tab === "bookings" && (
          <div>
            <div className="admin-tabs" style={{ marginBottom: 16 }}>
              {["ALL", "PENDING", "CONFIRMED", "DECLINED", "CANCELLED"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    className={`admin-tab ${statusFilter === st ? "active" : ""}`}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st}
                  </button>
                ),
              )}
            </div>

            {filteredBookings.length === 0 ? (
              <div className="admin-card">
                <p className="booking-panel-sub" style={{ margin: 0 }}>
                  No bookings match this filter yet.
                </p>
              </div>
            ) : (
              <div className="admin-card-list">
                {filteredBookings.map((b) => {
                  const start = new Date(b.startAt);
                  const end = new Date(b.endAt);
                  const dateLabel = new Intl.DateTimeFormat("en-US", {
                    timeZone: b.timeZone,
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }).format(start);
                  const timeLabel = `${new Intl.DateTimeFormat("en-US", {
                    timeZone: b.timeZone,
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  }).format(start)} – ${new Intl.DateTimeFormat("en-US", {
                    timeZone: b.timeZone,
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  }).format(end)}`;

                  return (
                    <div key={b.id} className="admin-card">
                      <div className="admin-card-head">
                        <div>
                          <strong>
                            {b.referenceCode} · {b.clientName}
                          </strong>{" "}
                          <span className={`status-badge status-${b.status}`}>
                            {b.status}
                          </span>
                        </div>
                        <span style={{ fontSize: 12, color: "#696159" }}>
                          {dateLabel} · {timeLabel} ({b.timeZone})
                        </span>
                      </div>

                      {b.overlaps.length > 0 && (
                        <div className="alert-warning" style={{ marginBottom: 14 }}>
                          <AlertTriangle
                            size={14}
                            style={{ verticalAlign: "middle", marginRight: 6 }}
                          />
                          Overlaps (including travel buffer) with:{" "}
                          {b.overlaps
                            .map(
                              (o) =>
                                `${o.referenceCode} (${o.clientName}, ${o.status})`,
                            )
                            .join(", ")}
                        </div>
                      )}

                      <div className="admin-meta-grid">
                        <div>
                          <small>Package</small>
                          <strong>
                            {b.packageName}
                            {b.packagePrice ? ` (${b.packagePrice})` : ""}
                          </strong>
                        </div>
                        <div>
                          <small>Event Type</small>
                          <span>{b.eventType}</span>
                        </div>
                        <div>
                          <small>Venue</small>
                          <span>
                            {b.venueName
                              ? `${b.venueName}, ${b.venueAddress}`
                              : b.venueAddress}
                          </span>
                        </div>
                        <div>
                          <small>Contact</small>
                          <span>
                            {b.clientPhone}
                            <br />
                            {b.clientEmail}
                          </span>
                        </div>
                        {b.notes && (
                          <div>
                            <small>Notes / Song Requests</small>
                            <span>{b.notes}</span>
                          </div>
                        )}
                      </div>

                      <div className="admin-actions">
                        <a
                          href={b.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-gold-solid"
                          style={{ padding: "10px 14px" }}
                        >
                          <MessageCircle size={14} /> Message on WhatsApp
                        </a>

                        {b.status === "PENDING" && (
                          <>
                            <button
                              type="button"
                              className="btn-outline-dark"
                              onClick={() => handleBookingAction(b.id, "approve")}
                            >
                              <Check size={14} /> Approve &amp; Sync Calendar
                            </button>
                            <button
                              type="button"
                              className="btn-danger-outline"
                              onClick={() => {
                                setDeclineTargetId(
                                  declineTargetId === b.id ? null : b.id,
                                );
                                setDeclineReason("");
                              }}
                            >
                              <X size={14} /> Decline
                            </button>
                          </>
                        )}

                        {b.status === "CONFIRMED" && (
                          <button
                            type="button"
                            className="btn-danger-outline"
                            onClick={() => handleBookingAction(b.id, "cancel")}
                          >
                            Cancel Confirmed Gig
                          </button>
                        )}
                      </div>

                      {declineTargetId === b.id && (
                        <div
                          style={{
                            marginTop: 14,
                            paddingTop: 14,
                            borderTop: "1px solid #ece3d1",
                          }}
                        >
                          <div className="field-group">
                            <label>Optional message to client (included in email)</label>
                            <input
                              className="field-input"
                              value={declineReason}
                              onChange={(e) => setDeclineReason(e.target.value)}
                              placeholder="e.g. Already booked out of town that evening, sorry!"
                            />
                          </div>
                          <div className="admin-actions" style={{ marginTop: 10 }}>
                            <button
                              type="button"
                              className="btn-danger-outline"
                              onClick={() =>
                                handleBookingAction(b.id, "decline", declineReason)
                              }
                            >
                              Confirm Decline
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {!loading && tab === "packages" && (
          <div className="admin-card-list">
            {packages.map((pkg) => (
              <div key={pkg.id} className="admin-card">
                <div className="admin-card-head">
                  <strong>
                    {pkg.code}. {pkg.name}
                  </strong>
                  <button
                    type="button"
                    className="btn-outline-dark"
                    onClick={() => handleTogglePackage(pkg)}
                  >
                    {pkg.active ? "Active (Click to Hide)" : "Hidden (Click to Enable)"}
                  </button>
                </div>
                <div className="form-grid">
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Name</label>
                      <input
                        className="field-input"
                        value={pkg.name}
                        onChange={(e) =>
                          setPackages((list) =>
                            list.map((p) =>
                              p.id === pkg.id ? { ...p, name: e.target.value } : p,
                            ),
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Starting Price Label</label>
                      <input
                        className="field-input"
                        value={pkg.priceLabel ?? ""}
                        onChange={(e) =>
                          setPackages((list) =>
                            list.map((p) =>
                              p.id === pkg.id
                                ? { ...p, priceLabel: e.target.value }
                                : p,
                            ),
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Duration (Minutes)</label>
                      <input
                        type="number"
                        className="field-input"
                        value={pkg.durationMinutes}
                        onChange={(e) =>
                          setPackages((list) =>
                            list.map((p) =>
                              p.id === pkg.id
                                ? { ...p, durationMinutes: Number(e.target.value) }
                                : p,
                            ),
                          )
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label>Description</label>
                      <input
                        className="field-input"
                        value={pkg.description}
                        onChange={(e) =>
                          setPackages((list) =>
                            list.map((p) =>
                              p.id === pkg.id
                                ? { ...p, description: e.target.value }
                                : p,
                            ),
                          )
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn-gold-solid"
                      onClick={() => handleSavePackageEdits(pkg)}
                    >
                      Save Package
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <form className="admin-card form-grid" onSubmit={handleCreatePackage}>
              <h3 style={{ fontFamily: "var(--serif)", margin: 0 }}>
                Add New Package
              </h3>
              <div className="form-row-2">
                <div className="field-group">
                  <label>Package Name *</label>
                  <input
                    className="field-input"
                    required
                    value={newPkgName}
                    onChange={(e) => setNewPkgName(e.target.value)}
                    placeholder="e.g. Cocktail Hour Set"
                  />
                </div>
                <div className="field-group">
                  <label>Starting Price</label>
                  <input
                    className="field-input"
                    value={newPkgPrice}
                    onChange={(e) => setNewPkgPrice(e.target.value)}
                    placeholder="e.g. ₦180,000"
                  />
                </div>
              </div>
              <div className="form-row-2">
                <div className="field-group">
                  <label>Duration (Minutes) *</label>
                  <input
                    type="number"
                    required
                    min={10}
                    className="field-input"
                    value={newPkgDuration}
                    onChange={(e) => setNewPkgDuration(Number(e.target.value))}
                  />
                </div>
                <div className="field-group">
                  <label>Description *</label>
                  <input
                    className="field-input"
                    required
                    value={newPkgDesc}
                    onChange={(e) => setNewPkgDesc(e.target.value)}
                    placeholder="Brief description shown on /book"
                  />
                </div>
              </div>
              <div>
                <button type="submit" className="btn-outline-dark">
                  <Plus size={14} /> Add Package
                </button>
              </div>
            </form>
          </div>
        )}

        {!loading && tab === "availability" && (
          <div className="admin-card-list">
            <div className="admin-card">
              <h3 style={{ fontFamily: "var(--serif)", margin: "0 0 8px" }}>
                Weekly Recurring Performance Hours
              </h3>
              <p className="booking-panel-sub">
                If End Time is earlier than Start Time (e.g., 10:00 → 01:00),
                late-night slots automatically cross midnight into the next day.
              </p>

              {weekly.map((day) => (
                <div key={day.dayOfWeek} className="weekly-row">
                  <strong>{DAY_NAMES[day.dayOfWeek]}</strong>
                  <label style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      type="checkbox"
                      checked={day.enabled}
                      onChange={(e) =>
                        setWeekly((list) =>
                          list.map((d) =>
                            d.dayOfWeek === day.dayOfWeek
                              ? { ...d, enabled: e.target.checked }
                              : d,
                          ),
                        )
                      }
                    />
                    Open
                  </label>
                  <input
                    type="time"
                    className="field-input"
                    value={day.startTime}
                    disabled={!day.enabled}
                    onChange={(e) =>
                      setWeekly((list) =>
                        list.map((d) =>
                          d.dayOfWeek === day.dayOfWeek
                            ? { ...d, startTime: e.target.value }
                            : d,
                        ),
                      )
                    }
                  />
                  <input
                    type="time"
                    className="field-input"
                    value={day.endTime}
                    disabled={!day.enabled}
                    onChange={(e) =>
                      setWeekly((list) =>
                        list.map((d) =>
                          d.dayOfWeek === day.dayOfWeek
                            ? { ...d, endTime: e.target.value }
                            : d,
                        ),
                      )
                    }
                  />
                </div>
              ))}

              <div style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className="btn-gold-solid"
                  onClick={handleSaveWeekly}
                >
                  Save Weekly Hours
                </button>
              </div>
            </div>

            <div className="admin-card">
              <h3 style={{ fontFamily: "var(--serif)", margin: "0 0 8px" }}>
                Date Overrides &amp; Blackout Dates
              </h3>
              <form className="form-grid" onSubmit={handleAddOverride}>
                <div className="form-row-2">
                  <div className="field-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      className="field-input"
                      required
                      value={overrideDate}
                      onChange={(e) => setOverrideDate(e.target.value)}
                    />
                  </div>
                  <div className="field-group">
                    <label>Mode</label>
                    <select
                      className="field-select"
                      value={overrideBlocked ? "blocked" : "custom"}
                      onChange={(e) =>
                        setOverrideBlocked(e.target.value === "blocked")
                      }
                    >
                      <option value="blocked">Block Entire Date</option>
                      <option value="custom">Custom Open Hours</option>
                    </select>
                  </div>
                </div>

                {!overrideBlocked && (
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Start Time</label>
                      <input
                        type="time"
                        className="field-input"
                        value={overrideStart}
                        onChange={(e) => setOverrideStart(e.target.value)}
                      />
                    </div>
                    <div className="field-group">
                      <label>End Time</label>
                      <input
                        type="time"
                        className="field-input"
                        value={overrideEnd}
                        onChange={(e) => setOverrideEnd(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="field-group">
                  <label>Note (Optional)</label>
                  <input
                    className="field-input"
                    value={overrideNote}
                    onChange={(e) => setOverrideNote(e.target.value)}
                    placeholder="e.g. Out of town tour / Public holiday hours"
                  />
                </div>
                <div>
                  <button type="submit" className="btn-outline-dark">
                    Save Override
                  </button>
                </div>
              </form>

              {overrides.length > 0 && (
                <div style={{ marginTop: 20 }}>
                  {overrides.map((ov) => (
                    <div
                      key={ov.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px 0",
                        borderTop: "1px solid #ece3d1",
                      }}
                    >
                      <div>
                        <strong>{ov.date}</strong> ·{" "}
                        {ov.isBlocked
                          ? "Blocked"
                          : `${ov.startTime} – ${ov.endTime}`}
                        {ov.note ? ` (${ov.note})` : ""}
                      </div>
                      <button
                        type="button"
                        className="btn-danger-outline"
                        onClick={() => handleDeleteOverride(ov.id)}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {!loading && tab === "settings" && settings && (
          <form className="admin-card form-grid" onSubmit={handleSaveSettings}>
            <h3 style={{ fontFamily: "var(--serif)", margin: 0 }}>
              Booking Rules, WhatsApp &amp; Google Calendar
            </h3>

            <div className="form-row-2">
              <div className="field-group">
                <label>WhatsApp Receiving Number (digits with country code)</label>
                <input
                  className="field-input"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                  placeholder="2347015636033"
                />
              </div>
              <div className="field-group">
                <label>Local Performance Timezone (IANA)</label>
                <input
                  className="field-input"
                  value={settings.timeZone}
                  onChange={(e) =>
                    setSettings({ ...settings, timeZone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="field-group">
              <label>Service Area &amp; Travel Policy Note</label>
              <textarea
                rows={2}
                className="field-textarea"
                value={settings.serviceAreaNote}
                onChange={(e) =>
                  setSettings({ ...settings, serviceAreaNote: e.target.value })
                }
              />
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label>Travel / Setup Buffer Before Gig (min)</label>
                <input
                  type="number"
                  className="field-input"
                  value={settings.bufferBeforeMinutes}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bufferBeforeMinutes: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div className="field-group">
                <label>Teardown / Travel Buffer After Gig (min)</label>
                <input
                  type="number"
                  className="field-input"
                  value={settings.bufferAfterMinutes}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bufferAfterMinutes: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label>Minimum Notice (Hours)</label>
                <input
                  type="number"
                  className="field-input"
                  value={settings.minNoticeHours}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      minNoticeHours: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div className="field-group">
                <label>Advance Booking Window (Days)</label>
                <input
                  type="number"
                  className="field-input"
                  value={settings.maxAdvanceDays}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maxAdvanceDays: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label>Client Cancel/Reschedule Cutoff (Days before gig)</label>
                <input
                  type="number"
                  className="field-input"
                  value={settings.cancelCutoffDays}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      cancelCutoffDays: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div className="field-group">
                <label>Slot Interval (Minutes)</label>
                <input
                  type="number"
                  className="field-input"
                  value={settings.slotIntervalMinutes}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      slotIntervalMinutes: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            {calendars.length > 0 && (
              <div
                style={{
                  borderTop: "1px solid #ece3d1",
                  paddingTop: 18,
                  display: "grid",
                  gap: 14,
                }}
              >
                <div className="field-group">
                  <label>Calendars Checked for Busy Conflicts</label>
                  <div style={{ display: "grid", gap: 6 }}>
                    {calendars.map((cal) => {
                      const checked = settings.readCalendarIds.includes(cal.id);
                      return (
                        <label
                          key={cal.id}
                          style={{
                            display: "flex",
                            gap: 8,
                            alignItems: "center",
                            textTransform: "none",
                            letterSpacing: 0,
                            fontSize: 13,
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              const next = e.target.checked
                                ? [...settings.readCalendarIds, cal.id]
                                : settings.readCalendarIds.filter(
                                    (id) => id !== cal.id,
                                  );
                              setSettings({
                                ...settings,
                                readCalendarIds: next,
                              });
                            }}
                          />
                          {cal.summary} {cal.primary ? "(Primary)" : ""}
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="field-group">
                  <label>Target Calendar for Approved Gigs</label>
                  <select
                    className="field-select"
                    value={settings.writeCalendarId ?? ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        writeCalendarId: e.target.value || null,
                      })
                    }
                  >
                    <option value="">Select target calendar...</option>
                    {calendars.map((cal) => (
                      <option key={cal.id} value={cal.id}>
                        {cal.summary} {cal.primary ? "(Primary)" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <button type="submit" className="btn-gold-solid">
                Save All Settings
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
