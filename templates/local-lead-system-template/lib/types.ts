// Shared domain types. These mirror the Supabase schema in supabase/schema.sql.
// Keep them in sync, or generate from Supabase with `supabase gen types`.

export type LeadStatus =
  | "new"
  | "contacted"
  | "estimate_sent"
  | "booked"
  | "completed"
  | "lost"
  | "follow_up_later";

export const LEAD_STATUSES: LeadStatus[] = [
  "new",
  "contacted",
  "estimate_sent",
  "booked",
  "completed",
  "lost",
  "follow_up_later",
];

// Ordered pipeline shown on the leads board (lost/follow_up_later are terminal/side states).
export const PIPELINE_STATUSES: LeadStatus[] = [
  "new",
  "contacted",
  "estimate_sent",
  "booked",
  "completed",
];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  estimate_sent: "Estimate Sent",
  booked: "Booked",
  completed: "Completed",
  lost: "Lost",
  follow_up_later: "Follow Up Later",
};

export type LeadPriority = "low" | "medium" | "high";
export const LEAD_PRIORITIES: LeadPriority[] = ["low", "medium", "high"];

export type TaskType =
  | "follow_up"
  | "send_quote"
  | "request_review"
  | "check_in";

export const TASK_TYPES: TaskType[] = [
  "follow_up",
  "send_quote",
  "request_review",
  "check_in",
];

export interface Business {
  id: string;
  business_name: string;
  owner_name: string | null;
  owner_email: string;
  phone: string | null;
  website_url: string | null;
  created_at: string;
}

export interface Lead {
  id: string;
  business_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  service_requested: string | null;
  message: string | null;
  source: string | null;
  status: LeadStatus;
  priority: LeadPriority;
  estimated_value: number | null;
  ai_summary: string | null;
  ai_next_step: string | null;
  ai_draft_reply: string | null;
  next_follow_up_date: string | null;
  last_contacted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Note {
  id: string;
  lead_id: string;
  note: string;
  created_by: string | null;
  created_at: string;
}

export interface Task {
  id: string;
  business_id: string;
  lead_id: string | null;
  task_type: TaskType;
  description: string | null;
  due_date: string | null;
  completed: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  business_id: string;
  lead_id: string | null;
  customer_name: string | null;
  review_requested: boolean;
  review_received: boolean;
  testimonial_text: string | null;
  permission_to_use: boolean;
  created_at: string;
}

export interface Customer {
  id: string;
  business_id: string;
  lead_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  first_service: string | null;
  lifetime_value: number | null;
  last_job_at: string | null;
  created_at: string;
}

export interface MonthlyReport {
  id: string;
  business_id: string;
  // First day of the report month (YYYY-MM-01).
  month: string;
  metrics: Record<string, number>;
  ai_summary: string | null;
  created_at: string;
}

// Shape returned by the AI summarizer. All fields optional/nullable so a partial
// or skipped result never blocks lead capture.
export interface LeadAiResult {
  summary: string;
  priority: LeadPriority;
  next_step: string;
  draft_reply: string;
}
