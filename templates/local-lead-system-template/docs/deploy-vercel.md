# Deploy to Vercel

The app lives in a **subfolder** of the repo, so the one setting people miss is
**Root Directory**. Two ways to ship it:

- **Live** — connected to the `laine-local-os` Supabase project (real leads).
- **Demo-only** — a shareable, no-login, no-database demo (great for sales).

---

## A. Live deploy (connected to Supabase)

1. **vercel.com → Add New → Project → Import Git Repository** → pick
   `davielaine36-creator/laine-industries-systems` (authorize GitHub if asked).
   Choose the branch (`claude/laine-industries-systems-setup-ehyo5g`, or `main`
   once merged).

2. **Set Root Directory** → click **Edit** → enter
   `templates/local-lead-system-template`. ⚠️ Required — the app is in a
   subfolder. Framework auto-detects as **Next.js**.

3. **Environment Variables** — add:

   | Key | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://plrpvvlmgsbfwjxdoakk.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *(your anon key — Supabase → Settings → API, or `.env.local`)* |
   | `SUPABASE_SERVICE_ROLE_KEY` | *(service_role secret — Supabase → Settings → API)* |
   | `NEXT_PUBLIC_BUSINESS_ID` | `00000000-0000-0000-0000-000000000001` |
   | `NEXT_PUBLIC_SITE_URL` | *(your Vercel URL, set after first deploy)* |
   | `ANTHROPIC_API_KEY` | *(optional — enables AI summaries)* |
   | `ANTHROPIC_MODEL` | `claude-haiku-4-5` |
   | `NEXT_PUBLIC_DEMO_BUSINESS` | `detailing` |

4. **Deploy.**

5. **Create your login** — Supabase → Authentication → Users → Add user →
   `davielaine.36@gmail.com` + a password. (RLS matches that email to the seeded
   business.)

6. Set `NEXT_PUBLIC_SITE_URL` to the assigned Vercel URL and redeploy (optional,
   for correct links in emails).

The public site works immediately. The dashboard works after step 5. The public
quote form needs `SUPABASE_SERVICE_ROLE_KEY`. The in-app **View demo** button
still works regardless.

---

## B. Demo-only deploy (shareable, zero setup)

Same import + Root Directory as above, but set:

| Key | Value |
|---|---|
| `NEXT_PUBLIC_DEMO_MODE` | `true` |
| `NEXT_PUBLIC_DEMO_BUSINESS` | `detailing` (or `medspa` / `security` / `cleaning`) |

In demo mode the app never touches Supabase, so the other env vars are optional.
The whole system runs on sample data with the Core ⇄ Growth tabs — a clean link
to send a prospect.

---

## Notes

- Build command / output are auto-detected (Next.js). No `vercel.json` needed.
- Pushing to the connected branch triggers redeploys (Vercel Git integration).
- For a separate per-client install, repeat with that client's Supabase project
  + `NEXT_PUBLIC_BUSINESS_ID` (see `docs/customization.md`).
