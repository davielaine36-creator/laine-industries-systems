# Laine Local OS — Roadmap

Build phases for Laine Local OS. **Phases 1–4 are the current focus.** Phases
5–8 are later work.

> **Demo before backend.** The demo UI (with the Core/Growth tab) is built in
> Phase 2, *before* the heavier backend work in Phases 3+. Market reaction
> matters before engineering — we want to validate how the two-tier offer lands
> with real prospects before investing in schema, dashboards, and automations.

---

## Current focus

### Phase 1 — Repo & documentation foundation
- **Goal:** A clean, well-documented repo that defines the product, tiers, and
  build order.
- **Key deliverables:**
  - Product tier docs (Core vs. Growth)
  - Roadmap (this file)
  - n8n workflow strategy docs
  - Client install checklist
- **Done when:** Tiers, roadmap, workflows, and install process are documented
  and consistent across the repo.

### Phase 2 — Demo UI with fake data
- **Goal:** A clickable demo that shows the product end-to-end using fake data,
  including a Core/Growth tab to present both tiers.
- **Key deliverables:**
  - Demo dashboard, lead views, and reports backed by mock data
  - Core/Growth tier toggle for sales walkthroughs
- **Done when:** A prospect can be walked through the full experience with no
  backend, and the Core/Growth difference is visible in the demo.

### Phase 3 — Supabase schema & real lead capture
- **Goal:** Real data layer and working lead capture.
- **Key deliverables:**
  - Supabase schema (businesses, leads, notes, tasks, reports, etc.)
  - Live lead capture form writing to `leads`
- **Done when:** A submitted form creates a real `leads` row tied to a business.

### Phase 4 — Dashboard & lead management
- **Goal:** Owners can manage real leads from a dashboard.
- **Key deliverables:**
  - Lead dashboard (status, follow-up dates, notes)
  - Follow-up tracker and review request tracker
  - Basic reports
- **Done when:** An owner can view, update, and follow up on real leads and
  request reviews from the dashboard.

---

## Later

### Phase 5 — n8n automations
- **Goal:** Wire the five strategy workflows now that tables exist.
- **Key deliverables:** New-lead notification, daily follow-up digest, stale
  lead warning, review request reminder, monthly owner report.
- **Done when:** All five workflows run against real Supabase data and email the
  owner as specified in `docs/n8n-workflows.md`.

### Phase 6 — Sentry monitoring
- **Goal:** Visibility into errors across app and automations.
- **Key deliverables:** Sentry wired into the app (and relevant workflows);
  alerting configured.
- **Done when:** Errors are captured and surfaced to the team.

### Phase 7 — Core client install
- **Goal:** Repeatably install Core for a real client.
- **Key deliverables:** First Core client live via the install checklist.
- **Done when:** A paying Core client is running in production end-to-end.

### Phase 8 — Growth tier features
- **Goal:** Ship the Growth-tier layer.
- **Key deliverables:** Advanced AI summaries, suggested replies, lost lead
  recovery, recurring owner tasks, monthly AI insight report, SEO/GSC planning,
  review growth system, AI owner action plan.
- **Done when:** Growth-tier features are installable on top of a Core client.
