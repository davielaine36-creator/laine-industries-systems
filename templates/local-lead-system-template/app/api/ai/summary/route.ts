import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { summarizeLead } from "@/lib/ai";

// Regenerate the AI summary for an existing lead. Authenticated (owner) only —
// RLS ensures the owner can only touch their own business's leads.
export async function POST(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { leadId } = (await request.json().catch(() => ({}))) as {
    leadId?: string;
  };
  if (!leadId) {
    return NextResponse.json({ error: "leadId is required." }, { status: 400 });
  }

  const { data: lead, error } = await supabase
    .from("leads")
    .select("id, name, service_requested, message, source, business_id")
    .eq("id", leadId)
    .single();

  if (error || !lead) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  const ai = await summarizeLead(lead);
  if (!ai) {
    return NextResponse.json(
      { error: "AI summary unavailable (check ANTHROPIC_API_KEY)." },
      { status: 502 },
    );
  }

  const { error: updateError } = await supabase
    .from("leads")
    .update({
      ai_summary: ai.summary,
      ai_next_step: ai.next_step,
      ai_draft_reply: ai.draft_reply,
      priority: ai.priority,
    })
    .eq("id", leadId);

  if (updateError) {
    return NextResponse.json({ error: "Could not save summary." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, ai });
}
