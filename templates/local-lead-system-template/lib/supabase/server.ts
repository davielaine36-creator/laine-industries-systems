import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

// Server Supabase client (anon key + user session from cookies). Use in Server
// Components, Server Actions, and Route Handlers that act as the logged-in user.
// RLS applies, so the owner only ever reads/writes their own business's rows.
export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // `setAll` called from a Server Component — safe to ignore when
            // middleware is refreshing the session (it sets the cookies there).
          }
        },
      },
    },
  );
}

// Service-role client. Bypasses RLS — use ONLY in trusted server code (e.g. the
// public lead-intake route). Never expose the service-role key to the browser.
export function createServiceRoleClient() {
  const { createClient: createSupabaseClient } =
    require("@supabase/supabase-js") as typeof import("@supabase/supabase-js");

  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
