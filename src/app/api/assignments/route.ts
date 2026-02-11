import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/guard";
import { getPrisma } from "@/lib/db";

export const runtime = "nodejs";

const CreateSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().trim().min(1).max(140),
  dueDate: z.string().min(1), // ISO
});

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const prisma = getPrisma();
  const assignments = await prisma.assignment.findMany({
    where: { userId: user.id },
    orderBy: { dueDate: "asc" },
    select: {
      id: true,
      title: true,
      dueDate: true,
      status: true,
      createdAt: true,
      course: { select: { id: true, name: true, color: true } },
    },
  });

  return NextResponse.json({ ok: true, assignments });
}

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const data = CreateSchema.parse(body);

    const due = new Date(data.dueDate);
    if (Number.isNaN(due.getTime())) {
      return NextResponse.json({ ok: false, error: "Invalid dueDate" }, { status: 400 });
    }

    const prisma = getPrisma();

    // ensure course belongs to user
    const course = await prisma.course.findFirst({
      where: { id: data.courseId, userId: user.id },
      select: { id: true },
    });
    if (!course) {
      return NextResponse.json({ ok: false, error: "Invalid course" }, { status: 400 });
    }

    const assignment = await prisma.assignment.create({
      data: {
        userId: user.id,
        courseId: data.courseId,
        title: data.title,
        dueDate: due,
      },
      select: {
        id: true,
        title: true,
        dueDate: true,
        status: true,
        createdAt: true,
        course: { select: { id: true, name: true, color: true } },
      },
    });

    return NextResponse.json({ ok: true, assignment });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Create assignment failed";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
