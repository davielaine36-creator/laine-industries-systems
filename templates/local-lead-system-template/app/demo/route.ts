import { NextResponse } from "next/server";
import { DEMO_COOKIE } from "@/lib/demo-mode";

// The single demo switch. GET /demo?enable=1 turns demo mode on (sets the
// cookie) and drops you into the dashboard; /demo?enable=0 turns it off.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const enable = url.searchParams.get("enable") !== "0";
  const dest = enable ? "/dashboard" : "/login";
  const res = NextResponse.redirect(new URL(dest, request.url));

  if (enable) {
    res.cookies.set(DEMO_COOKIE, "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      sameSite: "lax",
    });
  } else {
    res.cookies.delete(DEMO_COOKIE);
  }
  return res;
}
