import Link from "next/link";
import { business } from "@/config/business";
import { toTelHref } from "@/lib/phone";
import { MobileNav } from "@/components/site/MobileNav";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#estimate", label: "Estimate" },
];

export function SiteNav() {
  return (
    <header className="sticky top-[52px] z-30 border-b border-line bg-app/95 backdrop-blur sm:top-[44px]">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="min-w-0 text-base font-bold leading-tight text-ink sm:text-lg">
          {business.name}
        </Link>
        <div className="hidden items-center gap-6 sm:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={toTelHref(business.phone)}
            className="inline-flex min-h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-stone-950 hover:bg-brand-dark"
          >
            Call
          </a>
        </div>
        <div className="flex items-center gap-3 sm:hidden">
          <a
            href={toTelHref(business.phone)}
            className="inline-flex min-h-10 items-center rounded-lg bg-brand px-3 text-sm font-semibold text-stone-950"
          >
            Call
          </a>
          <MobileNav links={links} />
        </div>
      </nav>
    </header>
  );
}
