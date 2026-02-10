import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LogoutButton from "./LogoutButton";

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
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Due Next (7 days)</h2>
              <span className="text-xs text-zinc-500">coming today</span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              <div className="rounded-lg border border-dashed border-zinc-200 p-3">
                No assignments yet.
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Overdue</h2>
              <span className="text-xs text-zinc-500">coming today</span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              <div className="rounded-lg border border-dashed border-zinc-200 p-3">
                Nothing overdue.
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Today’s tasks</h2>
              <span className="text-xs text-zinc-500">coming today</span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              <div className="rounded-lg border border-dashed border-zinc-200 p-3">
                Add classes and assignments to see your plan for today.
              </div>
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Classes</h2>
              <button
                className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                type="button"
              >
                + Add class
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              <div className="rounded-lg border border-dashed border-zinc-200 p-3">
                Example: CS101, Psych 201, Chem Lab
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Assignments</h2>
              <button
                className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                type="button"
              >
                + Add assignment
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              <div className="rounded-lg border border-dashed border-zinc-200 p-3">
                Fields: title, due date/time, class.
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
