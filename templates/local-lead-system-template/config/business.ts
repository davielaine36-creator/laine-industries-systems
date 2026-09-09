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
  name: "ACW Electric LLC",
  tagline: "Residential and commercial electrical work in the Huntsville area.",
  phone: "(256) 429-9114",
  phoneTel: "+12564299114",
  email: "acwelectric.office@gmail.com",
  city: "Huntsville",
  serviceArea: "Huntsville, AL",
  address: {
    street: "3054 Leeman Ferry Rd SW",
    city: "Huntsville",
    region: "AL",
    postalCode: "",
    source: "directory",
  },
  hours: null,
  hoursSpec: null,
  people: [],
  colors: {
    brand: "96 165 250",
    brandDark: "59 130 246",
    brandLight: "30 58 95",
  },
  services: [
    {
      title: "Residential & commercial",
      description: "Electrical work for homes and commercial properties.",
    },
    {
      title: "Panels",
      description: "Electrical panel work.",
    },
    {
      title: "LED",
      description: "LED lighting work.",
    },
    {
      title: "Generators",
      description: "Generator electrical work.",
    },
    {
      title: "Hot tubs",
      description: "Electrical work for hot tubs.",
    },
    {
      title: "New construction",
      description: "Electrical work for new construction.",
    },
    {
      title: "Marine / dock",
      description: "Marine and dock electrical work.",
    },
    {
      title: "Veteran-owned",
      description: "Veteran-owned electrical contractor (from the brief).",
    },
  ],
  about:
    "ACW Electric LLC is a veteran-owned electrician serving residential and commercial work in the Huntsville area.",
  heroLine:
    "A clearer Huntsville electrician page — spelled correctly, with a callable number.",
  ctaPrimary: "Call (256) 429-9114",
  ctaSecondary: "Free estimate",
  before: {
    summary:
      "The current WordPress/Bootstrap site reads dated. Public title/schema still show “Just another WordPress site” and the misspelling “Hunsville,” which weakens trust on a first visit.",
    url: "https://www.acwelectrichuntsville.com/",
  },
  after: {
    summary:
      "This PREVIEW uses Huntsville spelled correctly, a real page title, tap-to-call, and LocalBusiness JSON-LD built only from verified brief fields — no place_id.",
  },
  proof: {
    rating: 4.6,
    count: 19,
    source: "Birdeye",
    showStars: true,
  },
  extraProof: [],
  notes: [
    "Street line 3054 Leeman Ferry Rd SW is directory-sourced in the brief — not a Google Places verification. Omitted from JSON-LD.",
  ],
  seoTitle: "ACW Electric LLC | Electrician in Huntsville, AL",
  seoDescription:
    "PREVIEW concept for ACW Electric LLC — electrician in Huntsville, AL. Call (256) 429-9114 or request a free estimate. Not a live client site.",
};
