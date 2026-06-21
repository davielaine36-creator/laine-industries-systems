import Link from "next/link";
import { redirect } from "next/navigation";
import { business } from "@/config/business";
import { system } from "@/config/system";
import { isDemoMode } from "@/lib/demo-mode";
import { createClient } from "@/lib/supabase/server";
import { DemoToggle } from "@/components/DemoToggle";
import { login } from "./actions";

// Owner login. Supabase email/password auth. On success the server action
// redirects to the dashboard (or the original protected path).
export default async function LoginPage({
  searchParams,
}: {
  searchParams: { redirect?: string; error?: string };
}) {
  if (isDemoMode()) redirect("/dashboard");

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-lg font-bold text-stone-900">
            {business.name}
          </span>
          <span className="text-[11px] uppercase tracking-wider text-stone-400">
            {system.name}
          </span>
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-stone-900">Owner Login</h1>
        <p className="mt-1 text-sm text-stone-500">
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
              className="block text-sm font-medium text-stone-700"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-stone-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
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

        <div className="mt-6 flex items-center justify-center border-t border-stone-100 pt-4">
          <DemoToggle active={false} />
        </div>
      </div>
    </div>
  );
}
