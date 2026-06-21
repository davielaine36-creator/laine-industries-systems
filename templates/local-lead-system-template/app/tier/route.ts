import { NextResponse } from "next/server";
import { TIER_COOKIE } from "@/lib/tier";

// Switches the active product tier (Core ⇄ Growth) and returns to where you were.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const set = url.searchParams.get("set") === "growth" ? "growth" : "core";
  const next = url.searchParams.get("next") || "/dashboard";

  // Only allow same-origin internal paths for the redirect target.
  const safeNext = next.startsWith("/") ? next : "/dashboard";

  const res = NextResponse.redirect(new URL(safeNext, request.url));
  res.cookies.set(TIER_COOKIE, set, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: "lax",
  });
  return res;
}
