# Setup & Deployment

End-to-end setup for the Local Business Lead Retention System. Phases follow the
MVP build order: website → Supabase → dashboard → n8n → AI → Sentry.

## Prerequisites

- Node.js 18.18+ and npm
- A Supabase project (free tier is fine)
- A Vercel account (for hosting)
- (Optional) an Anthropic API key for AI summaries
- (Optional) an n8n instance for automations
- (Optional) a Sentry project for error tracking

---

## 1. Install & configure

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` (see the comments in `.env.example`). At minimum you need
the three Supabase values and `NEXT_PUBLIC_BUSINESS_ID`.

---

## 2. Supabase (database + auth)

1. In the Supabase dashboard, open **SQL Editor** and run
   [`supabase/schema.sql`](../supabase/schema.sql). This creates the 7 tables
   (`businesses`, `leads`, `notes`, `tasks`, `testimonials`, `customers`,
   `monthly_reports`) and Row Level Security policies.
2. Create the owner login: **Authentication → Users → Add user** (email +
   password). Use the same email you'll put in the `businesses` row.
3. Run [`supabase/seed.sql`](../supabase/seed.sql) — but first edit
   `owner_email` to match the user from step 2. Copy the business `id` into
   `NEXT_PUBLIC_BUSINESS_ID`.
4. Grab your API keys from **Project Settings → API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only — used by the public lead route)

> **Why the service role key?** The public website is anonymous, but RLS locks
> the tables to the owner. The `/api/leads` route runs server-side with the
> service role to insert submissions, then the dashboard reads them back under
> RLS. Anonymous users never touch the tables directly.

---

## 3. Run locally

```bash
npm run dev
```

- Public site: <http://localhost:3000>
- Submit a test lead at `/request-quote`
- Owner dashboard: <http://localhost:3000/dashboard> (redirects to `/login`)

---

## 3b. Demo mode (zero setup)

Want to explore or show a prospect without any Supabase setup? Click **View
demo** on the login page — the whole app switches to realistic in-memory data
(no login, no database) via a cookie. **Exit** turns it off. No redeploy.

- Per-session: the in-app button (`/demo?enable=1` / `?enable=0`).
- Deploy-wide always-on demo site: set `NEXT_PUBLIC_DEMO_MODE=true`.
- Choose the demo business: `NEXT_PUBLIC_DEMO_BUSINESS=detailing|medspa|security|cleaning`.

## 4. AI summaries (optional)

Set `ANTHROPIC_API_KEY`. New leads get a summary, priority, recommended next
step, and a draft reply automatically. The model is configurable via
`ANTHROPIC_MODEL` (default `claude-haiku-4-5` — fast and inexpensive for short
per-lead summaries; switch to `claude-opus-4-8` for the highest quality).

If the key is unset, leads still save — the AI fields are just left empty, and
you can regenerate later via the `/api/ai/summary` route.

---

## 5. n8n automations (optional)

Import/build the five workflows described in
[`docs/n8n-workflows.md`](./n8n-workflows.md): new-lead notification, daily
follow-up reminder, stale-lead warning, review-request reminder, and the monthly
report. Point n8n's Supabase credential at your project (service role key).

---

## 6. Sentry (optional)

Set `NEXT_PUBLIC_SENTRY_DSN` (and, for source maps, `SENTRY_ORG` /
`SENTRY_PROJECT` / `SENTRY_AUTH_TOKEN`). If the DSN is empty, Sentry is fully
disabled — the app builds and runs without it.

---

## 7. Deploy to Vercel

1. Push this project to a Git repo and **Import** it in Vercel.
2. Add every variable from `.env.local` to **Project → Settings → Environment
   Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to your production URL.
4. Deploy. Vercel auto-detects Next.js — no extra config needed.

### Pre-deploy check

```bash
npm run typecheck
npm run build
```

> Tip: deploy a separate **demo** Vercel project with `NEXT_PUBLIC_DEMO_MODE=true`
> and dummy Supabase values — an always-on sales demo that touches no real data.

---

## Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| Lead form returns 500 | `SUPABASE_SERVICE_ROLE_KEY` or `NEXT_PUBLIC_BUSINESS_ID` missing |
| Dashboard shows no leads | Logged-in email ≠ `businesses.owner_email` (RLS hides rows) |
| Redirected to /login in a loop | Supabase URL/anon key wrong, or no user created |
| AI fields always empty | `ANTHROPIC_API_KEY` unset, or the model name is invalid |
