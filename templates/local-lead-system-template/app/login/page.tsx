import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { system } from "@/config/system";
import { isDemoMode } from "@/lib/demo-mode";
import { createClient } from "@/lib/supabase/server";
import { ModeTabs } from "@/components/ModeTabs";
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
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-app px-4">
      {/* Command-center login backdrop: faded grid + slow primary aura. */}
      <div className="login-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="login-aura pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-sm">
        {/* Identity block: Laine HQ hero mark, then product title + subtitle. */}
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/" aria-label="Laine HQ" className="mb-4 inline-flex">
            <Image
              src="/brand/laine-hero.png"
              alt="Laine HQ"
              width={150}
              height={150}
              priority
              draggable={false}
              className="h-[150px] w-[150px] select-none"
            />
          </Link>
          <span className="text-base font-semibold uppercase tracking-[0.18em] text-ink">
            {system.name}
          </span>
          <span className="mt-1 text-[11px] uppercase tracking-[0.22em] text-faint">
            {system.subtitle}
          </span>
        </div>

        <h1 className="text-xl font-semibold text-ink">Owner Login</h1>
        <p className="mt-1 text-sm text-muted">Sign in to your lead dashboard.</p>

        <form action={login} className="mt-6 space-y-4">
          <input
            type="hidden"
            name="redirect"
            value={searchParams.redirect ?? "/dashboard"}
          />
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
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
