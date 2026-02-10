import bcrypt from "bcryptjs";
import { getPrisma } from "./db";

export async function createUser(emailRaw: string, password: string) {
  const email = emailRaw.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 12);

  const prisma = getPrisma();
  return prisma.user.create({
    data: {
      email,
      passwordHash,
    },
    select: { id: true, email: true },
  });
}

export async function verifyUser(emailRaw: string, password: string) {
  const email = emailRaw.trim().toLowerCase();
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, email: true, passwordHash: true },
  });
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  return { id: user.id, email: user.email };
}
