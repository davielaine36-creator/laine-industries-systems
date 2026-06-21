// ----------------------------------------------------------------------------
// PRODUCT IDENTITY — Laine Industries Systems
// The *system* brand (constant across all client installs), separate from the
// *client* business in config/business.ts.
//
// Laine Local OS ships in two tiers. The dashboard has a Core ⇄ Growth tab so
// you can show a prospect both levels; see lib/tier.ts + components/TierTabs.tsx.
// ----------------------------------------------------------------------------

export const system = {
  name: "Laine Local OS",
  subtitle: "Lead retention & follow-up for local service businesses.",
  vendor: "Laine Industries Systems",
  promise:
    "See every lead, every follow-up, and every missed opportunity before money slips away.",
} as const;

export type Tier = "core" | "growth";

export interface TierConfig {
  key: Tier;
  name: string;
  subtitle: string;
  promise: string;
  priceSetup: string;
  priceMonthly: string;
  includes: string[];
}

export const tiers: Record<Tier, TierConfig> = {
  core: {
    key: "core",
    name: "Laine Local OS Core",
    subtitle:
      "Lead capture, follow-up tracking, and review management for local businesses.",
    promise:
      "We make your business look more professional and make sure leads stop falling through the cracks.",
    priceSetup: "$2,000 setup",
    priceMonthly: "$150/month",
    includes: [
      "Website refresh",
      "Lead capture form",
      "Lead dashboard",
      "Follow-up tracker",
      "Customer notes",
      "Review request tracker",
      "Basic reports",
      "Basic AI lead summary",
      "Monthly maintenance",
    ],
  },
  growth: {
    key: "growth",
    name: "Laine Local OS Growth",
    subtitle:
      "AI-powered follow-up, reporting, SEO direction, and recurring growth tasks.",
    promise:
      "We help your business capture more leads, follow up faster, earn more reviews, and improve local visibility over time.",
    priceSetup: "$4,000–$7,500 setup",
    priceMonthly: "$300–$750/month",
    includes: [
      "Everything in Core",
      "Advanced AI lead summaries",
      "AI suggested replies",
      "Lost lead recovery",
      "Recurring owner tasks (weekly / monthly / quarterly)",
      "Monthly AI insight report",
      "Google Search Console planning",
      "SEO content calendar",
      "Review growth system",
      "Service page recommendations",
      "Quarterly optimization checklist",
    ],
  },
};
