# Laine Ops — Deal Flow Dashboard (v0)

Minimal read-only dashboard for the Laine Ops intake pipeline.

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
- **Deploy**: static site (this directory) — Vercel project `laine-ops`.

No build step. Open `index.html` or deploy the directory as-is.
