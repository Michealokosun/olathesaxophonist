import {
  FALLBACK_SETTINGS,
  FALLBACK_WEEKLY,
  ensureBookingDefaults,
} from "@/lib/booking-config";
import { BusyInterval, getGoogleBusyPeriods } from "@/lib/google-calendar";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import {
  addDaysToDateKey,
  formatZonedTime,
  getTimeZoneShortLabel,
  getZonedDayOfWeek,
  getZonedDateKey,
  parseTimeToMinutes,
  zonedDateTimeToUtc,
} from "@/lib/timezone";

export type AvailableSlot = {
  startAt: string;
  endAt: string;
  label: string;
  endLabel: string;
};

type ConfirmedRange = {
  id: string;
  startAt: Date;
  endAt: Date;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
};

type AvailabilityInputs = {
  timeZone: string;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  minNoticeHours: number;
  maxAdvanceDays: number;
  slotIntervalMinutes: number;
  weekly: Array<{
    dayOfWeek: number;
    enabled: boolean;
    startTime: string;
    endTime: string;
  }>;
  overrides: Map<
    string,
    {
      isBlocked: boolean;
      startTime: string | null;
      endTime: string | null;
    }
  >;
  confirmedBookings: ConfirmedRange[];
  googleBusy: BusyInterval[];
};

function resolveDayWindow(
  dateKey: string,
  inputs: Pick<AvailabilityInputs, "timeZone" | "weekly" | "overrides">,
): { windowStartUtc: Date; windowEndUtc: Date } | null {
  const override = inputs.overrides.get(dateKey);
  let startTime: string | null = null;
  let endTime: string | null = null;

  if (override) {
    if (override.isBlocked) {
      return null;
    }
    if (override.startTime && override.endTime) {
      startTime = override.startTime;
      endTime = override.endTime;
    }
  }

  if (!startTime || !endTime) {
    const dow = getZonedDayOfWeek(dateKey);
    const rule = inputs.weekly.find((w) => w.dayOfWeek === dow);
    if (!rule || !rule.enabled) {
      return null;
    }
    startTime = rule.startTime;
    endTime = rule.endTime;
  }

  const startMinutes = parseTimeToMinutes(startTime);
  const endMinutes = parseTimeToMinutes(endTime);
  const windowStartUtc = zonedDateTimeToUtc(
    dateKey,
    startTime,
    inputs.timeZone,
  );
  const endDateKey =
    endMinutes <= startMinutes ? addDaysToDateKey(dateKey, 1) : dateKey;
  const windowEndUtc = zonedDateTimeToUtc(
    endDateKey,
    endTime,
    inputs.timeZone,
  );

  if (windowEndUtc.getTime() <= windowStartUtc.getTime()) {
    return null;
  }
  return { windowStartUtc, windowEndUtc };
}

export function isWithinAvailableHours(params: {
  startAt: Date;
  endAt: Date;
  inputs: Pick<AvailabilityInputs, "timeZone" | "weekly" | "overrides">;
}): boolean {
  const dateKey = getZonedDateKey(params.startAt, params.inputs.timeZone);
  const previousDateKey = addDaysToDateKey(dateKey, -1);
  const override = params.inputs.overrides.get(dateKey);
  if (override?.isBlocked) {
    return false;
  }

  const candidateDateKeys = override
    ? [dateKey]
    : [dateKey, previousDateKey];

  return candidateDateKeys.some((candidateDateKey) => {
    const window = resolveDayWindow(candidateDateKey, params.inputs);
    return (
      window !== null &&
      params.startAt.getTime() >= window.windowStartUtc.getTime() &&
      params.endAt.getTime() <= window.windowEndUtc.getTime()
    );
  });
}

function hasSlotConflict(params: {
  slotStartMs: number;
  slotEndMs: number;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  confirmedBookings: ConfirmedRange[];
  googleBusy: BusyInterval[];
}): boolean {
  const {
    slotStartMs,
    slotEndMs,
    bufferBeforeMinutes,
    bufferAfterMinutes,
    confirmedBookings,
    googleBusy,
  } = params;

  for (const booking of confirmedBookings) {
    const existingStart = booking.startAt.getTime();
    const existingEnd = booking.endAt.getTime();
    const gapAfterExistingMs =
      Math.max(booking.bufferAfterMinutes, bufferBeforeMinutes) * 60_000;
    const gapBeforeExistingMs =
      Math.max(bufferAfterMinutes, booking.bufferBeforeMinutes) * 60_000;

    if (
      slotStartMs < existingEnd + gapAfterExistingMs &&
      slotEndMs + gapBeforeExistingMs > existingStart
    ) {
      return true;
    }
  }

  const slotBufferedStart = slotStartMs - bufferBeforeMinutes * 60_000;
  const slotBufferedEnd = slotEndMs + bufferAfterMinutes * 60_000;

  for (const busy of googleBusy) {
    const busyStart = new Date(busy.start).getTime();
    const busyEnd = new Date(busy.end).getTime();
    if (Number.isNaN(busyStart) || Number.isNaN(busyEnd)) continue;
    if (slotBufferedStart < busyEnd && slotBufferedEnd > busyStart) {
      return true;
    }
  }

  return false;
}

function computeSlotsForDate(params: {
  dateKey: string;
  durationMinutes: number;
  inputs: AvailabilityInputs;
  nowMs?: number;
}): AvailableSlot[] {
  const { dateKey, durationMinutes, inputs } = params;
  const nowMs = params.nowMs ?? Date.now();
  const window = resolveDayWindow(dateKey, inputs);
  if (!window) return [];

  const minAllowedMs = nowMs + inputs.minNoticeHours * 3_600_000;
  const maxAllowedMs = nowMs + inputs.maxAdvanceDays * 86_400_000;
  const stepMs = Math.max(15, inputs.slotIntervalMinutes) * 60_000;
  const durationMs = durationMinutes * 60_000;

  const slots: AvailableSlot[] = [];
  for (
    let cursor = window.windowStartUtc.getTime();
    cursor + durationMs <= window.windowEndUtc.getTime();
    cursor += stepMs
  ) {
    if (cursor < minAllowedMs || cursor > maxAllowedMs) {
      continue;
    }

    const slotEndMs = cursor + durationMs;
    if (
      hasSlotConflict({
        slotStartMs: cursor,
        slotEndMs,
        bufferBeforeMinutes: inputs.bufferBeforeMinutes,
        bufferAfterMinutes: inputs.bufferAfterMinutes,
        confirmedBookings: inputs.confirmedBookings,
        googleBusy: inputs.googleBusy,
      })
    ) {
      continue;
    }

    const startDate = new Date(cursor);
    const endDate = new Date(slotEndMs);
    slots.push({
      startAt: startDate.toISOString(),
      endAt: endDate.toISOString(),
      label: formatZonedTime(startDate, inputs.timeZone),
      endLabel: formatZonedTime(endDate, inputs.timeZone),
    });
  }

  return slots;
}

async function loadAvailabilityInputs(params: {
  rangeStart: Date;
  rangeEnd: Date;
  excludeBookingId?: string;
}): Promise<AvailabilityInputs> {
  if (!isDatabaseConfigured()) {
    const googleBusy = await getGoogleBusyPeriods({
      timeMin: params.rangeStart.toISOString(),
      timeMax: params.rangeEnd.toISOString(),
      timeZone: FALLBACK_SETTINGS.timeZone,
    });
    return {
      ...FALLBACK_SETTINGS,
      weekly: FALLBACK_WEEKLY,
      overrides: new Map(),
      confirmedBookings: [],
      googleBusy,
    };
  }

  await ensureBookingDefaults();

  const [settingsRow, weeklyRows, overrideRows, confirmedBookings] =
    await Promise.all([
      prisma.bookingSettings.findUnique({ where: { id: "default" } }),
      prisma.weeklyAvailability.findMany(),
      prisma.dateOverride.findMany(),
      prisma.booking.findMany({
        where: {
          status: "CONFIRMED",
          id: params.excludeBookingId
            ? { not: params.excludeBookingId }
            : undefined,
          startAt: { lt: params.rangeEnd },
          endAt: { gt: params.rangeStart },
        },
        select: {
          id: true,
          startAt: true,
          endAt: true,
          bufferBeforeMinutes: true,
          bufferAfterMinutes: true,
        },
      }),
    ]);

  const timeZone = settingsRow?.timeZone ?? FALLBACK_SETTINGS.timeZone;

  const googleBusy = await getGoogleBusyPeriods({
    timeMin: params.rangeStart.toISOString(),
    timeMax: params.rangeEnd.toISOString(),
    timeZone,
    refreshToken: settingsRow?.googleRefreshToken,
    calendarIds: settingsRow?.readCalendarIds,
  });

  const overrides = new Map(
    overrideRows.map((row) => [
      row.date,
      {
        isBlocked: row.isBlocked,
        startTime: row.startTime,
        endTime: row.endTime,
      },
    ]),
  );

  return {
    timeZone,
    bufferBeforeMinutes:
      settingsRow?.bufferBeforeMinutes ?? FALLBACK_SETTINGS.bufferBeforeMinutes,
    bufferAfterMinutes:
      settingsRow?.bufferAfterMinutes ?? FALLBACK_SETTINGS.bufferAfterMinutes,
    minNoticeHours:
      settingsRow?.minNoticeHours ?? FALLBACK_SETTINGS.minNoticeHours,
    maxAdvanceDays:
      settingsRow?.maxAdvanceDays ?? FALLBACK_SETTINGS.maxAdvanceDays,
    slotIntervalMinutes:
      settingsRow?.slotIntervalMinutes ?? FALLBACK_SETTINGS.slotIntervalMinutes,
    weekly: weeklyRows.length > 0 ? weeklyRows : FALLBACK_WEEKLY,
    overrides,
    confirmedBookings,
    googleBusy,
  };
}

export async function getAvailableSlotsForDate(params: {
  dateKey: string;
  durationMinutes: number;
  excludeBookingId?: string;
}): Promise<{
  date: string;
  timeZone: string;
  timeZoneLabel: string;
  slots: AvailableSlot[];
}> {
  const prevDay = addDaysToDateKey(params.dateKey, -1);
  const nextTwoDays = addDaysToDateKey(params.dateKey, 2);
  const rangeStart = zonedDateTimeToUtc(prevDay, "00:00");
  const rangeEnd = zonedDateTimeToUtc(nextTwoDays, "00:00");

  const inputs = await loadAvailabilityInputs({
    rangeStart,
    rangeEnd,
    excludeBookingId: params.excludeBookingId,
  });

  const slots = computeSlotsForDate({
    dateKey: params.dateKey,
    durationMinutes: params.durationMinutes,
    inputs,
  });

  const sampleDate = zonedDateTimeToUtc(
    params.dateKey,
    "12:00",
    inputs.timeZone,
  );

  return {
    date: params.dateKey,
    timeZone: inputs.timeZone,
    timeZoneLabel: getTimeZoneShortLabel(sampleDate, inputs.timeZone),
    slots,
  };
}

export async function getMonthAvailability(params: {
  monthKey: string;
  durationMinutes?: number;
}): Promise<{
  bookedDates: string[];
  availableDates: string[];
  timeZone: string;
}> {
  const [year, month] = params.monthKey.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const firstDayKey = `${params.monthKey}-01`;
  const lastDayKey = `${params.monthKey}-${String(daysInMonth).padStart(2, "0")}`;

  const rangeStart = zonedDateTimeToUtc(
    addDaysToDateKey(firstDayKey, -1),
    "00:00",
  );
  const rangeEnd = zonedDateTimeToUtc(
    addDaysToDateKey(lastDayKey, 2),
    "00:00",
  );

  const inputs = await loadAvailabilityInputs({ rangeStart, rangeEnd });
  const durationMinutes = params.durationMinutes ?? 30;
  const nowMs = Date.now();

  const bookedDates: string[] = [];
  const availableDates: string[] = [];

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${params.monthKey}-${String(day).padStart(2, "0")}`;
    const slots = computeSlotsForDate({
      dateKey,
      durationMinutes,
      inputs,
      nowMs,
    });
    if (slots.length > 0) {
      availableDates.push(dateKey);
    } else {
      bookedDates.push(dateKey);
    }
  }

  return {
    bookedDates,
    availableDates,
    timeZone: inputs.timeZone,
  };
}

export async function verifySlotIsAvailable(params: {
  startAt: Date;
  durationMinutes: number;
  excludeBookingId?: string;
}): Promise<{
  available: boolean;
  reason?: string;
  timeZone: string;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
}> {
  const endAt = new Date(
    params.startAt.getTime() + params.durationMinutes * 60_000,
  );
  const rangeStart = new Date(params.startAt.getTime() - 24 * 3_600_000);
  const rangeEnd = new Date(endAt.getTime() + 24 * 3_600_000);

  const inputs = await loadAvailabilityInputs({
    rangeStart,
    rangeEnd,
    excludeBookingId: params.excludeBookingId,
  });

  const nowMs = Date.now();
  if (params.startAt.getTime() < nowMs + inputs.minNoticeHours * 3_600_000) {
    return {
      available: false,
      reason: `Bookings require at least ${inputs.minNoticeHours} hours advance notice.`,
      timeZone: inputs.timeZone,
      bufferBeforeMinutes: inputs.bufferBeforeMinutes,
      bufferAfterMinutes: inputs.bufferAfterMinutes,
    };
  }

  if (params.startAt.getTime() > nowMs + inputs.maxAdvanceDays * 86_400_000) {
    return {
      available: false,
      reason: `Bookings can only be scheduled up to ${inputs.maxAdvanceDays} days in advance.`,
      timeZone: inputs.timeZone,
      bufferBeforeMinutes: inputs.bufferBeforeMinutes,
      bufferAfterMinutes: inputs.bufferAfterMinutes,
    };
  }

  if (
    !isWithinAvailableHours({
      startAt: params.startAt,
      endAt,
      inputs,
    })
  ) {
    return {
      available: false,
      reason: "The selected time is outside the available performance hours.",
      timeZone: inputs.timeZone,
      bufferBeforeMinutes: inputs.bufferBeforeMinutes,
      bufferAfterMinutes: inputs.bufferAfterMinutes,
    };
  }

  const conflict = hasSlotConflict({
    slotStartMs: params.startAt.getTime(),
    slotEndMs: endAt.getTime(),
    bufferBeforeMinutes: inputs.bufferBeforeMinutes,
    bufferAfterMinutes: inputs.bufferAfterMinutes,
    confirmedBookings: inputs.confirmedBookings,
    googleBusy: inputs.googleBusy,
  });

  if (conflict) {
    return {
      available: false,
      reason:
        "This time slot (including travel/setup buffer) conflicts with an existing confirmed gig or calendar event.",
      timeZone: inputs.timeZone,
      bufferBeforeMinutes: inputs.bufferBeforeMinutes,
      bufferAfterMinutes: inputs.bufferAfterMinutes,
    };
  }

  return {
    available: true,
    timeZone: inputs.timeZone,
    bufferBeforeMinutes: inputs.bufferBeforeMinutes,
    bufferAfterMinutes: inputs.bufferAfterMinutes,
  };
}
