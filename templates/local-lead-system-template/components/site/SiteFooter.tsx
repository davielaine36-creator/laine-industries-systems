import { business } from "@/config/business";
import { vendor, websiteRescue } from "@/config/rescue";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface2 pb-28">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-muted">
        <p className="font-medium text-ink">{business.name}</p>
        <p className="mt-1">
          {business.serviceArea} · {business.phone}
          {business.email ? ` · ${business.email}` : ""}
        </p>
        <p className="mt-6 text-xs uppercase tracking-[0.18em] text-faint">
          A {vendor.name} PREVIEW
        </p>
        <p className="mt-2 max-w-2xl text-sm">
          Prepared by {vendor.founder}, {vendor.name}. Mock / concept — not a live
          finished client site and not an affiliation. {websiteRescue.name}{" "}
          starting point: {websiteRescue.line}. {websiteRescue.startingPoint}
        </p>
        <p className="mt-3 text-xs text-faint">
          {vendor.email} · {vendor.site}
        </p>
      </div>
    </footer>
  );
}
