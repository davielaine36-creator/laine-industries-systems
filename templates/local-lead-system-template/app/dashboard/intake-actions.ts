"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/demo-mode";
import type { IntakeProposal, IntakeTarget } from "@/lib/intake";
import type { TaskType } from "@/lib/types";

// C5 — apply an approved Quick Capture proposal to Supabase. Runs as the
// logged-in owner through the RLS server client, so every write is scoped to
// the owner's own business. Demo mode never writes. We only ever apply AFTER
// the owner has approved on the review screen; nothing here contacts a customer.

export interface ApplyResult {
  ok: boolean;
  message: string;
  leadId?: string;
}

const today = () => new Date().toISOString().slice(0, 10);
const nowIso = () => new Date().toISOString();

function defaultTaskType(intent: IntakeProposal["intent"]): TaskType {
  if (intent === "review_request") return "request_review";
  if (intent === "create_task" || intent === "follow_up") return "follow_up";
  return "follow_up";
}

export async function applyIntakeProposal(
  proposal: IntakeProposal,
  target: IntakeTarget,
): Promise<ApplyResult> {
  // Demo: simulate success, write nothing.
  if (isDemoMode()) {
    return { ok: true, message: "Approved in demo — nothing was saved." };
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, message: "Please sign in to save this update." };
  }

  // Resolve the owner's business (RLS lets the owner read only their own).
  const { data: biz } = await supabase
    .from("businesses")
    .select("id")
    .eq("owner_email", user.email)
    .limit(1)
    .maybeSingle();
  const businessId = biz?.id ?? process.env.NEXT_PUBLIC_BUSINESS_ID;
  if (!businessId) {
    return { ok: false, message: "No business found for your account." };
  }

  const f = proposal.fields;
  const reply = proposal.suggested_reply?.trim() || null;

  let leadId = target.leadId;
  let createdLead = false;

  // 1) Create or update the lead.
  if (proposal.intent === "create_lead" || target.createNew || !leadId) {
    const name = (f.name ?? proposal.target_name ?? "").trim();
    if (!name) {
      return {
        ok: false,
        message: "A name is needed to create this lead. Add one and approve again.",
      };
    }
    const { data: inserted, error } = await supabase
      .from("leads")
      .insert({
        business_id: businessId,
        name,
        service_requested: f.service_requested ?? null,
        source: f.source ?? "quick_capture",
        status: f.status ?? "new",
        priority: "medium",
        estimated_value: f.estimated_value ?? null,
        next_follow_up_date: f.next_follow_up_date ?? null,
        ai_summary: proposal.summary || null,
        ai_draft_reply: reply,
      })
      .select("id")
      .single();
    if (error || !inserted) {
      console.error("intake apply: lead insert failed", error);
      return { ok: false, message: "Could not save the lead. Please try again." };
    }
    leadId = inserted.id;
    createdLead = true;
  } else {
    const update: Record<string, unknown> = { updated_at: nowIso() };
    if (f.service_requested) update.service_requested = f.service_requested;
    if (f.source) update.source = f.source;
    if (f.status) update.status = f.status;
    if (f.estimated_value != null) update.estimated_value = f.estimated_value;
    if (f.next_follow_up_date) update.next_follow_up_date = f.next_follow_up_date;
    if (reply) update.ai_draft_reply = reply;
    if (f.status && f.status !== "new") update.last_contacted_at = nowIso();

    const { error } = await supabase.from("leads").update(update).eq("id", leadId);
    if (error) {
      console.error("intake apply: lead update failed", error);
      return { ok: false, message: "Could not update the lead. Please try again." };
    }
  }

  // 2) When a job is marked completed, mirror the existing updateLead flow:
  //    customer + review request + testimonial.
  if (f.status === "completed" && leadId) {
    const { data: lead } = await supabase
      .from("leads")
      .select("business_id, name, email, phone, service_requested, estimated_value")
      .eq("id", leadId)
      .single();
    if (lead) {
      await supabase.from("testimonials").upsert(
        {
          business_id: lead.business_id,
          lead_id: leadId,
          customer_name: lead.name,
          review_requested: true,
        },
        { onConflict: "lead_id" },
      );
      await supabase.from("customers").upsert(
        {
          business_id: lead.business_id,
          lead_id: leadId,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          first_service: lead.service_requested,
          lifetime_value: lead.estimated_value,
          last_job_at: nowIso(),
        },
        { onConflict: "lead_id" },
      );
    }
  }

  // 3) Save the original transcript (plus any parsed note) as an audit note.
  const noteText = [proposal.transcript, f.note].filter(Boolean).join("\n\n").trim();
  if (noteText && leadId) {
    await supabase.from("notes").insert({
      lead_id: leadId,
      note: noteText,
      created_by: user.email ?? null,
    });
  }

  // 4) Create the proposed task (or a review-request task for that intent).
  let taskCreated = false;
  if (leadId) {
    if (proposal.task?.description) {
      await supabase.from("tasks").insert({
        business_id: businessId,
        lead_id: leadId,
        task_type: proposal.task.task_type ?? defaultTaskType(proposal.intent),
        description: proposal.task.description,
        due_date: proposal.task.due_date ?? null,
        completed: false,
      });
      taskCreated = true;
    } else if (proposal.intent === "review_request") {
      await supabase.from("tasks").insert({
        business_id: businessId,
        lead_id: leadId,
        task_type: "request_review",
        description: reply ? "Request a review" : "Request a review",
        due_date: f.next_follow_up_date ?? today(),
        completed: false,
      });
      taskCreated = true;
    }
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/leads");
  revalidatePath("/dashboard/operations");
  if (leadId) revalidatePath(`/dashboard/leads/${leadId}`);

  const parts = [createdLead ? "Lead created" : "Lead updated"];
  if (noteText) parts.push("note saved");
  if (taskCreated) parts.push("task added");
  return { ok: true, message: `${parts.join(", ")}.`, leadId: leadId ?? undefined };
}
