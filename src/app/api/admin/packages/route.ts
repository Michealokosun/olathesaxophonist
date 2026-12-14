import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

const createPackageSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(500),
  priceLabel: z.string().trim().max(40).nullable().optional(),
  durationMinutes: z.number().int().min(10).max(720),
  features: z.array(z.string().trim().min(1).max(200)).optional(),
  active: z.boolean().optional(),
});

const updatePackageSchema = createPackageSchema.partial().extend({
  id: z.string().min(1),
});

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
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

  const parsed = createPackageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid package details." },
      { status: 400 },
    );
  }

  const count = await prisma.gigPackage.count();
  const code = String(count + 1).padStart(2, "0");
  const slug = `${toSlug(parsed.data.name)}-${Date.now().toString(36).slice(-4)}`;

  const created = await prisma.gigPackage.create({
    data: {
      slug,
      code,
      name: parsed.data.name,
      description: parsed.data.description,
      priceLabel: parsed.data.priceLabel?.trim() || null,
      durationMinutes: parsed.data.durationMinutes,
      features: parsed.data.features ?? [],
      active: parsed.data.active ?? true,
      sortOrder: count + 1,
    },
  });

  return NextResponse.json({ package: created }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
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

  const parsed = updatePackageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid package update." },
      { status: 400 },
    );
  }

  const { id, ...fields } = parsed.data;
  const updated = await prisma.gigPackage.update({
    where: { id },
    data: {
      ...(fields.name !== undefined ? { name: fields.name } : {}),
      ...(fields.description !== undefined
        ? { description: fields.description }
        : {}),
      ...(fields.priceLabel !== undefined
        ? { priceLabel: fields.priceLabel?.trim() || null }
        : {}),
      ...(fields.durationMinutes !== undefined
        ? { durationMinutes: fields.durationMinutes }
        : {}),
      ...(fields.features !== undefined ? { features: fields.features } : {}),
      ...(fields.active !== undefined ? { active: fields.active } : {}),
    },
  });

  return NextResponse.json({ package: updated });
}
