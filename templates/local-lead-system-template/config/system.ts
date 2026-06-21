// ----------------------------------------------------------------------------
// PRODUCT IDENTITY — Laine Industries Systems
// This is the *system* brand (constant across all client installs), separate
// from the *client* business in config/business.ts. The dashboard chrome wears
// this; the client's own name/branding wears config/business.ts.
// ----------------------------------------------------------------------------

export const system = {
  name: "Laine Local OS",
  subtitle: "Lead retention & follow-up for local service businesses.",
  vendor: "Laine Industries Systems",
  promise:
    "See every lead, every follow-up, and every missed opportunity before money slips away.",
} as const;
