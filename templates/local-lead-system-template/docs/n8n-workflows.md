# n8n Workflows

These automations live in **n8n**, not in the Next.js app. The app captures and
displays leads; n8n handles the time-based reminders and reports. Each workflow
below lists its trigger, the Supabase query/logic, and the action.

All workflows connect to Supabase with the **service role key** (server-side, in
n8n credentials — never in the front end). Email is sent via whatever provider
you wire up (Gmail, SMTP, Resend, etc.).

> Tip: in n8n, use the **Supabase** node or a **Postgres** node pointed at your
> Supabase connection string. Times below assume a single business; for
> multi-client, loop over `businesses` and send per `owner_email`.

---

## Automation 1 — New lead notification

- **Trigger:** New row in Supabase `leads` (Supabase Trigger node, or a webhook
  the `/api/leads` route calls after insert).
- **Action:** Email the business owner.

**Email body:**

```
New lead received

Name:        {{ name }}
Phone:       {{ phone }}
Email:       {{ email }}
Service:     {{ service_requested }}
Message:     {{ message }}

AI summary:  {{ ai_summary }}
Next step:   {{ ai_next_step }}
```

---

## Automation 2 — Daily follow-up reminder

- **Trigger:** Schedule, every morning at 8:00 AM.
- **Check Supabase:**

  ```sql
  select * from leads
  where next_follow_up_date <= current_date
    and status not in ('completed','lost');
  ```

- **Action:** Email the owner one digest listing the leads due for follow-up
  today (name, service, status, next_follow_up_date).

---

## Automation 3 — Stale lead warning

- **Trigger:** Schedule, daily.
- **Check Supabase:**

  ```sql
  select * from leads
  where status = 'new'
    and created_at < now() - interval '24 hours';
  ```

- **Action:** Email an "uncontacted lead" warning so new leads never sit idle.

---

## Automation 4 — Completed job → review request reminder

- **Trigger:** Lead `status` changes to `completed` (Supabase Trigger on update,
  or poll for recently completed leads).
- **Action:**
  1. Upsert a `testimonials` row (`review_requested = true`) for the lead.
  2. Create a `tasks` row (`task_type = 'request_review'`).
  3. Email the owner a suggested review-request message to send the customer.

> Note: the app already creates the review task + testimonial row when the owner
> marks a lead completed in the dashboard. Use this workflow if status changes
> can also happen outside the app, or to send the owner the suggested message.

---

## Automation 5 — Monthly owner report

- **Trigger:** Schedule, first day of every month.
- **Calculate (for the previous month):**

  ```sql
  -- total leads
  select count(*) from leads where created_at >= date_trunc('month', now() - interval '1 month')
                              and created_at <  date_trunc('month', now());
  -- repeat with status filters for: booked, lost, completed,
  -- and "need follow-up" (status not in ('completed','lost'))
  -- reviews: count testimonials where review_requested / review_received
  ```

- **AI monthly insight (optional):** send the month's numbers to the Anthropic
  API and ask for: what went well, where follow-up was weak, and the single
  biggest improvement. Example output:

  > "Most leads came from referrals. Three quote requests weren't followed up
  > within 48 hours. The biggest opportunity is faster response time."

- **Action:** Email the monthly report + insight to the owner.

**Email body:**

```
Monthly report — {{ month }}

Leads received:     {{ total }}
Contacted:          {{ contacted }}
Booked:             {{ booked }}
Completed:          {{ completed }}
Lost:               {{ lost }}
Need follow-up:     {{ need_follow_up }}
Reviews requested:  {{ reviews_requested }}
Reviews received:   {{ reviews_received }}

Insight:
{{ ai_insight }}
```

---

## Suggested n8n credential setup

| Credential        | Used by                | Notes                                  |
| ----------------- | ---------------------- | -------------------------------------- |
| Supabase / Postgres | All workflows        | Service-role key or DB connection string |
| Email (SMTP/Gmail)  | 1, 2, 3, 4, 5        | Sends to `businesses.owner_email`      |
| Anthropic (HTTP)    | 5 (AI insight)       | `ANTHROPIC_API_KEY`, model `claude-haiku-4-5` |

Keep all keys in n8n credentials — never commit them.
