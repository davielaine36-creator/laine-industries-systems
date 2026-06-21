import Link from "next/link";
import type { CommandLine } from "@/lib/attention";

// The signature Laine Local OS block: "here is what needs your attention today".
export function TodaysCommand({
  lines,
  focus,
}: {
  lines: CommandLine[];
  focus: string;
}) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-brand" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500">
          Today&apos;s Command
        </h2>
      </div>

      {lines.length === 0 ? (
        <p className="mt-4 text-lg font-medium text-stone-800">
          Nothing needs attention right now. You&apos;re ahead of it.
        </p>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {lines.map((line, i) => (
            <li key={i}>
              <Link
                href={line.href}
                className="group flex items-center gap-3 text-stone-800 hover:text-brand-dark"
              >
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-light/70 px-1.5 text-xs font-semibold text-brand-dark">
                  {line.count}
                </span>
                <span className="text-base font-medium group-hover:underline">
                  {line.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-5 border-t border-stone-100 pt-4 text-sm text-stone-500">
        {focus}
      </p>
    </section>
  );
}
