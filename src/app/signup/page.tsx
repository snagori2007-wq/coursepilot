import Link from "next/link";
import SignupForm from "./SignupForm";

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
            Create your account to start tracking classes and assignments.
          </p>

          <SignupForm />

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
