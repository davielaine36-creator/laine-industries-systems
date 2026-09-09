import { business } from "@/config/business";
import { toSmsHref, toTelHref } from "@/lib/phone";

export function StickyCallBar() {
  const tel = toTelHref(business.phone);
  const sms = toSmsHref(business.phone);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="mx-auto flex max-w-5xl gap-2 px-3 py-2.5">
        <a
          href={tel}
          className="flex min-h-12 flex-1 items-center justify-center rounded-lg bg-brand px-3 text-sm font-semibold text-stone-950 hover:bg-brand-dark"
        >
          Call {business.phone}
        </a>
        <a
          href={sms}
          className="flex min-h-12 items-center justify-center rounded-lg border border-line bg-surface2 px-4 text-sm font-semibold text-ink hover:border-brand"
        >
          Text
        </a>
        {business.ctaSecondary ? (
          <a
            href="#estimate"
            className="flex min-h-12 items-center justify-center rounded-lg border border-line bg-surface2 px-3 text-sm font-semibold text-ink hover:border-brand"
          >
            {business.ctaSecondary}
          </a>
        ) : null}
      </div>
    </div>
  );
}
