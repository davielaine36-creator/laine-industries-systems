// LaineMarkIcon — the Laine HQ world/brain mark as a reusable circular icon.
// Small in page headers (top-left), large as the login hero. Same asset the
// bottom-right text signature refers to; here it's the visible icon.
export function LaineMarkIcon({
  size = 28,
  className = "",
  glow = false,
}: {
  size?: number;
  className?: string;
  glow?: boolean;
}) {
  return (
    <img
      src="/laine-hq-mark.png"
      alt="Laine HQ"
      width={size}
      height={size}
      className={`shrink-0 rounded-full ${
        glow ? "shadow-[0_0_24px_rgba(245,200,120,0.25)]" : ""
      } ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
