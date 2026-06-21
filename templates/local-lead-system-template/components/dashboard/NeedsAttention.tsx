import Link from "next/link";

// Needs Attention — the calm 3–4 item list that answers "what should I handle
// today?". Pure presentational: counts are computed on the dashboard from the
// existing attention helpers. Items with a zero count are hidden so the owner
// only sees what's live.
export interface AttentionItem {
  label: string;
  count: number;
  href: string;
}

export function NeedsAttention({ items }: { items: AttentionItem[] }) {
  const live = items.filter((i) => i.count > 0);

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
        Needs Attention
      </h2>

      {live.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-muted">
          You&apos;re all caught up — nothing needs attention right now.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {live.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="flex items-center justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-brand"
            >
              <span className="text-sm font-medium text-ink">{item.label}</span>
              <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-brand-light/70 px-2 text-sm font-semibold text-brand-dark">
                {item.count}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
