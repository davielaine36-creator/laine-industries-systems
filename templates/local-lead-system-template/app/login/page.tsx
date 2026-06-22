import Link from "next/link";
import { redirect } from "next/navigation";
import { business } from "@/config/business";
import { system } from "@/config/system";
import { isDemoMode } from "@/lib/demo-mode";
import { createClient } from "@/lib/supabase/server";
import { ModeTabs } from "@/components/ModeTabs";
import { LaineMarkIcon } from "@/components/LaineMarkIcon";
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
    <div className="flex min-h-screen items-center justify-center bg-surface2 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-sm">
        <Link
          href="/"
          className="flex flex-col items-center text-center leading-tight"
        >
          <LaineMarkIcon size={72} glow className="mb-4" />
          <span className="text-lg font-bold text-ink">{business.name}</span>
          <span className="text-[11px] uppercase tracking-wider text-faint">
            {system.name}
          </span>
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-ink">Owner Login</h1>
        <p className="mt-1 text-sm text-muted">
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
              className="block text-sm font-medium text-ink"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-ink"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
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

        <div className="mt-6 flex flex-col items-center gap-2 border-t border-line pt-4">
          <span className="text-xs text-faint">Just exploring?</span>
          <ModeTabs demo={false} />
        </div>
      </div>
    </div>
  );
}
