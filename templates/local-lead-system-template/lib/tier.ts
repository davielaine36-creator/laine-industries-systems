import { cookies } from "next/headers";
import type { Tier } from "@/config/system";

// The active product tier is a per-session cookie, flipped by the Core ⇄ Growth
// tab (see components/TierTabs.tsx → /tier route). Defaults to Core. This drives
// which features/nav/sections the dashboard shows, so you can demo both levels.

export const TIER_COOKIE = "lid_tier";

// Server-only (reads the request cookie).
export function getTier(): Tier {
  try {
    return cookies().get(TIER_COOKIE)?.value === "growth" ? "growth" : "core";
  } catch {
    return "core";
  }
}
