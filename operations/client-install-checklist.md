# Client Install Checklist — Laine Local OS

Use this to stand up a new client on the Local Business Lead Retention System
(template: `/templates/local-lead-system-template`). One pass = one repeatable
install.

## 0. Tier selection
- [ ] Which tier is being installed: **Core** or **Growth** (circle one)
- [ ] Core = lead capture + follow-up + reviews foundation
- [ ] Growth = Core + AI follow-up, reporting, SEO direction, recurring owner tasks
- [ ] If Growth: confirm Growth-only items are in scope (recurring owner tasks,
      monthly AI insight report, GSC planning, review growth system, etc.)
- [ ] See `docs/product-tiers.md` for the full feature breakdown

## 1. Business basics
- [ ] Business name
- [ ] Owner name
- [ ] Logo + brand colors (hex)
- [ ] Service area / city
- [ ] Public phone + email

## 2. Services offered
- [ ] List the services (these become the site cards + quote-form dropdown)
- [ ] Typical price range per service (for estimated value defaults)

## 3. Lead sources
- [ ] Where leads come from today (website, referrals, Google, social, calls)
- [ ] Which of these will route into the form / system

## 4. Contact form fields
- [ ] Confirm fields: name, email, phone, service, message (add/remove as needed)
- [ ] Required vs optional

## 5. Owner email & dashboard users
- [ ] Owner login email (must match `businesses.owner_email`)
- [ ] Any additional dashboard users (v1 = single owner)

## 6. Follow-up rules
- [ ] Default follow-up window for new leads (template default: 2 days)
- [ ] Stale-new-lead warning threshold (default: 24h)
- [ ] Estimate-sent follow-up cadence

## 7. Review request timing
- [ ] When to request a review after a completed job
- [ ] Review link (Google / Yelp / etc.)
- [ ] Suggested review request message wording

## 8. Monthly report
- [ ] Recipient email for the monthly report (n8n)
- [ ] Include AI monthly insight? (yes/no)

## 9. Required integrations
Stand up / connect these accounts before configuration:
- [ ] **Supabase** — database + auth (schema, `businesses` row, owner auth user)
- [ ] **Vercel** — hosting + env vars + custom domain
- [ ] **n8n** — the 5 automation workflows (`docs/n8n-workflows.md`)
- [ ] **Email provider** — sends notifications, digests, and the monthly report
- [ ] **Sentry** — error monitoring
- [ ] **Growth tier adds: Google Search Console** — SEO/GSC planning + metrics

## 10. Configuration steps (per the template)
- [ ] Edit `config/business.ts` (name, colors, services, copy)
- [ ] Run `supabase/schema.sql` in the client's Supabase project
- [ ] Insert the `businesses` row; set `NEXT_PUBLIC_BUSINESS_ID`
- [ ] Create the owner auth user (matching `owner_email`)
- [ ] Set env vars in Vercel (Supabase keys, business id, Anthropic, Sentry)
- [ ] Build the 5 n8n workflows (`docs/n8n-workflows.md`)

## 11. Launch checklist
- [ ] Submit a test lead → appears in dashboard as "New"
- [ ] AI summary generates (if Anthropic key set)
- [ ] New-lead notification email fires (n8n)
- [ ] Daily follow-up + stale-lead reminders scheduled
- [ ] Demo mode verified (`View demo` button) for sales walkthroughs
- [ ] Sentry receiving events (if configured)
- [ ] DNS / custom domain pointed at Vercel
- [ ] Owner walkthrough booked (5-minute tour of Today's Command)
