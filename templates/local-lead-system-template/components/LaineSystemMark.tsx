// LaineSystemMark — the parent-system signature shown quietly in the bottom-right
// of every page. This is the corner version of the Laine HQ hero mark: tiny,
// low-opacity, letter-spaced — a manufacturer's mark, not a banner.
//
// IMPORTANT: this is always the PARENT ecosystem mark (LAINE HQ / A LAINE
// INDUSTRIES SYSTEM), never the product name (Laine Local OS). The product name
// belongs in the header; this signature represents Laine Industries ownership.
//
// pointer-events-none guarantees it can never intercept clicks/taps on buttons,
// nav, forms, or tables underneath it.
export function LaineSystemMark() {
  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-40 select-none opacity-50 sm:bottom-4 sm:right-5 sm:opacity-60">
      <div className="flex items-center gap-2">
        <img
          src="/laine-hq-mark.png"
          alt=""
          aria-hidden="true"
          width={26}
          height={26}
          loading="lazy"
          className="h-5 w-5 rounded-full sm:h-[26px] sm:w-[26px]"
        />
        <div className="flex flex-col leading-tight">
          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#d9d4c7] sm:text-[10px]">
            Laine HQ
          </span>
          <span className="text-[7px] uppercase tracking-[0.2em] text-[#9a9486] sm:text-[8px]">
            A Laine Industries System
          </span>
        </div>
      </div>
    </div>
  );
}
