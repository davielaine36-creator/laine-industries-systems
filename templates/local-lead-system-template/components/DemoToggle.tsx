import Link from "next/link";

// The one button that switches the whole system in/out of Demo Mode.
export function DemoToggle({ active }: { active: boolean }) {
  if (active) {
    return (
      <Link
        href="/demo?enable=0"
        className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Demo mode · Exit
      </Link>
    );
  }
  return (
    <Link
      href="/demo?enable=1"
      className="inline-flex items-center rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-medium text-stone-600 hover:border-brand hover:text-brand"
    >
      View demo
    </Link>
  );
}
