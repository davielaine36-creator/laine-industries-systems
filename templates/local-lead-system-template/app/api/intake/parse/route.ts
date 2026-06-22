import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/demo-mode";
import { getBusiness, getLeads, getCustomers } from "@/lib/queries";
import { parseIntake } from "@/lib/ai";
import {
  intentNeedsTarget,
  type IntakeFailReason,
  type LeadCandidate,
} from "@/lib/intake";

// Owner-only AI intake parser (C3). Unlike /api/leads (public, service-role),
// this requires the logged-in owner — or demo mode, which never touches the DB.
// It NEVER writes: it only returns a structured proposal for the owner to
// review/edit/approve. The apply-to-Supabase step is a later phase (C5).
const MAX_TEXT = 4000;

function fail(reason: IntakeFailReason, message: string) {
  return NextResponse.json({ ok: false, reason, message }, { status: 200 });
}

export async function POST(request: Request) {
  const demo = isDemoMode();

  // Auth: live mode requires the owner session. Demo mode is allowed (it reads
  // only in-memory demo data and writes nothing).
  if (!demo) {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ ok: false, reason: "error" }, { status: 401 });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("error", "Could not read your update. Please try again.");
  }

  const text =
    typeof body.text === "string" ? body.text.trim().slice(0, MAX_TEXT) : "";
  if (!text) {
    return fail("empty", "Type an update first.");
  }

  // No key configured → calm, specific message (no fake parsing).
  if (!process.env.ANTHROPIC_API_KEY) {
    return fail(
      "unconfigured",
      "AI capture isn't switched on yet. Add ANTHROPIC_API_KEY in Vercel to enable it.",
    );
  }

  // Pull light context to help the parser target existing people. In demo mode
  // these come from the in-memory dataset; in live mode they're RLS-scoped to
  // the owner. Best-effort only.
  const [business, leads, customers] = await Promise.all([
    getBusiness(),
    getLeads(),
    getCustomers(),
  ]);
  const knownNames = Array.from(
    new Set([
      ...leads.map((l) => l.name),
      ...customers.map((c) => c.name),
    ]),
  ).slice(0, 60);

  const proposal = await parseIntake({
    text,
    today: new Date().toISOString().slice(0, 10),
    businessName: business?.business_name ?? null,
    knownNames,
  });

  if (!proposal) {
    return fail(
      "error",
      "The assistant couldn't read that one. Try rephrasing, or add details.",
    );
  }

  // For update-type intents, offer the owner matching leads to confirm the
  // target — we never write to a guessed lead. Match on the parsed target name
  // (or the proposed name) by case-insensitive overlap.
  const needsTarget = intentNeedsTarget(proposal.intent);
  let candidates: LeadCandidate[] = [];
  if (needsTarget) {
    const q = (proposal.target_name ?? proposal.fields.name ?? "")
      .trim()
      .toLowerCase();
    const matches = q
      ? leads.filter((l) => {
          const n = l.name.toLowerCase();
          return n.includes(q) || q.includes(n);
        })
      : [];
    candidates = (matches.length ? matches : leads)
      .slice(0, 12)
      .map((l) => ({
        id: l.id,
        name: l.name,
        service_requested: l.service_requested,
        status: l.status,
      }));
  }

  return NextResponse.json(
    { ok: true, proposal, demo, needsTarget, candidates },
    { status: 200 },
  );
}
