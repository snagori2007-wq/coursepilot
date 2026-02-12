import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-zinc-50 text-zinc-900">
      <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-zinc-900" aria-hidden />
          <div className="text-lg font-semibold">CoursePilot</div>
        </div>
        <nav className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Sign up
          </Link>
        </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 pb-16 pt-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              All your classes and assignments in one place.
            </h1>
            <p className="text-lg leading-7 text-zinc-700">
              CoursePilot helps college students stop missing deadlines by keeping
              every class and assignment organized, and telling you what to work
              on today.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800"
              >
                Get started
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50"
              >
                View dashboard (demo)
              </Link>
            </div>
            <p className="text-sm text-zinc-500">
              MVP: manual entry, due next/overdue/today, reminders later.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200/70 bg-white/80 p-6 shadow-[var(--shadow)] backdrop-blur">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Today</div>
                <div className="text-xs text-zinc-500">Auto‑sorted</div>
              </div>
              <div className="space-y-2">
                <div className="rounded-xl border border-zinc-200 p-4">
                  <div className="text-sm font-semibold">Chemistry Lab</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Pre‑lab questions · Due today 11:59 PM
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 p-4">
                  <div className="text-sm font-semibold">Psychology 101</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Reading notes · Due tomorrow 9:00 AM
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 p-4">
                  <div className="text-sm font-semibold">History</div>
                  <div className="mt-1 text-sm text-zinc-600">
                    Essay outline · Due in 3 days
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-zinc-200/70 bg-white/80 p-5 shadow-sm">
            <div className="text-sm font-semibold">Due Next</div>
            <p className="mt-2 text-sm text-zinc-600">
              See what’s due in the next 7 days.
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200/70 bg-white/80 p-5 shadow-sm">
            <div className="text-sm font-semibold">Overdue</div>
            <p className="mt-2 text-sm text-zinc-600">
              A clear list of anything late.
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200/70 bg-white/80 p-5 shadow-sm">
            <div className="text-sm font-semibold">Today’s tasks</div>
            <p className="mt-2 text-sm text-zinc-600">
              The next best actions, sorted by urgency.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 pb-10 text-sm text-zinc-500">
        © {new Date().getFullYear()} CoursePilot
      </footer>
    </div>
  );
}
