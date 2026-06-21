import Link from "next/link";
import { redirect } from "next/navigation";
import { business } from "@/config/business";
import { createClient } from "@/lib/supabase/server";
import { login } from "./actions";

// Owner login. Supabase email/password auth. On success the server action
// redirects to the dashboard (or the original protected path).
export default async function LoginPage({
  searchParams,
}: {
  searchParams: { redirect?: string; error?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <Link href="/" className="text-lg font-bold text-slate-900">
          {business.name}
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-slate-900">Owner Login</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to your lead dashboard.
        </p>

        <form action={login} className="mt-6 space-y-4">
          <input
            type="hidden"
            name="redirect"
            value={searchParams.redirect ?? "/dashboard"}
          />
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>

          {searchParams.error && (
            <p className="text-sm text-red-600">{searchParams.error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
