import { NextResponse } from "next/server";

export const runtime = "nodejs";
import { z } from "zod";
import { verifyUser } from "@/lib/auth";
import { getSession } from "@/lib/session";

const Schema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(72),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = Schema.parse(body);

    const user = await verifyUser(email, password);
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const session = await getSession();
    session.user = { id: user.id, email: user.email };
    await session.save();

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Login failed";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
