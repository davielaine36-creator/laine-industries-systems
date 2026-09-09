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
  name: "Bowman Electric Inc",
  tagline: "Lean residential electrical work in Huntsville.",
  phone: "(256) 880-3061",
  phoneTel: "+12568803061",
  email: null,
  city: "Huntsville",
  serviceArea: "Huntsville, AL",
  address: {
    street: "14038 Camden Cir SE",
    city: "Huntsville",
    region: "AL",
    postalCode: "35803",
    source: "brief",
  },
  hours: null,
  hoursSpec: null,
  people: [{ name: "Thomas Bowman", role: "Named in brief" }],
  colors: {
    brand: "52 211 153",
    brandDark: "16 185 129",
    brandLight: "6 78 59",
  },
  services: [
    {
      title: "Residential electrical",
      description: "Lean residential electrical work.",
    },
  ],
  about:
    "Bowman Electric Inc is a Huntsville electrician. Thomas Bowman. Address in the brief: 14038 Camden Cir SE, Huntsville, AL 35803. Lean residential work.",
  heroLine: "A simple place to call Bowman Electric — Huntsville residential electrical.",
  ctaPrimary: "Call (256) 880-3061",
  ctaSecondary: null,
  before: {
    summary:
      "No owned website in the brief. The Google Business Profile is reportedly unclaimed, so people looking online do not get a clear, callable page for this shop.",
    url: null,
  },
  after: {
    summary:
      "This PREVIEW is a lean one-pager: name, residential focus, address from the brief, and a sticky tap-to-call / text bar for (256) 880-3061.",
  },
  proof: {
    rating: 5.0,
    count: 10,
    source: "Google (directory-mirrored — not a Places verification)",
    showStars: true,
  },
  extraProof: [],
  notes: [],
  seoTitle: "Bowman Electric Inc | Residential Electrician in Huntsville, AL",
  seoDescription:
    "PREVIEW concept for Bowman Electric Inc — lean residential electrician in Huntsville, AL. Call (256) 880-3061. Not a live client site.",
};
