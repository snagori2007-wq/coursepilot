import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-14">
        <Link href="/" className="text-sm font-semibold text-zinc-700">
          ← Back
        </Link>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold">Sign up</h1>
          <p className="mt-2 text-sm text-zinc-600">
            UI scaffold only (no auth wired yet).
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="you@school.edu"
                type="email"
                name="email"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="••••••••"
                type="password"
                name="password"
                autoComplete="new-password"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-sm text-zinc-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-zinc-900">
              Log in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
