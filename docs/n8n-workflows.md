# n8n Workflows — Strategy

> This is the repo-level **strategy** version of the workflow docs. An
> implementation-focused copy lives under
> `templates/local-lead-system-template/docs/`.

These five workflows are documented now, but they are **wired only after the
Supabase tables exist** (see Phase 5 in `docs/roadmap.md`). Build order:
schema first, automations second.

---

## 1. New lead notification

- **Trigger:** New row inserted in the Supabase `leads` table.
- **Data needed:** Lead row (name, email, phone, service, message, source),
  business/owner email, AI lead summary.
- **Logic:** On insert, gather the lead details and the basic AI summary.
- **Output:** Email to the owner with the lead details + AI summary.
- **Future (Growth tier):** AI-prioritized routing + an included suggested
  reply.

## 2. Daily follow-up digest

- **Trigger:** Daily at 8:00 AM.
- **Data needed:** Leads with `next_follow_up_date`, `status`, and contact
  details; owner email.
- **Logic:** Select leads where `next_follow_up_date <= today` AND `status` is
  not in (`completed`, `lost`).
- **Output:** Daily digest email to the owner of leads due for follow-up.
- **Future (Growth tier):** AI-ranked priority order + a suggested action per
  lead.

## 3. Stale lead warning

- **Trigger:** Daily.
- **Data needed:** Leads with `status`, `created_at`, `last_contacted_at`;
  owner email.
- **Logic:** Select leads where `status = new` AND `created_at` is more than 24h
  ago AND `last_contacted_at is null`.
- **Output:** "Uncontacted lead" warning to the owner.
- **Future (Growth tier):** Auto-generate an AI reactivation draft.

## 4. Review request reminder

- **Trigger:** Lead `status` changes to `completed`.
- **Data needed:** Completed lead/customer details, review link, owner email.
- **Logic:** When a lead is marked completed, prepare a review-request task and
  a suggested message.
- **Output:** Create a review-request task + suggested message.
- **Future (Growth tier):** Personalized multi-touch review sequence + track
  review landing.

## 5. Monthly owner report

- **Trigger:** First day of the month.
- **Data needed:** All leads for the month with statuses, review activity, and
  opportunity values; owner/report-recipient email; `monthly_reports` table.
- **Logic:** Compute monthly metrics — total, contacted, booked, lost,
  need-follow-up, completed, reviews requested + received, and open opportunity
  value.
- **Output:** Email report to the owner + save the report to `monthly_reports`.
- **Future (Growth tier):** AI monthly insight + GSC/SEO metrics + AI owner
  action plan.
