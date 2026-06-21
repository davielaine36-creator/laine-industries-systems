"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Tier } from "@/config/system";

// The Core ⇄ Growth tab. Switches the whole dashboard between product levels so
// you can show a prospect both. Returns to the current page after switching.
export function TierTabs({ tier }: { tier: Tier }) {
  const pathname = usePathname();
  const next = encodeURIComponent(pathname || "/dashboard");

  const tab = (key: Tier, label: string) => {
    const active = tier === key;
    return (
      <Link
        href={`/tier?set=${key}&next=${next}`}
        // /tier is a route handler that sets the tier cookie. Disable prefetch so
        // Next.js doesn't flip the tier on its own when the link is in view.
        prefetch={false}
        aria-current={active ? "true" : undefined}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
          active ? "bg-surface2 text-ink shadow-sm" : "text-muted hover:text-ink"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="inline-flex items-center gap-0.5 rounded-full border border-line bg-app p-0.5">
      {tab("core", "Core")}
      {tab("growth", "Growth")}
    </div>
  );
}
