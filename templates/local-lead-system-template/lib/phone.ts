/** Digits-only E.164-ish hrefs from a display phone. Briefs are US numbers. */
export function toTelHref(display: string): string {
  const digits = display.replace(/\D/g, "");
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export function toSmsHref(display: string): string {
  return toTelHref(display).replace(/^tel:/, "sms:");
}
