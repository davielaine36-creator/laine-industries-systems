# Project Map — Laine Industries

Canonical names for the systems in this portfolio. Use these names; do not
mix them up.

## 1. Laine Local OS — client demo/product (DO NOT convert or rename)

- **What**: Client-facing local business CRM/demo/product template. Sellable.
- **Where**: `davielaine36-creator/laine-industries-systems` →
  `templates/local-lead-system-template/`
- **Deploy**: Vercel project `laine-local-os`
- **Includes**: Demo Pressure Washing Co., Live/Demo tabs, Core/Growth tabs,
  owner `/login`, `/demo`, `/dashboard`.
- **Rules**: Demos stay demos. Never remove demo mode or Demo Pressure
  Washing Co. Never repurpose as an internal tool.

## 2. AI Work Radar — private freelance command center (formerly "Laine Ops")

- **What**: Private internal system for Upwork/Fiverr/Contra/Gmail
  opportunity intake, proposal drafts, client notes, follow-ups, daily
  execution. Not a product, not client-facing.
- **Where**: `davielaine36-creator/laine-industries-systems` →
  `ai-work-radar/` (static dashboard)
- **Data**: Supabase project `edjqkaairbhivngnhpnj`
  (`opportunities`, `proposal_drafts`, `opportunity_messages`,
  `client_notes`, intake RPC `intake_opportunity`)
- **Automation**: n8n workflow `IZiuPhnaZAuoyeWL`
  ("Laine Ops — Upwork Intake"; display rename to "AI Work Radar — Upwork
  Intake" pending)
- **Deploy**: Vercel project `ai-work-radar` (pending first deploy)

## 3. AI Knowledge Base Chatbot — sellable RAG chatbot demo

- **What**: Sellable retrieval-augmented chatbot demo.
- **Where**: `davielaine36-creator/ai-knowledge-base-chatbot`

## 4. Laine Industries Website — marketing website

- **What**: Public marketing site (includes the Ask Laine chatbot).
- **Where**: `davielaine36-creator/AI-Demo-Website-`
- **Deploy**: Vercel projects `ai-demo-website` / `ai-demo-website-lt6k`

---

Other systems (Solenne HQ, Brown, Helm, Lucid Prop Bot, Laine HQ App) are out
of scope for this map; add them here as their identities are pinned down.
