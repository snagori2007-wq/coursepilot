import { getSession } from "@/lib/session";

export async function requireUser() {
  const session = await getSession();
  if (!session.user) return null;
  return session.user;
}
