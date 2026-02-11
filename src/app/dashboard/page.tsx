import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LogoutButton from "./LogoutButton";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const session = await getSession();
  if (!session.user) redirect("/login");

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-zinc-900" aria-hidden />
          <div>
            <div className="text-sm font-semibold">CoursePilot</div>
            <div className="text-xs text-zinc-500">Signed in as {session.user.email}</div>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Home
          </Link>
          <LogoutButton />
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 pb-16">
        <DashboardClient />
      </main>
    </div>
  );
}
