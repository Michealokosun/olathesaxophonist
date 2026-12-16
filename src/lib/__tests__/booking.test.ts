import assert from "node:assert/strict";
import test from "node:test";
import { isWithinAvailableHours } from "@/lib/availability";
import { canClientModifyBooking } from "@/lib/booking-helpers";
import {
  addDaysToDateKey,
  getZonedDateKey,
  zonedDateTimeToUtc,
} from "@/lib/timezone";
import { buildClientToHostWhatsappUrl } from "@/lib/whatsapp";

test("isWithinAvailableHours accepts a custom time inside recurring hours", () => {
  const startAt = zonedDateTimeToUtc("2026-12-21", "14:15", "Africa/Lagos");
  const endAt = zonedDateTimeToUtc("2026-12-21", "14:45", "Africa/Lagos");

  assert.equal(
    isWithinAvailableHours({
      startAt,
      endAt,
      inputs: {
        timeZone: "Africa/Lagos",
        weekly: [
          { dayOfWeek: 1, enabled: true, startTime: "10:00", endTime: "22:00" },
        ],
        overrides: new Map(),
      },
    }),
    true,
  );
});

test("isWithinAvailableHours rejects times outside recurring hours", () => {
  const startAt = zonedDateTimeToUtc("2026-12-21", "22:00", "Africa/Lagos");
  const endAt = zonedDateTimeToUtc("2026-12-21", "22:30", "Africa/Lagos");

  assert.equal(
    isWithinAvailableHours({
      startAt,
      endAt,
      inputs: {
        timeZone: "Africa/Lagos",
        weekly: [
          { dayOfWeek: 1, enabled: true, startTime: "10:00", endTime: "22:00" },
        ],
        overrides: new Map(),
      },
    }),
    false,
  );
});

test("isWithinAvailableHours accepts early hours from a previous overnight window", () => {
  const startAt = zonedDateTimeToUtc("2026-12-22", "00:30", "Africa/Lagos");
  const endAt = zonedDateTimeToUtc("2026-12-22", "01:00", "Africa/Lagos");

  assert.equal(
    isWithinAvailableHours({
      startAt,
      endAt,
      inputs: {
        timeZone: "Africa/Lagos",
        weekly: [
          { dayOfWeek: 1, enabled: true, startTime: "10:00", endTime: "01:00" },
        ],
        overrides: new Map(),
      },
    }),
    true,
  );
});

test("zonedDateTimeToUtc handles Africa/Lagos (+01:00) and midnight crossing", () => {
  const start = zonedDateTimeToUtc("2026-12-19", "22:30", "Africa/Lagos");
  assert.equal(start.toISOString(), "2026-12-19T21:30:00.000Z");

  const nextDay = addDaysToDateKey("2026-12-19", 1);
  assert.equal(nextDay, "2026-12-20");

  const lateEnd = zonedDateTimeToUtc(nextDay, "01:00", "Africa/Lagos");
  assert.equal(lateEnd.toISOString(), "2026-12-20T00:00:00.000Z");
  assert.equal(getZonedDateKey(lateEnd, "Africa/Lagos"), "2026-12-20");
});

test("canClientModifyBooking enforces 7-day cutoff on CONFIRMED but allows PENDING", () => {
  const inThreeDays = new Date(Date.now() + 3 * 86_400_000);
  const inTenDays = new Date(Date.now() + 10 * 86_400_000);

  const pendingSoon = canClientModifyBooking(
    { status: "PENDING", startAt: inThreeDays },
    7,
  );
  assert.equal(pendingSoon.allowed, true);

  const confirmedSoon = canClientModifyBooking(
    { status: "CONFIRMED", startAt: inThreeDays },
    7,
  );
  assert.equal(confirmedSoon.allowed, false);

  const confirmedFar = canClientModifyBooking(
    { status: "CONFIRMED", startAt: inTenDays },
    7,
  );
  assert.equal(confirmedFar.allowed, true);
});

test("buildClientToHostWhatsappUrl includes booking reference and venue", () => {
  const startAt = zonedDateTimeToUtc("2026-12-19", "18:00", "Africa/Lagos");
  const endAt = zonedDateTimeToUtc("2026-12-19", "19:00", "Africa/Lagos");
  const url = buildClientToHostWhatsappUrl({
    hostWhatsappNumber: "+234 701 563 6033",
    referenceCode: "OLA-TEST99",
    clientName: "Adaeze",
    packageName: "Corporate & VIP Events",
    startAt,
    endAt,
    timeZone: "Africa/Lagos",
    eventType: "Corporate / VIP Event",
    venueName: "Eko Hotel",
    venueAddress: "Plot 1415 Adetokunbo Ademola St",
  });

  assert.ok(url.startsWith("https://wa.me/2347015636033?text="));
  const decoded = decodeURIComponent(url.split("?text=")[1]);
  assert.match(decoded, /OLA-TEST99/);
  assert.match(decoded, /Eko Hotel/);
});

test("buildClientToHostWhatsappUrl includes address when venue name is omitted", () => {
  const startAt = zonedDateTimeToUtc("2026-12-19", "18:00", "Africa/Lagos");
  const endAt = zonedDateTimeToUtc("2026-12-19", "19:00", "Africa/Lagos");
  const url = buildClientToHostWhatsappUrl({
    hostWhatsappNumber: "+234 701 563 6033",
    referenceCode: "OLA-TEST99",
    clientName: "Adaeze",
    packageName: "Corporate & VIP Events",
    startAt,
    endAt,
    timeZone: "Africa/Lagos",
    eventType: "Corporate / VIP Event",
    venueName: null,
    venueAddress: "Plot 1415 Adetokunbo Ademola St",
  });

  const decoded = decodeURIComponent(url.split("?text=")[1]);
  assert.match(decoded, /Venue: Plot 1415 Adetokunbo Ademola St/);
  assert.doesNotMatch(decoded, /Venue: null|Venue: undefined|Venue: ,/);
});
