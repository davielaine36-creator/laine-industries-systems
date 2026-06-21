# Laine Local OS

**Lead retention & follow-up for local service businesses.** A calm, premium,
dashboard-first operating system — not a giant CRM. It helps a small business
*see every lead, every follow-up, and every missed opportunity before money
slips away.*

Built as a reusable **Laine Industries Systems** template: clone it, rebrand it
in one config file, and install it for many local clients.

> The system brand is **Laine Local OS** (`config/system.ts`); the client's own
> business identity lives in `config/business.ts`.

## What makes it different — action-based, not data-based

A normal CRM says "here are all your contacts." Laine Local OS says **"here are
the 4 people you need to follow up with today."** Every screen answers one of:
*what needs attention? who needs follow-up? what's at risk? what's next?*

Two signature features on the home dashboard:

- **Today's Command** — the few things to act on now, plus a recommended focus.
- **Potential Revenue at Risk** ("Lost Money View") — estimated $ tied up in
  open/overdue leads that could slip away.

## Stack

Next.js (App Router, TS, Tailwind) · Supabase (DB, Auth, RLS) · Vercel ·
n8n (automations) · Anthropic Claude (AI summaries) · Sentry (errors) · GitHub.

## The flow

1. Visitor submits the quote form → `/api/leads` saves the lead, generates an
   **AI summary** (summary, priority, next step, draft reply), creates a
   follow-up task.
2. Lead appears in the dashboard, marked **New**.
3. Owner updates status, adds notes, sets follow-up dates.
4. **n8n** sends new-lead notifications, follow-up reminders, stale-lead
   warnings, review-request reminders, and a monthly report.
5. **Sentry** watches for errors.

## Navigation

**Dashboard** · **Leads** · **Follow-Ups** · **Customers** · **Reviews** ·
**Reports** · **Settings** — all behind owner auth, in a calm sidebar shell.

**Public site:** `/` · `/services` · `/about` · `/contact` · `/request-quote`.

## Database (7 tables)

`businesses` · `leads` · `notes` · `tasks` · `testimonials` · `customers` ·
`monthly_reports` — full schema + Row Level Security in
[`supabase/schema.sql`](./supabase/schema.sql).

**Lead statuses:** New → Contacted → Estimate Sent → Booked → Completed · Lost ·
Follow Up Later.

## Two tiers — one tab

Laine Local OS ships in two levels, and the dashboard has a **Core ⇄ Growth
tab** (top bar) so you can show a prospect both:

- **Core** — *$2,000 setup + $150/mo.* Lead capture, follow-up tracking,
  reviews, basic reports + AI summary. Sell this first.
- **Growth** — *$4,000–$7,500 setup + $300–$750/mo.* Everything in Core plus
  Insights (monthly AI insight + action plan), Growth Tasks (recurring
  weekly/monthly/quarterly rhythm), Lead Recovery, and SEO direction.

Switching the tab flips the cookie (`lib/tier.ts`), adds the Growth nav +
sections, and gates Growth pages on Core with an upgrade panel. Full positioning
and pricing in **`/docs/product-tiers.md`**; build sequence in **`/docs/roadmap.md`**.

## Demo Mode — one button

Click **View demo** (on the login page, dashboard top bar, or Settings) and the
entire system switches to realistic in-memory sample data — **no login, no
database, no redeploy**. It's a cookie toggle; **Exit** turns it off. Pick the
demo business with `NEXT_PUBLIC_DEMO_BUSINESS` (`detailing`, `medspa`,
`security`, `cleaning`), or force demo deploy-wide with `NEXT_PUBLIC_DEMO_MODE=true`.
Great for closing clients without touching real data.

## Quick start

```bash
npm install
cp .env.example .env.local      # fill in Supabase + business id (or just demo)
# run supabase/schema.sql and supabase/seed.sql in Supabase
npm run dev                     # then click "View demo" to explore instantly
```

Full setup: **[`docs/setup.md`](./docs/setup.md)** · Rebrand for a client:
**[`docs/customization.md`](./docs/customization.md)** · Automations:
**[`docs/n8n-workflows.md`](./docs/n8n-workflows.md)** · Install checklist:
**`/operations/client-install-checklist.md`** (repo root).

## Project structure

```
app/
  page.tsx, services/, about/, contact/, request-quote/   public site
  login/                  owner auth (Supabase email/password)
  demo/                   the one-click demo toggle (route)
  dashboard/              shell + Dashboard, Leads, Follow-Ups, Customers,
                          Reviews, Reports, Settings
  api/leads/              public lead intake (+ AI summary, follow-up task)
  api/ai/summary/         regenerate a lead's AI summary (auth)
components/               UI, site chrome, QuoteForm, dashboard widgets,
                          TodaysCommand, Sidebar, DemoToggle
config/business.ts        ← per-client branding/copy/services/colors
config/system.ts          ← product identity (Laine Local OS)
lib/                      supabase clients, queries (demo/live), attention
                          logic, demo data, ai helper, types, utils
supabase/                 schema.sql + seed.sql
docs/                     setup, customization, n8n-workflows
```

## v1 scope

**Included:** website, lead form, lead database, action-first dashboard, status
tracking, notes, follow-up system, customers, review tracker, monthly report,
AI summary + draft reply, demo mode, Sentry.

**Not included (by design):** SMS, payment processing, complex booking, two-way
email inbox, full CRM, ads/SEO, custom mobile app, multi-tenant billing.

## Notes

- AI is a small, useful moment — not the main character. Leads always save even
  if the AI step is skipped (no key) or fails.
- Public submissions go through a server route using the Supabase service-role
  key; owner data is isolated by RLS keyed on the login email.
- Structured AI output uses a forced tool call (works across `@anthropic-ai/sdk`
  versions), not the newer `output_config` param.
