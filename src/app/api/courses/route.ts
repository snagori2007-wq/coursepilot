import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/guard";
import { getPrisma } from "@/lib/db";

export const runtime = "nodejs";

const CreateSchema = z.object({
  name: z.string().trim().min(1).max(80),
  color: z.string().trim().min(1).max(32).optional(),
});

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const prisma = getPrisma();
  const courses = await prisma.course.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, color: true, createdAt: true },
  });

  return NextResponse.json({ ok: true, courses });
}

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const data = CreateSchema.parse(body);

    const prisma = getPrisma();
    const course = await prisma.course.create({
      data: {
        userId: user.id,
        name: data.name,
        color: data.color,
      },
      select: { id: true, name: true, color: true, createdAt: true },
    });

    return NextResponse.json({ ok: true, course });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Create course failed";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
