"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Clock3 } from "lucide-react";
import { months } from "@/features/home/data";

export type AvailableSlot = {
  startAt: string;
  endAt: string;
  label: string;
  endLabel: string;
};

type Props = {
  packageId: string;
  timeZone: string;
  selectedDate: string | null;
  selectedSlot?: AvailableSlot | null;
  onSelectDate: (dateKey: string) => void;
  onSelectSlot?: (slot: AvailableSlot | null) => void;
  timeInput?: {
    value: string;
    onChange: (value: string) => void;
  };
  excludeBookingId?: string;
  splitLayout?: boolean;
};

export default function BookingCalendarPicker({
  packageId,
  timeZone,
  selectedDate,
  selectedSlot,
  onSelectDate,
  onSelectSlot,
  timeInput,
  excludeBookingId,
  splitLayout = false,
}: Props) {
  const [month, setMonth] = useState(() => {
    if (selectedDate && /^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      const [y, m] = selectedDate.split("-").map(Number);
      return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [availableDates, setAvailableDates] = useState<Set<string>>(new Set());
  const [monthStatus, setMonthStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [slotsStatus, setSlotsStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [timeZoneLabel, setTimeZoneLabel] = useState(timeZone);
  const isManualTimeEntry = timeInput !== undefined;

  const monthKey = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();

  useEffect(() => {
    const controller = new AbortController();
    setMonthStatus("loading");

    const loadMonth = async () => {
      try {
        const res = await fetch(
          `/api/availability?month=${monthKey}&packageId=${encodeURIComponent(packageId)}`,
          { cache: "no-store", signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to load month availability");
        const data = (await res.json()) as { availableDates?: string[] };
        setAvailableDates(new Set(data.availableDates ?? []));
        setMonthStatus("ready");
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
        setMonthStatus("error");
      }
    };

    void loadMonth();
    return () => controller.abort();
  }, [monthKey, packageId]);

  useEffect(() => {
    if (isManualTimeEntry) {
      setSlots([]);
      setSlotsStatus("idle");
      return;
    }

    if (!selectedDate) {
      setSlots([]);
      setSlotsStatus("idle");
      return;
    }

    const controller = new AbortController();
    setSlotsStatus("loading");

    const loadSlots = async () => {
      try {
        const query = new URLSearchParams({
          date: selectedDate,
          packageId,
        });
        if (excludeBookingId) {
          query.set("excludeBookingId", excludeBookingId);
        }
        const res = await fetch(`/api/slots?${query.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Failed to load slots");
        const data = (await res.json()) as {
          slots: AvailableSlot[];
          timeZoneLabel?: string;
        };
        setSlots(data.slots ?? []);
        if (data.timeZoneLabel) {
          setTimeZoneLabel(data.timeZoneLabel);
        }
        setSlotsStatus("ready");
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
        setSlotsStatus("error");
      }
    };

    void loadSlots();
    return () => controller.abort();
  }, [selectedDate, packageId, excludeBookingId, isManualTimeEntry]);

  const shiftMonth = (delta: number) => {
    setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));
    onSelectSlot?.(null);
  };

  const formattedSelectedDate = selectedDate
    ? new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format(new Date(`${selectedDate}T12:00:00Z`))
    : null;

  return (
    <div
      className={splitLayout ? "wizard-calendar-split" : "slot-picker-wrap"}
    >
      <div className="slot-calendar-box">
        <div className="slot-calendar-head">
          <h3>
            {months[month.getMonth()]} {month.getFullYear()}
          </h3>
          <div className="slot-nav-btns">
            <button
              type="button"
              className="slot-nav-btn"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="slot-nav-btn"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="slot-weekdays">
          {"SMTWTFS".split("").map((d, idx) => (
            <span key={`${d}-${idx}`}>{d}</span>
          ))}
        </div>

        <div className="slot-days">
          {Array.from({ length: firstDay }, (_, i) => (
            <span key={`blank-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateKey = `${monthKey}-${String(day).padStart(2, "0")}`;
            const isOpen =
              monthStatus === "ready" && availableDates.has(dateKey);
            const isActive = selectedDate === dateKey;

            return (
              <button
                key={dateKey}
                type="button"
                disabled={!isOpen}
                className={`slot-day-btn ${isOpen ? "open" : ""} ${isActive ? "active" : ""}`}
                onClick={() => {
                  onSelectDate(dateKey);
                  onSelectSlot?.(null);
                }}
              >
                {day}
              </button>
            );
          })}
        </div>

        {monthStatus === "loading" && (
          <p
            className="booking-panel-sub"
            style={{ marginTop: 12, marginBottom: 0, fontSize: 12 }}
          >
            Checking calendar…
          </p>
        )}
        {monthStatus === "error" && (
          <p className="alert-error" style={{ marginTop: 12 }}>
            Could not load calendar. Please refresh.
          </p>
        )}
      </div>

      <div>
        {!selectedDate ? (
          <div
            className="slot-calendar-box"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: splitLayout ? 240 : 100,
              textAlign: "center",
              color: "#696159",
              fontSize: 13,
            }}
          >
            <Clock3
              size={22}
              style={{ margin: "0 auto 8px", color: "#9c7950" }}
            />
            Select a highlighted date to see open times.
          </div>
        ) : (
          <div>
            <div
              className="slots-grid-header"
              style={{ marginTop: splitLayout ? 0 : 20 }}
            >
              <strong>{formattedSelectedDate}</strong>
              <span>
                {isManualTimeEntry
                  ? `Times in ${timeZone}`
                  : `${timeZoneLabel} (${timeZone})`}
              </span>
            </div>

            {timeInput ? (
              <div className="field-group">
                <label htmlFor="booking-start-time">
                  Enter your preferred start time
                </label>
                <input
                  id="booking-start-time"
                  type="time"
                  className="field-input"
                  value={timeInput.value}
                  onChange={(event) => timeInput.onChange(event.target.value)}
                  required
                />
                <p className="booking-panel-sub">
                  We’ll check your time against performance hours, other
                  bookings, and travel buffers before submitting.
                </p>
              </div>
            ) : (
              <>
                {slotsStatus === "loading" && (
                  <p className="booking-panel-sub">Loading times…</p>
                )}
                {slotsStatus === "error" && (
                  <p className="alert-error">Could not load times.</p>
                )}
                {slotsStatus === "ready" && slots.length === 0 && (
                  <p className="alert-warning">
                    No open slots on this date. Pick another highlighted day.
                  </p>
                )}
                {slotsStatus === "ready" && slots.length > 0 && (
                  <div className="slots-grid">
                    {slots.map((slot) => {
                      const isSelected = selectedSlot?.startAt === slot.startAt;
                      return (
                        <button
                          key={slot.startAt}
                          type="button"
                          className={`time-slot-btn ${isSelected ? "active" : ""}`}
                          onClick={() => onSelectSlot?.(slot)}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
