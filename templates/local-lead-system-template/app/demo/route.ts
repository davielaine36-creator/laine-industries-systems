import { NextResponse } from "next/server";
import { DEMO_COOKIE } from "@/lib/demo-mode";

// The Live <-> Demo switch. /demo?enable=1 turns demo on, ?enable=0 turns it
// off. Returns to `next` if given, else a sensible default.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const enable = url.searchParams.get("enable") !== "0";
  const next = url.searchParams.get("next");

  const dest =
    next && next.startsWith("/") ? next : enable ? "/dashboard" : "/login";

  const res = NextResponse.redirect(new URL(dest, request.url));
  if (enable) {
    res.cookies.set(DEMO_COOKIE, "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });
  } else {
    res.cookies.delete(DEMO_COOKIE);
  }
  return res;
}
