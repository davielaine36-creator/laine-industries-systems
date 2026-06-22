import Link from "next/link";
import { business } from "@/config/business";
import { ButtonLink } from "@/components/ui/Button";
import { MobileNav } from "@/components/site/MobileNav";
import { LaineMarkIcon } from "@/components/LaineMarkIcon";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="relative border-b border-line">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <LaineMarkIcon size={30} />
          <span className="text-lg font-bold text-ink">{business.name}</span>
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
        </div>
        <div className="flex items-center gap-3">
          <ButtonLink href="/request-quote" className="hidden sm:inline-flex">
            Request a Quote
          </ButtonLink>
          <MobileNav links={links} />
        </div>
      </nav>
    </header>
  );
}
