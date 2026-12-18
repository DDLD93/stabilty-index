import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdminSession, getAuditAdminUserId } from "@/lib/adminSession";
import { Prisma } from "@prisma/client";
import { pillarScoresSchema } from "@/lib/snapshotSchema";

const listSchema = z.object({
  take: z.coerce.number().int().min(1).max(50).default(20),
  cycleId: z.string().optional(),
});

const upsertSchema = z.object({
  id: z.string().optional(),
  cycleId: z.string().nullable().optional(),
  period: z.string().min(3).max(60),
  overallScore: z.number().min(0).max(10),
  overallNarrative: z.string().min(1).max(2000),
  pillarScores: pillarScoresSchema,
  stateSpotlightContent: z.unknown().optional(),
  institutionSpotlightContent: z.unknown().optional(),
  streetPulseSpotlightContent: z.unknown().optional(),
  sourcesReferences: z.unknown().optional(),
  publicSentimentSummary: z.unknown(),
});

export async function GET(req: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const parsed = listSchema.safeParse({
    take: url.searchParams.get("take") ?? undefined,
    cycleId: url.searchParams.get("cycleId") ?? undefined,
  });
  if (!parsed.success) return NextResponse.json({ error: "Invalid query." }, { status: 400 });

  const items = await db.snapshot.findMany({
    take: parsed.data.take,
    where: parsed.data.cycleId ? { cycleId: parsed.data.cycleId } : undefined,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      period: true,
      overallScore: true,
      publishedAt: true,
      isLocked: true,
      createdAt: true,
      cycleId: true,
      cycle: { select: { monthYear: true } },
    },
  });
  const itemsWithCycle = items.map(({ cycle, ...rest }) => ({
    ...rest,
    cycleMonthYear: cycle?.monthYear ?? null,
  }));

  return NextResponse.json({ items: itemsWithCycle });
}

export async function POST(req: Request) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const adminUserId = await getAuditAdminUserId(session);

  const json = await req.json().catch(() => null);
  const parsed = upsertSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid snapshot payload.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const emptyStateSpotlight = { state: "", score: 0, keyPointsHtml: "" };
  const stateSpotlightContent =
    data.stateSpotlightContent !== undefined
      ? data.stateSpotlightContent
      : emptyStateSpotlight;

  if (data.id) {
    const existing = await db.snapshot.findUnique({ where: { id: data.id }, select: { isLocked: true } });
    if (!existing) return NextResponse.json({ error: "Not found." }, { status: 404 });
    if (existing.isLocked) return NextResponse.json({ error: "Snapshot is locked." }, { status: 409 });

    const cycleLink: Pick<Prisma.SnapshotUpdateInput, "cycle"> =
      data.cycleId === undefined
        ? {}
        : data.cycleId === null
          ? { cycle: { disconnect: true } }
          : { cycle: { connect: { id: data.cycleId } } };

    const updated = await db.snapshot.update({
      where: { id: data.id },
      data: {
        period: data.period,
        overallScore: data.overallScore,
        overallNarrative: data.overallNarrative,
        pillarScores: data.pillarScores as Prisma.InputJsonValue,
        stateSpotlightContent: stateSpotlightContent as Prisma.InputJsonValue,
        ...(data.institutionSpotlightContent !== undefined
          ? { institutionSpotlightContent: data.institutionSpotlightContent as Prisma.InputJsonValue }
          : {}),
        ...(data.streetPulseSpotlightContent !== undefined
          ? { streetPulseSpotlightContent: data.streetPulseSpotlightContent as Prisma.InputJsonValue }
          : {}),
        ...(data.sourcesReferences !== undefined
          ? { sourcesReferences: data.sourcesReferences as Prisma.InputJsonValue }
          : {}),
        publicSentimentSummary: data.publicSentimentSummary as Prisma.InputJsonValue,
        ...cycleLink,
      },
    });

    await db.auditLog.create({
      data: {
        ...(adminUserId ? { adminUserId } : {}),
        action: "AdminUpdateSnapshot",
        metadata: { snapshotId: updated.id },
      },
    });

    return NextResponse.json({ snapshot: updated });
  }

  const createCycleLink: Pick<Prisma.SnapshotCreateInput, "cycle"> =
    data.cycleId && data.cycleId.length ? { cycle: { connect: { id: data.cycleId } } } : {};

  const created = await db.snapshot.create({
    data: {
      period: data.period,
      overallScore: data.overallScore,
      overallNarrative: data.overallNarrative,
      pillarScores: data.pillarScores as Prisma.InputJsonValue,
      stateSpotlightContent: stateSpotlightContent as Prisma.InputJsonValue,
      ...(data.institutionSpotlightContent !== undefined
        ? { institutionSpotlightContent: data.institutionSpotlightContent as Prisma.InputJsonValue }
        : {}),
      ...(data.streetPulseSpotlightContent !== undefined
        ? { streetPulseSpotlightContent: data.streetPulseSpotlightContent as Prisma.InputJsonValue }
        : {}),
      ...(data.sourcesReferences !== undefined
        ? { sourcesReferences: data.sourcesReferences as Prisma.InputJsonValue }
        : {}),
      publicSentimentSummary: data.publicSentimentSummary as Prisma.InputJsonValue,
      ...createCycleLink,
    },
  });

  await db.auditLog.create({
    data: {
      ...(adminUserId ? { adminUserId } : {}),
      action: "AdminCreateSnapshotDraft",
      metadata: { snapshotId: created.id },
    },
  });

  return NextResponse.json({ snapshot: created });
}

