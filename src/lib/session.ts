import { getIronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";

export type SessionUser = {
  id: string;
  email: string;
};

export type SessionData = {
  user?: SessionUser;
};

const sessionOptions: SessionOptions = {
  cookieName: "coursepilot",
  password:
    process.env.SESSION_SECRET ??
    // dev fallback: MUST be overridden in production
    "dev-dev-dev-dev-dev-dev-dev-dev-dev-dev-dev-dev-dev-dev-dev-dev",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    httpOnly: true,
    path: "/",
  },
};

export async function getSession() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  return session;
}
