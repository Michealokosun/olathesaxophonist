import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const weeklySchema = z.object({
  days: z
    .array(
      z.object({
        dayOfWeek: z.number().int().min(0).max(6),
        enabled: z.boolean(),
        startTime: z.string().regex(timeRegex),
        endTime: z.string().regex(timeRegex),
      }),
    )
    .length(7),
});

const overrideSchema = z.object({
  date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/),
  isBlocked: z.boolean(),
  startTime: z.string().regex(timeRegex).nullable().optional(),
  endTime: z.string().regex(timeRegex).nullable().optional(),
  note: z.string().trim().max(200).nullable().optional(),
});

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = weeklySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide valid HH:mm times for all 7 days." },
      { status: 400 },
    );
  }

  await Promise.all(
    parsed.data.days.map((day) =>
      prisma.weeklyAvailability.upsert({
        where: { dayOfWeek: day.dayOfWeek },
        update: {
          enabled: day.enabled,
          startTime: day.startTime,
          endTime: day.endTime,
        },
        create: day,
      }),
    ),
  );

  const weekly = await prisma.weeklyAvailability.findMany({
    orderBy: { dayOfWeek: "asc" },
  });
  return NextResponse.json({ weekly });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = overrideSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid date override input." },
      { status: 400 },
    );
  }

  const d = parsed.data;
  if (!d.isBlocked && (!d.startTime || !d.endTime)) {
    return NextResponse.json(
      { error: "Open overrides require start and end times." },
      { status: 400 },
    );
  }

  const override = await prisma.dateOverride.upsert({
    where: { date: d.date },
    update: {
      isBlocked: d.isBlocked,
      startTime: d.isBlocked ? null : d.startTime || null,
      endTime: d.isBlocked ? null : d.endTime || null,
      note: d.note?.trim() || null,
    },
    create: {
      date: d.date,
      isBlocked: d.isBlocked,
      startTime: d.isBlocked ? null : d.startTime || null,
      endTime: d.isBlocked ? null : d.endTime || null,
      note: d.note?.trim() || null,
    },
  });

  return NextResponse.json({ override });
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Override id is required." }, { status: 400 });
  }

  await prisma.dateOverride.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
