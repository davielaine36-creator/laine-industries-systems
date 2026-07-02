# AI Work Radar — Deal Flow Dashboard (v0)

Private AI freelance command center (formerly referred to as "Laine Ops").
Minimal read-only dashboard for the freelance opportunity intake pipeline:
Upwork/Fiverr/Contra/Gmail opportunities, proposal drafts, client notes,
follow-ups.

> Not to be confused with **Laine Local OS**
> (`templates/local-lead-system-template`), the client-facing local business
> CRM/demo product. See `PROJECT_MAP.md` at the repo root.

- **Data**: Supabase project `edjqkaairbhivngnhpnj` — `opportunities`,
  `proposal_drafts`, `opportunity_messages`, `client_notes` (anon SELECT-only
  RLS policies; all writes go through the secret-checked intake RPC).
- **Intake endpoint**: `POST https://edjqkaairbhivngnhpnj.supabase.co/rest/v1/rpc/intake_opportunity`
  with headers `apikey: <anon key>` and JSON body
  `{ "p_raw": "<subject | body>", "p_source": "upwork", "p_source_id": "<id>", "p_secret": "<intake secret>" }`.
  The RPC verifies `p_secret` against a stored SHA-256 hash, dedupes on
  `(source, source_id)`, and inserts into `opportunities`.
- **Feeder**: n8n workflow "Laine Ops — Upwork Intake" (`IZiuPhnaZAuoyeWL`)
  polls Gmail label `Upwork-Leads` and POSTs each new email to the intake RPC.
  (Workflow display rename to "AI Work Radar — Upwork Intake" pending approval.)
- **Deploy**: static site (this directory) — Vercel project `ai-work-radar`.

No build step. Open `index.html` or deploy the directory as-is.
