"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/demo-mode";
import type { LeadStatus, LeadPriority, TaskType } from "@/lib/types";

// All mutations run as the logged-in owner. RLS restricts every write to the
// owner's own business, so no extra ownership checks are needed here. In Demo
// Mode there is no database, so mutations are no-ops.

export async function updateLead(formData: FormData) {
  if (isDemoMode()) return;
  const supabase = createClient();
  const id = String(formData.get("id"));

  const status = String(formData.get("status")) as LeadStatus;
  const priority = String(formData.get("priority")) as LeadPriority;
  const nextFollowUp = String(formData.get("next_follow_up_date") || "");
  const estimatedRaw = String(formData.get("estimated_value") || "");

  const update: Record<string, unknown> = {
    status,
    priority,
    next_follow_up_date: nextFollowUp || null,
    estimated_value: estimatedRaw ? Number(estimatedRaw) : null,
    updated_at: new Date().toISOString(),
  };
  if (status !== "new") update.last_contacted_at = new Date().toISOString();

  await supabase.from("leads").update(update).eq("id", id);

  // When a job is completed: create the customer + review request + task.
  if (status === "completed") {
    const { data: lead } = await supabase
      .from("leads")
      .select("business_id, name, email, phone, service_requested, estimated_value")
      .eq("id", id)
      .single();
    if (lead) {
      await supabase.from("tasks").insert({
        business_id: lead.business_id,
        lead_id: id,
        task_type: "request_review",
        description: `Ask ${lead.name} for a review`,
        due_date: new Date().toISOString().slice(0, 10),
        completed: false,
      });
      await supabase.from("testimonials").upsert(
        {
          business_id: lead.business_id,
          lead_id: id,
          customer_name: lead.name,
          review_requested: true,
        },
        { onConflict: "lead_id" },
      );
      await supabase.from("customers").upsert(
        {
          business_id: lead.business_id,
          lead_id: id,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          first_service: lead.service_requested,
          lifetime_value: lead.estimated_value,
          last_job_at: new Date().toISOString(),
        },
        { onConflict: "lead_id" },
      );
    }
  }

  revalidatePath(`/dashboard/leads/${id}`);
  revalidatePath("/dashboard/leads");
  revalidatePath("/dashboard");
}

export async function addNote(formData: FormData) {
  if (isDemoMode()) return;
  const supabase = createClient();
  const leadId = String(formData.get("lead_id"));
  const note = String(formData.get("note") || "").trim();
  if (!note) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  await supabase.from("notes").insert({
    lead_id: leadId,
    note,
    created_by: user?.email ?? null,
  });

  revalidatePath(`/dashboard/leads/${leadId}`);
}

export async function toggleTask(formData: FormData) {
  if (isDemoMode()) return;
  const supabase = createClient();
  const id = String(formData.get("id"));
  const completed = String(formData.get("completed")) === "true";

  await supabase.from("tasks").update({ completed: !completed }).eq("id", id);
  revalidatePath("/dashboard/tasks");
  revalidatePath("/dashboard/follow-ups");
  revalidatePath("/dashboard");
}

export async function updateTestimonial(formData: FormData) {
  if (isDemoMode()) return;
  const supabase = createClient();
  const id = String(formData.get("id"));
  const field = String(formData.get("field")); // review_requested | review_received
  const value = String(formData.get("value")) === "true";

  if (field !== "review_requested" && field !== "review_received") return;

  await supabase.from("testimonials").update({ [field]: !value }).eq("id", id);
  revalidatePath("/dashboard/reviews");
  revalidatePath("/dashboard");
}

export async function createTask(formData: FormData) {
  if (isDemoMode()) return;
  const supabase = createClient();
  const businessId = String(formData.get("business_id"));
  const leadId = String(formData.get("lead_id") || "") || null;
  const taskType = String(formData.get("task_type")) as TaskType;
  const description = String(formData.get("description") || "").trim();
  const dueDate = String(formData.get("due_date") || "") || null;

  await supabase.from("tasks").insert({
    business_id: businessId,
    lead_id: leadId,
    task_type: taskType,
    description,
    due_date: dueDate,
    completed: false,
  });

  revalidatePath("/dashboard/tasks");
}
