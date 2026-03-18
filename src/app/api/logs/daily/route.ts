import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "../../../../lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "90");

  const logs = await prisma.dailyLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: limit,
  });

  return NextResponse.json({ logs });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { date, caloriesConsumed, waterIntake, steps, workout, notes } = body;

  if (!date) return NextResponse.json({ error: "Date is required" }, { status: 400 });

  const log = await prisma.dailyLog.upsert({
    where: {
      userId_date: {
        userId: session.user.id,
        date: date,
      },
    },
    update: {
      ...(caloriesConsumed !== undefined && { caloriesConsumed }),
      ...(waterIntake !== undefined && { waterIntake }),
      ...(steps !== undefined && { steps }),
      ...(workout !== undefined && { workout }),
      ...(notes !== undefined && { notes }),
    },
    create: {
      userId: session.user.id,
      date,
      caloriesConsumed: caloriesConsumed ?? 0,
      waterIntake: waterIntake ?? 0,
      steps: steps ?? 0,
      workout: workout ?? null,
      notes: notes ?? null,
    },
  });

  return NextResponse.json({ log }, { status: 201 });
}
