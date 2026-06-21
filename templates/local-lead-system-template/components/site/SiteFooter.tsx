import Link from "next/link";
import { business } from "@/config/business";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface2">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-ink">{business.name}</p>
          <p>
            {business.city} · {business.phone} · {business.email}
          </p>
        </div>
        <div className="flex gap-4">
          <Link href="/request-quote" className="hover:text-ink">
            Request a Quote
          </Link>
          <Link href="/login" className="hover:text-ink">
            Owner Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
