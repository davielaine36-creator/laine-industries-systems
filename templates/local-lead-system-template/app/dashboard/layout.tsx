import Link from "next/link";
import { system } from "@/config/system";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { DemoToggle } from "@/components/DemoToggle";
import { TierTabs } from "@/components/TierTabs";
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
    <div className="min-h-screen bg-stone-50">
      {/* Top bar — Laine Local OS chrome + the active client's name + Core/Growth. */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/dashboard" className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-stone-900">
              {business?.business_name ?? "Your Business"}
            </span>
            <span className="text-[11px] uppercase tracking-wider text-stone-400">
              {system.name}
            </span>
          </Link>

          <div className="flex items-center gap-3 text-sm">
            <TierTabs tier={tier} />
            <DemoToggle active={demo} />
            {!demo && (
              <span className="hidden text-stone-500 md:inline">{email}</span>
            )}
            {!demo && (
              <form action="/auth/signout" method="post">
                <button className="text-stone-600 hover:text-stone-900">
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
