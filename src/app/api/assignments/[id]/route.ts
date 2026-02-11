import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/guard";
import { getPrisma } from "@/lib/db";

export const runtime = "nodejs";

const UpdateSchema = z.object({
  title: z.string().trim().min(1).max(140).optional(),
  dueDate: z.string().min(1).optional(),
  status: z.enum(["not_started", "completed"]).optional(),
  courseId: z.string().min(1).optional(),
});

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;

  try {
    const body = await req.json();
    const data = UpdateSchema.parse(body);

    const prisma = getPrisma();

    let due: Date | undefined = undefined;
    if (data.dueDate !== undefined) {
      due = new Date(data.dueDate);
      if (Number.isNaN(due.getTime())) {
        return NextResponse.json({ ok: false, error: "Invalid dueDate" }, { status: 400 });
      }
    }

    if (data.courseId !== undefined) {
      const course = await prisma.course.findFirst({
        where: { id: data.courseId, userId: user.id },
        select: { id: true },
      });
      if (!course) {
        return NextResponse.json({ ok: false, error: "Invalid course" }, { status: 400 });
      }
    }

    const assignment = await prisma.assignment.update({
      where: { id, userId: user.id },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.courseId !== undefined ? { courseId: data.courseId } : {}),
        ...(due !== undefined ? { dueDate: due } : {}),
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
    const msg = err instanceof Error ? err.message : "Update assignment failed";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;
  const prisma = getPrisma();
  await prisma.assignment.delete({ where: { id, userId: user.id } });
  return NextResponse.json({ ok: true });
}
