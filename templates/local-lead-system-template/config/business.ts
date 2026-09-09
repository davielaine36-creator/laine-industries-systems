// ----------------------------------------------------------------------------
// PER-CLIENT CUSTOMIZATION — Website Rescue PREVIEW
// Investigator brief only. Do not invent ratings, addresses, emails, or claims.
// ----------------------------------------------------------------------------

export interface ServiceItem {
  title: string;
  description: string;
}

export interface Person {
  name: string;
  role: string;
}

export interface PostalAddress {
  street: string;
  city: string;
  region: string;
  postalCode: string;
  /** "brief" = verified enough for on-page + JSON-LD. "directory" = cite only. */
  source: "brief" | "directory";
}

export interface ReviewProof {
  rating: number;
  count: number;
  /** Honest source label, e.g. "Birdeye (Google-labeled)". */
  source: string;
  showStars: boolean;
}

export interface HoursSpec {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface BeforeAfter {
  summary: string;
  url?: string | null;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  phone: string;
  /** E.164 for tel:/sms: */
  phoneTel: string;
  email: string | null;
  city: string;
  serviceArea: string;
  address: PostalAddress | null;
  hours: string | null;
  hoursSpec: HoursSpec | null;
  people: Person[];
  colors: {
    brand: string;
    brandDark: string;
    brandLight: string;
  };
  services: ServiceItem[];
  about: string;
  heroLine: string;
  ctaPrimary: string;
  ctaSecondary: string | null;
  before: BeforeAfter;
  after: BeforeAfter;
  proof: ReviewProof | null;
  extraProof: string[];
  notes: string[];
  seoTitle: string;
  seoDescription: string;
}

export const business: BusinessConfig = {
  name: "A-1 Electric Company Inc",
  tagline: "Electrician serving the Madison / Huntsville area.",
  phone: "(256) 325-5284",
  phoneTel: "+12563255284",
  email: null,
  city: "Madison / Huntsville",
  serviceArea: "Madison / Huntsville, AL",
  address: null,
  hours: null,
  hoursSpec: null,
  people: [{ name: "Terry Farris", role: "President" }],
  colors: {
    brand: "251 146 60",
    brandDark: "234 88 12",
    brandLight: "67 32 10",
  },
  services: [
    {
      title: "Electrical work",
      description: "Electrical contractor serving the Madison / Huntsville area.",
    },
  ],
  about:
    "A-1 Electric Company Inc serves the Madison / Huntsville area. President: Terry Farris. Street address is omitted — the brief has conflicting, unverified lines.",
  heroLine:
    "Call A-1 Electric Company Inc — their own named page, not a mis-linked directory site.",
  ctaPrimary: "Call (256) 325-5284",
  ctaSecondary: null,
  before: {
    summary:
      "No owned website in the brief. Some directories mis-link an unrelated a1electric.com. That site is not this company and is not linked here.",
    url: null,
  },
  after: {
    summary:
      "This PREVIEW is a named one-pager for A-1 Electric Company Inc (Madison / Huntsville) with tap-to-call for (256) 325-5284 — so the shop is findable as itself.",
  },
  proof: null,
  extraProof: [
    "BestPros directory snippets appear in the brief. No verified star rating is included.",
    "BBB is not accredited (from the brief). No BBB seal or grade is shown.",
  ],
  notes: [
    "Street address omitted: brief lists conflicting unverified lines (7009 Wall Triana vs 107 Castle Dr).",
  ],
  seoTitle: "A-1 Electric Company Inc | Electrician in Madison / Huntsville, AL",
  seoDescription:
    "PREVIEW concept for A-1 Electric Company Inc — electrician in the Madison / Huntsville area. Call (256) 325-5284. Not a live client site.",
};
