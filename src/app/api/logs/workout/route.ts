import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "../../../../lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "30");

  const logs = await prisma.workoutLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: limit,
  });

  return NextResponse.json({ logs });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { date, type, duration, notes } = await req.json();

  if (!date || !type || duration === undefined) {
    return NextResponse.json({ error: "Date, type, and duration are required" }, { status: 400 });
  }

  const log = await prisma.workoutLog.upsert({
    where: { userId_date: { userId: session.user.id, date } },
    update: { type, duration: parseInt(duration), notes: notes ?? null },
    create: {
      userId: session.user.id,
      date,
      type,
      duration: parseInt(duration),
      notes: notes ?? null,
    },
  });

  return NextResponse.json({ log }, { status: 201 });
}
