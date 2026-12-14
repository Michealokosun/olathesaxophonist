import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { DEFAULT_TIME_ZONE } from "@/lib/timezone";

export type PublicPackageDTO = {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string;
  priceLabel: string | null;
  durationMinutes: number;
  features: string[];
  active: boolean;
  sortOrder: number;
};

export type PublicSettingsDTO = {
  timeZone: string;
  whatsappNumber: string;
  serviceAreaNote: string;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  minNoticeHours: number;
  maxAdvanceDays: number;
  cancelCutoffDays: number;
  slotIntervalMinutes: number;
};

export const FALLBACK_PACKAGES: PublicPackageDTO[] = [
  {
    id: "fallback-private-serenade",
    slug: "private-serenade",
    code: "01",
    name: "Private Serenade",
    description:
      "Romantic saxophone performance ideal for surprise serenades, birthdays, proposals, and anniversaries.",
    priceLabel: "₦100,000",
    durationMinutes: 20,
    features: [
      "Romantic saxophone performance",
      "Surprise serenades for birthdays, proposals, and anniversaries",
      "15–20 minute performance",
    ],
    active: true,
    sortOrder: 1,
  },
  {
    id: "fallback-social-events",
    slug: "social-events",
    code: "02",
    name: "Social Events",
    description:
      "Tailored live saxophone entertainment for birthday celebrations, intimate parties, and receptions.",
    priceLabel: "₦150,000",
    durationMinutes: 30,
    features: [
      "Birthday celebrations",
      "Wedding receptions and intimate parties",
      "30 minutes of live saxophone",
    ],
    active: true,
    sortOrder: 2,
  },
  {
    id: "fallback-wedding-premium",
    slug: "wedding-premium-events",
    code: "03",
    name: "Wedding & Premium Events",
    description:
      "Elevated live saxophone for wedding ceremonies, grand entrances, and upscale receptions.",
    priceLabel: "₦250,000",
    durationMinutes: 45,
    features: [
      "Wedding ceremonies and receptions",
      "Special entrance performances",
      "Live saxophone entertainment up to 45 minutes",
    ],
    active: true,
    sortOrder: 3,
  },
  {
    id: "fallback-corporate-vip",
    slug: "corporate-vip-events",
    code: "04",
    name: "Corporate & VIP Events",
    description:
      "Sophisticated live music for corporate functions, award ceremonies, galas, and VIP celebrations.",
    priceLabel: "₦300,000",
    durationMinutes: 60,
    features: [
      "Corporate functions and award ceremonies",
      "VIP celebrations",
      "Premium live entertainment up to 60 minutes",
    ],
    active: true,
    sortOrder: 4,
  },
  {
    id: "fallback-live-band",
    slug: "saxophone-live-band",
    code: "05",
    name: "Saxophone with Live Band",
    description:
      "Full saxophone performance with accompanying musicians and custom arrangements for headline events.",
    priceLabel: "₦350,000",
    durationMinutes: 90,
    features: [
      "Saxophone with accompanying musicians",
      "Custom music arrangements",
      "Available for premium events",
    ],
    active: true,
    sortOrder: 5,
  },
];

export const FALLBACK_SETTINGS: PublicSettingsDTO = {
  timeZone: DEFAULT_TIME_ZONE,
  whatsappNumber: "2347015636033",
  serviceAreaNote:
    "Based in Benin City, Nigeria. Travel outside Benin City is available with transportation and accommodation arranged prior to approval.",
  bufferBeforeMinutes: 60,
  bufferAfterMinutes: 60,
  minNoticeHours: 48,
  maxAdvanceDays: 365,
  cancelCutoffDays: 7,
  slotIntervalMinutes: 30,
};

export const FALLBACK_WEEKLY = [
  { dayOfWeek: 0, enabled: true, startTime: "12:00", endTime: "23:30" },
  { dayOfWeek: 1, enabled: true, startTime: "10:00", endTime: "22:00" },
  { dayOfWeek: 2, enabled: true, startTime: "10:00", endTime: "22:00" },
  { dayOfWeek: 3, enabled: true, startTime: "10:00", endTime: "22:00" },
  { dayOfWeek: 4, enabled: true, startTime: "10:00", endTime: "23:00" },
  { dayOfWeek: 5, enabled: true, startTime: "10:00", endTime: "01:00" },
  { dayOfWeek: 6, enabled: true, startTime: "09:00", endTime: "01:30" },
];

let defaultsEnsured = false;

export async function ensureBookingDefaults(): Promise<void> {
  if (!isDatabaseConfigured() || defaultsEnsured) return;

  await prisma.bookingSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      ...FALLBACK_SETTINGS,
      readCalendarIds: process.env.GOOGLE_CALENDAR_ID
        ? [process.env.GOOGLE_CALENDAR_ID]
        : [],
      writeCalendarId: process.env.GOOGLE_CALENDAR_ID || null,
    },
  });

  const pkgCount = await prisma.gigPackage.count();
  if (pkgCount === 0) {
    for (const pkg of FALLBACK_PACKAGES) {
      await prisma.gigPackage.upsert({
        where: { slug: pkg.slug },
        update: {},
        create: {
          slug: pkg.slug,
          code: pkg.code,
          name: pkg.name,
          description: pkg.description,
          priceLabel: pkg.priceLabel,
          durationMinutes: pkg.durationMinutes,
          features: pkg.features,
          active: pkg.active,
          sortOrder: pkg.sortOrder,
        },
      });
    }
  }

  const weeklyCount = await prisma.weeklyAvailability.count();
  if (weeklyCount === 0) {
    for (const day of FALLBACK_WEEKLY) {
      await prisma.weeklyAvailability.upsert({
        where: { dayOfWeek: day.dayOfWeek },
        update: {},
        create: day,
      });
    }
  }

  defaultsEnsured = true;
}

export async function getPublicBookingConfig(): Promise<{
  settings: PublicSettingsDTO;
  packages: PublicPackageDTO[];
  databaseReady: boolean;
}> {
  if (!isDatabaseConfigured()) {
    return {
      settings: FALLBACK_SETTINGS,
      packages: FALLBACK_PACKAGES,
      databaseReady: false,
    };
  }

  try {
    await ensureBookingDefaults();
    const [settingsRow, packages] = await Promise.all([
      prisma.bookingSettings.findUnique({ where: { id: "default" } }),
      prisma.gigPackage.findMany({
        where: { active: true },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      }),
    ]);

    return {
      settings: settingsRow
        ? {
            timeZone: settingsRow.timeZone,
            whatsappNumber: settingsRow.whatsappNumber,
            serviceAreaNote: settingsRow.serviceAreaNote,
            bufferBeforeMinutes: settingsRow.bufferBeforeMinutes,
            bufferAfterMinutes: settingsRow.bufferAfterMinutes,
            minNoticeHours: settingsRow.minNoticeHours,
            maxAdvanceDays: settingsRow.maxAdvanceDays,
            cancelCutoffDays: settingsRow.cancelCutoffDays,
            slotIntervalMinutes: settingsRow.slotIntervalMinutes,
          }
        : FALLBACK_SETTINGS,
      packages,
      databaseReady: true,
    };
  } catch (error) {
    console.error("Failed to load booking config from database:", error);
    return {
      settings: FALLBACK_SETTINGS,
      packages: FALLBACK_PACKAGES,
      databaseReady: false,
    };
  }
}
