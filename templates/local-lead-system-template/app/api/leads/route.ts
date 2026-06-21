import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/demo-mode";
import { summarizeLead } from "@/lib/ai";

// Per-field length caps. These bound DB storage AND the tokens we send to the
// AI summarizer, so an oversized submission can't bloat the table or amplify
// Anthropic cost. NOTE: this template does not ship rate limiting / captcha —
// for production, put a throttle or Turnstile in front of this route (see
// docs/setup.md). It is the only anonymous, service-role-backed write path.
const MAX = {
  name: 200,
  email: 254,
  phone: 40,
  service_requested: 120,
  message: 5000,
  source: 60,
} as const;

const clip = (v: unknown, max: number): string | null => {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t.slice(0, max) : null;
};

// Public lead intake. Saves the lead via the service-role client (bypassing RLS
// so the anonymous visitor can submit), generates an AI summary, and creates a
// follow-up task. Keep this the only path that writes leads from the public site.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = clip(body.name, MAX.name);
  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  // In demo mode there's no database — accept the submission so the form's
  // success state still demos, but don't persist anything.
  if (isDemoMode()) {
    return NextResponse.json({ ok: true, demo: true }, { status: 201 });
  }

  const businessId = process.env.NEXT_PUBLIC_BUSINESS_ID;
  if (!businessId) {
    return NextResponse.json(
      { error: "Server not configured (missing business id)." },
      { status: 500 },
    );
  }

  const supabase = createServiceRoleClient();

  // Look up the business name for nicer AI prompts (best-effort).
  const { data: biz } = await supabase
    .from("businesses")
    .select("business_name")
    .eq("id", businessId)
    .maybeSingle();

  const lead = {
    name,
    email: clip(body.email, MAX.email),
    phone: clip(body.phone, MAX.phone),
    service_requested: clip(body.service_requested, MAX.service_requested),
    message: clip(body.message, MAX.message),
    source: clip(body.source, MAX.source) ?? "website",
  };

  // AI summary is best-effort — never block lead capture on it.
  const ai = await summarizeLead({
    ...lead,
    businessName: biz?.business_name ?? null,
  });

  // Follow-up due in 2 days by default.
  const followUp = new Date();
  followUp.setDate(followUp.getDate() + 2);
  const followUpDate = followUp.toISOString().slice(0, 10);

  const { data: inserted, error } = await supabase
    .from("leads")
    .insert({
      business_id: businessId,
      ...lead,
      status: "new",
      priority: ai?.priority ?? "medium",
      ai_summary: ai?.summary ?? null,
      ai_next_step: ai?.next_step ?? null,
      ai_draft_reply: ai?.draft_reply ?? null,
      next_follow_up_date: followUpDate,
    })
    .select("id")
    .single();

  if (error) {
    console.error("lead insert failed:", error);
    return NextResponse.json(
      { error: "Could not save your request. Please try again." },
      { status: 500 },
    );
  }

  // Create the initial follow-up task (best-effort).
  await supabase.from("tasks").insert({
    business_id: businessId,
    lead_id: inserted.id,
    task_type: "follow_up",
    description: `Follow up with ${name}`,
    due_date: followUpDate,
    completed: false,
  });

  return NextResponse.json({ ok: true, id: inserted.id }, { status: 201 });
}
