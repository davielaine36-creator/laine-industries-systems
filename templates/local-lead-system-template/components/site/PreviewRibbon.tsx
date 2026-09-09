import { vendor, websiteRescue } from "@/config/rescue";

export function PreviewRibbon() {
  return (
    <div
      role="note"
      className="sticky top-0 z-40 border-b border-amber-500/40 bg-amber-400 text-[13px] font-medium leading-snug text-stone-950"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p>
          <span className="font-bold uppercase tracking-wide">Preview</span>
          {" · "}
          mock / concept — not a live finished client site, not an affiliation
          or hire.
        </p>
        <p className="text-stone-800">
          {websiteRescue.name} starting point: {websiteRescue.line}. {vendor.name}.
        </p>
      </div>
    </div>
  );
}
