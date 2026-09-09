// LaineSystemMark — the quiet parent-system signature in the bottom-right of
// every page, matched to the Solenne HQ / Laine HQ treatment: mono, uppercase,
// wide tracking, very low opacity, no box/border. Always the PARENT mark
// (Laine HQ / A Laine Industries System), never the product name.
export function LaineSystemMark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-20 right-4 z-20 hidden select-none text-left leading-tight sm:block"
    >
      <div className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted/40">
        Laine HQ
      </div>
      <div className="font-mono text-[7px] uppercase tracking-[0.22em] text-muted/30">
        A Laine Industries System
      </div>
    </div>
  );
}
