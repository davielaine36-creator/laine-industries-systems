# Customizing for a New Client

This template is built to be **cloned and rebranded per client**. The goal is a
repeatable install, not a one-off site.

## The 3-step rebrand

### 1. Branding & copy — `config/business.ts`

This single file drives the public site:

- `name`, `tagline`, `phone`, `email`, `city`
- `colors` — brand/brandDark/brandLight as `"R G B"` strings (these feed the
  Tailwind `brand-*` utilities via CSS variables)
- `services` — the cards on Home/Services and the dropdown on the quote form
- `about` — the About page copy

No rebuild logic needed — colors are injected as CSS variables in
`app/layout.tsx`.

### 2. The business record — Supabase

Each client gets one row in `businesses`. Insert it (see `supabase/seed.sql` for
the shape), then set that row's `id` as `NEXT_PUBLIC_BUSINESS_ID` for the
deployment. The owner's login email must equal `businesses.owner_email`, or RLS
will hide their data.

### 3. Environment & deploy

Each client = one Vercel project + one set of env vars (their Supabase keys,
their `NEXT_PUBLIC_BUSINESS_ID`, optionally their own Anthropic/Sentry keys).
Logo/colors/services from step 1, business row from step 2.

---

## What each client gets

- Their website copy, colors, and services
- Their Supabase `business_id` (data isolation via RLS)
- Their owner dashboard (leads, tasks, reports)
- Their n8n automations (notifications, reminders, monthly report)

## Architecture recap

```
Website form → /api/leads → Supabase (leads) → Owner dashboard (Vercel)
                                  │
                                  └→ n8n (reminders / reports) → owner email
Sentry watches the app for errors.
```

## v1 boundaries (intentionally out of scope)

SMS, payment processing, complex booking, two-way email inbox, full CRM
replacement, ads/SEO campaigns, custom mobile app. Keep v1 simple; these are
upsells, not v1 scope.

## Where things live

| You want to change… | Edit… |
| --- | --- |
| Client branding, services, copy, colors | `config/business.ts` |
| Product name / "Laine Local OS" identity | `config/system.ts` |
| Lead statuses / task types | `lib/types.ts` (+ the `check` constraints in `supabase/schema.sql`) |
| Attention rules (overdue, at-risk, Today's Command) | `lib/attention.ts` |
| AI prompt / model | `lib/ai.ts` (model via `ANTHROPIC_MODEL`) |
| Demo data / demo businesses | `lib/demo.ts` |
| How screens read data (demo vs live) | `lib/queries.ts` |
| Public form fields | `components/QuoteForm.tsx` + `app/api/leads/route.ts` |
| Dashboard cards / Today's Command / Revenue at Risk | `app/dashboard/page.tsx`, `components/dashboard/TodaysCommand.tsx` |
| Sidebar sections | `components/dashboard/Sidebar.tsx` |
| Automations | `docs/n8n-workflows.md` (built in n8n, not the app) |
