# Local Lead System Template

A reusable **v1 Local Business Lead Retention System** — a small-business "lead
command center," not a giant CRM. Capture leads from a website form, store them
in Supabase, manage them in an owner dashboard, and drive follow-ups + monthly
reports with n8n. Built to be cloned and rebranded per client.

> Part of Laine Industries Systems. This is the reusable template; each client
> is a customized deployment of it.

## Stack

- **Next.js** (App Router, TypeScript, Tailwind) — public site + owner dashboard
- **Supabase** — Postgres database, Auth, Row Level Security
- **Vercel** — hosting
- **n8n** — automations (reminders, reports) — see `docs/n8n-workflows.md`
- **Anthropic (Claude)** — AI lead summaries via a server route
- **Sentry** — error tracking (optional, no-op without a DSN)

## What it does (the user flow)

1. A visitor submits the quote form on the public site.
2. `/api/leads` saves the lead to Supabase, generates an **AI summary**
   (summary, priority, recommended next step, draft reply), and creates a
   follow-up task.
3. The lead appears in the owner dashboard, marked **New**.
4. The owner updates status, adds notes, and sets a follow-up date.
5. **n8n** sends new-lead notifications, daily follow-up reminders, stale-lead
   warnings, review-request reminders, and a monthly report.
6. **Sentry** watches for application errors.

## The 5 parts

Public website · Lead capture form · Admin dashboard · Follow-up/reminder
automation (n8n) · Monthly report.

## Pages

**Public:** `/` · `/services` · `/about` · `/contact` · `/request-quote`
**Dashboard (auth):** `/dashboard` · `/dashboard/leads` · `/dashboard/leads/[id]`
· `/dashboard/tasks` · `/dashboard/reports` · `/settings`

## Database (5 tables)

`businesses` · `leads` · `notes` · `tasks` · `testimonials` — full schema with
RLS in [`supabase/schema.sql`](./supabase/schema.sql).

**Lead statuses:** `new` → `contacted` → `estimate_sent` → `booked` →
`completed` · `lost` · `follow_up_later`.

## Quick start

```bash
npm install
cp .env.example .env.local      # fill in Supabase + business id
# run supabase/schema.sql and supabase/seed.sql in Supabase
npm run dev
```

Full instructions: **[`docs/setup.md`](./docs/setup.md)**.
Rebranding for a new client: **[`docs/customization.md`](./docs/customization.md)**.
Automations: **[`docs/n8n-workflows.md`](./docs/n8n-workflows.md)**.

## Project structure

```
app/                      Next.js App Router
  page.tsx, services/, about/, contact/, request-quote/   public site
  login/                  owner auth (Supabase email/password)
  dashboard/              overview, leads, leads/[id], tasks, reports
  settings/               account + business info
  api/leads/              public lead intake (+ AI summary, follow-up task)
  api/ai/summary/         regenerate a lead's AI summary (auth)
  auth/signout/           sign out
components/               UI, site chrome, QuoteForm, dashboard widgets
config/business.ts        ← per-client branding/copy/services/colors
lib/                      supabase clients, types, ai helper, utils
supabase/                 schema.sql + seed.sql
docs/                     setup, customization, n8n-workflows
```

## v1 scope

**Included:** website, lead form, lead database, owner dashboard, status
tracking, notes, follow-up dates, review tracker, monthly report, basic AI
summary + draft reply, Sentry.

**Not included (by design):** SMS, payment processing, complex booking, two-way
email inbox, full CRM replacement, ads/SEO, custom mobile app.

## Notes

- AI is intentionally a small, useful moment — not the whole product. Leads
  always save even if the AI step is skipped (no API key) or fails.
- Public submissions go through a server route using the Supabase service-role
  key; the owner's data is isolated by RLS keyed on their login email.
