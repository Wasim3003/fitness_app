import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "../../../../lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit") || "90");

  const logs = await prisma.weightLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: limit,
  });

  return NextResponse.json({ logs });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { date, weight } = await req.json();

  if (!date || weight === undefined) {
    return NextResponse.json({ error: "Date and weight are required" }, { status: 400 });
  }

  const log = await prisma.weightLog.upsert({
    where: { userId_date: { userId: session.user.id, date } },
    update: { weight: parseFloat(weight) },
    create: { userId: session.user.id, date, weight: parseFloat(weight) },
  });

  // Also update user's current weight
  await prisma.user.update({
    where: { id: session.user.id },
    data: { weight: parseFloat(weight) },
  });

  return NextResponse.json({ log }, { status: 201 });
}
