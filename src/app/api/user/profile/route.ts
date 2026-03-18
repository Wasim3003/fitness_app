import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "../../../../lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      age: true,
      gender: true,
      height: true,
      weight: true,
      activityLevel: true,
      goalType: true,
      onboarded: true,
      createdAt: true,
    },
  });

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json({ user });
}

export async function PUT(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { name, age, gender, height, weight, activityLevel, goalType } = body;

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      ...(name !== undefined && { name }),
      ...(age !== undefined && { age: parseInt(age) }),
      ...(gender !== undefined && { gender }),
      ...(height !== undefined && { height: parseFloat(height) }),
      ...(weight !== undefined && { weight: parseFloat(weight) }),
      ...(activityLevel !== undefined && { activityLevel }),
      ...(goalType !== undefined && { goalType }),
    },
    select: {
      id: true, name: true, email: true, age: true, gender: true,
      height: true, weight: true, activityLevel: true, goalType: true, onboarded: true,
    },
  });

  return NextResponse.json({ user });
}
