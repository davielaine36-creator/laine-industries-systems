"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Tier } from "@/config/system";

const coreItems = [
  { href: "/dashboard", label: "Dashboard", exact: true },
  { href: "/dashboard/leads", label: "Leads" },
  { href: "/dashboard/follow-ups", label: "Follow-Ups" },
  { href: "/dashboard/customers", label: "Customers" },
  { href: "/dashboard/reviews", label: "Reviews" },
  { href: "/dashboard/reports", label: "Reports" },
];

// Growth-tier sections — only shown when the Growth tab is active.
const growthItems = [
  { href: "/dashboard/growth/insights", label: "Insights" },
  { href: "/dashboard/growth/tasks", label: "Growth Tasks" },
  { href: "/dashboard/growth/recovery", label: "Lead Recovery" },
  { href: "/dashboard/growth/seo", label: "SEO" },
];

const settingsItem = { href: "/dashboard/settings", label: "Settings" };

export function Sidebar({ tier }: { tier: Tier }) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact
      ? pathname === href
      : pathname === href || pathname.startsWith(href + "/");

  const NavLink = ({
    href,
    label,
    exact,
  }: {
    href: string;
    label: string;
    exact?: boolean;
  }) => {
    const active = isActive(href, exact);
    return (
      <Link
        href={href}
        className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          active
            ? "bg-brand-light/60 text-brand-dark"
            : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col md:gap-0.5 md:overflow-visible">
      {coreItems.map((i) => (
        <NavLink key={i.href} {...i} />
      ))}

      {tier === "growth" && (
        <>
          <p className="mt-3 hidden px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-stone-400 md:block">
            Growth
          </p>
          {growthItems.map((i) => (
            <NavLink key={i.href} {...i} />
          ))}
        </>
      )}

      <div className="hidden md:mt-3 md:block">
        <NavLink {...settingsItem} />
      </div>
      {/* Settings stays reachable on mobile too (horizontal scroll). */}
      <div className="md:hidden">
        <NavLink {...settingsItem} />
      </div>
    </nav>
  );
}
