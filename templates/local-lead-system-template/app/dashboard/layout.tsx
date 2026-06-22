import Link from "next/link";
import { system } from "@/config/system";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ModeTabs } from "@/components/ModeTabs";
import { TierTabs } from "@/components/TierTabs";
import { LaineMarkIcon } from "@/components/LaineMarkIcon";
import { getBusiness, getOwnerEmail, isDemoMode } from "@/lib/queries";
import { getTier } from "@/lib/tier";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const demo = isDemoMode();
  const tier = getTier();
  const [business, email] = await Promise.all([getBusiness(), getOwnerEmail()]);

  return (
    <div className="min-h-screen bg-app">
      {/* Top bar — system chrome + client name + Live/Demo + Core/Growth. */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <LaineMarkIcon size={42} />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-ink">
                {business?.business_name ?? "Your Business"}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-faint">
                {system.name}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3 text-sm">
            <ModeTabs demo={demo} />
            <TierTabs tier={tier} />
            {!demo && (
              <span className="hidden text-muted md:inline">{email}</span>
            )}
            {!demo && (
              <form action="/auth/signout" method="post">
                <button className="text-muted hover:text-ink">
                  Sign out
                </button>
              </form>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl gap-8 px-4 py-6 md:flex">
        <aside className="md:w-52 md:flex-shrink-0">
          <Sidebar tier={tier} />
        </aside>
        <main className="min-w-0 flex-1 pt-4 md:pt-0">{children}</main>
      </div>
    </div>
  );
}
