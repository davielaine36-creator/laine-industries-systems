"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The Live <-> Demo switch. "Live" = your real Supabase data (login required).
// "Demo" = sample data, no login. Mirrors TierTabs (Core/Growth) styling so the
// two segmented controls read as a pair.
export function ModeTabs({ demo }: { demo: boolean }) {
  const pathname = usePathname();
  const next = encodeURIComponent(pathname || "/");

  const tab = (enable: 0 | 1, label: string, active: boolean) => (
    <Link
      href={`/demo?enable=${enable}&next=${next}`}
      aria-current={active ? "true" : undefined}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
        active ? "bg-surface2 text-ink shadow-sm" : "text-muted hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <div className="inline-flex items-center gap-0.5 rounded-full border border-line bg-app p-0.5">
      {tab(0, "Live", !demo)}
      {tab(1, "Demo", demo)}
    </div>
  );
}
