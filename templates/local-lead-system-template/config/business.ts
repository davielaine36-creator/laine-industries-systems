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
  name: "K Electric Huntsville Inc",
  tagline: "Residential, multi-family, and commercial electrical work in Huntsville.",
  phone: "(256) 527-5682",
  phoneTel: "+12565275682",
  email: "kelectrichsv@gmail.com",
  city: "Huntsville",
  serviceArea: "Huntsville, AL",
  address: {
    street: "2464 Highway 72 East",
    city: "Huntsville",
    region: "AL",
    postalCode: "35811",
    source: "brief",
  },
  hours: "Monday–Friday 7:00–3:30",
  hoursSpec: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "15:30",
  },
  people: [
    { name: "Greg Koger", role: "Founder" },
    { name: "Cole Koger", role: "Master Electrician" },
  ],
  colors: {
    brand: "234 179 8",
    brandDark: "202 138 4",
    brandLight: "64 48 12",
  },
  services: [
    {
      title: "Residential wiring & upgrades",
      description: "Wiring and electrical upgrades for homes.",
    },
    {
      title: "Multi-family",
      description: "Electrical work for multi-family properties.",
    },
    {
      title: "Commercial",
      description: "Electrical work for commercial properties.",
    },
    {
      title: "Parking-lot & sign lighting",
      description: "Lighting for parking lots and signs.",
    },
    {
      title: "Underground",
      description: "Underground electrical work.",
    },
    {
      title: "Pool electrical",
      description: "Electrical work for pools.",
    },
  ],
  about:
    "K Electric Huntsville Inc is a Huntsville electrician. Greg Koger is the founder; Cole Koger is a Master Electrician. The shop is at 2464 Highway 72 East, Huntsville, AL 35811. Hours in the brief: Monday–Friday 7:00–3:30.",
  heroLine:
    "Call K Electric — a Huntsville electrician with a phone field on the estimate form.",
  ctaPrimary: "Call (256) 527-5682",
  ctaSecondary: "Request estimate",
  before: {
    summary:
      "The current Weebly site is missing click-to-call, and the form is weak — no phone field — so a homeowner on a phone has extra steps to reach the shop.",
    url: "https://www.kelectrichsv.com/",
  },
  after: {
    summary:
      "This PREVIEW one-pager puts tap-to-call (and text) in reach, and the estimate form requires a phone number so the shop can call back.",
  },
  proof: {
    rating: 4.4,
    count: 29,
    source: "Birdeye (Google-labeled)",
    showStars: true,
  },
  extraProof: ["BBB A+ (from investigator brief)"],
  notes: [],
  seoTitle: "K Electric Huntsville Inc | Electrician in Huntsville, AL",
  seoDescription:
    "PREVIEW concept for K Electric Huntsville Inc — electrician in Huntsville, AL. Call (256) 527-5682 or request an estimate. Not a live client site.",
};
