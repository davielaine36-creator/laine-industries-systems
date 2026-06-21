import { cookies } from "next/headers";

// Demo mode can be turned on two ways:
//   1. A deploy-wide default: NEXT_PUBLIC_DEMO_MODE=true (always-on demo site).
//   2. A per-session toggle: the `lid_demo` cookie, flipped by ONE button that
//      hits /demo?enable=1 (on) or /demo?enable=0 (off). No redeploy needed.
// Either one puts the whole system on in-memory demo data (see lib/demo.ts).

export const DEMO_COOKIE = "lid_demo";

// Server-only (reads the request cookie). Safe to call from Server Components,
// route handlers, and server actions.
export function isDemoMode(): boolean {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return true;
  try {
    return cookies().get(DEMO_COOKIE)?.value === "1";
  } catch {
    return false;
  }
}
