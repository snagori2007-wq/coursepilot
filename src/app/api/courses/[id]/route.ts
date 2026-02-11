import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/guard";
import { getPrisma } from "@/lib/db";

export const runtime = "nodejs";

const UpdateSchema = z.object({
  name: z.string().trim().min(1).max(80).optional(),
  color: z.string().trim().min(1).max(32).nullable().optional(),
});

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;
  try {
    const body = await req.json();
    const data = UpdateSchema.parse(body);

    const prisma = getPrisma();
    const course = await prisma.course.update({
      where: { id, userId: user.id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.color !== undefined ? { color: data.color } : {}),
      },
      select: { id: true, name: true, color: true, createdAt: true },
    });

    return NextResponse.json({ ok: true, course });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Update course failed";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;

  const prisma = getPrisma();
  // Cascades will remove assignments for the course.
  await prisma.course.delete({
    where: { id, userId: user.id },
  });

  return NextResponse.json({ ok: true });
}
