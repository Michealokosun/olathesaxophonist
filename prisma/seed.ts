import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEFAULT_PACKAGES = [
  {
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
    sortOrder: 1,
  },
  {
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
    sortOrder: 2,
  },
  {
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
    sortOrder: 3,
  },
  {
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
    sortOrder: 4,
  },
  {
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
    sortOrder: 5,
  },
];

const DEFAULT_WEEKLY_AVAILABILITY = [
  { dayOfWeek: 0, enabled: true, startTime: "12:00", endTime: "23:30" }, // Sunday
  { dayOfWeek: 1, enabled: true, startTime: "10:00", endTime: "22:00" }, // Monday
  { dayOfWeek: 2, enabled: true, startTime: "10:00", endTime: "22:00" }, // Tuesday
  { dayOfWeek: 3, enabled: true, startTime: "10:00", endTime: "22:00" }, // Wednesday
  { dayOfWeek: 4, enabled: true, startTime: "10:00", endTime: "23:00" }, // Thursday
  { dayOfWeek: 5, enabled: true, startTime: "10:00", endTime: "01:00" }, // Friday (crosses midnight)
  { dayOfWeek: 6, enabled: true, startTime: "09:00", endTime: "01:30" }, // Saturday (crosses midnight)
];

async function main() {
  await prisma.bookingSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      timeZone: "Africa/Lagos",
      whatsappNumber: "2347015636033",
      serviceAreaNote:
        "Based in Benin City, Nigeria. Travel outside Benin City is available with transportation and accommodation arranged prior to approval.",
      bufferBeforeMinutes: 60,
      bufferAfterMinutes: 60,
      minNoticeHours: 48,
      maxAdvanceDays: 365,
      cancelCutoffDays: 7,
      slotIntervalMinutes: 30,
      readCalendarIds: process.env.GOOGLE_CALENDAR_ID
        ? [process.env.GOOGLE_CALENDAR_ID]
        : [],
      writeCalendarId: process.env.GOOGLE_CALENDAR_ID || null,
    },
  });

  for (const pkg of DEFAULT_PACKAGES) {
    await prisma.gigPackage.upsert({
      where: { slug: pkg.slug },
      update: {},
      create: pkg,
    });
  }

  for (const day of DEFAULT_WEEKLY_AVAILABILITY) {
    await prisma.weeklyAvailability.upsert({
      where: { dayOfWeek: day.dayOfWeek },
      update: {},
      create: day,
    });
  }

  console.log("Seeded default booking settings, gig packages, and weekly availability.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
