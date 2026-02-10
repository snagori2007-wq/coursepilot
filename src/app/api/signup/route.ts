import { NextResponse } from "next/server";

export const runtime = "nodejs";
import { z } from "zod";
import { createUser } from "@/lib/auth";
import { getSession } from "@/lib/session";

const Schema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
});

function maskDbUrl(url: string) {
  const trimmed = url.trim();
  const redacted = trimmed.replace(
    /(postgres(?:ql)?:\/\/)([^@\/:]+)(?::[^@]*)?@/i,
    "$1<user>:<pass>@"
  );
  // keep only a short prefix for debugging
  return redacted.replace(/[^\x20-\x7E]/g, "?").slice(0, 60);
}

export async function POST(req: Request) {
  const rawDbUrl = process.env.DATABASE_URL ?? "";
  const trimmed = rawDbUrl.trim();
  const debug = {
    dbUrlPrefix: maskDbUrl(rawDbUrl),
    dbUrlStartsWithPostgres:
      trimmed.startsWith("postgresql://") || trimmed.startsWith("postgres://"),
    dbUrlStartsWithPsql: trimmed.toLowerCase().startsWith("psql"),
  };

  try {
    const body = await req.json();
    const { email, password } = Schema.parse(body);

    const user = await createUser(email, password);

    const session = await getSession();
    session.user = { id: user.id, email: user.email };
    await session.save();

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    // Unique constraint, validation, etc.
    const msg = err instanceof Error ? err.message : "Signup failed";
    return NextResponse.json({ ok: false, error: msg, debug }, { status: 400 });
  }
}
