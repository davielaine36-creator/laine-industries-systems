// Shared intake types for the AI Quick Capture flow. CLIENT-SAFE: no server-only
// imports here, so both the parser (server) and the review screen (client) can
// use these. The parser produces an IntakeProposal; the owner approves/edits/
// rejects it on the review screen. NOTHING is written until a future apply step.

import type { LeadStatus, TaskType } from "./types";

export type IntakeIntent =
  | "create_lead"
  | "update_lead"
  | "add_note"
  | "create_task"
  | "status_change"
  | "review_request"
  | "follow_up"
  | "draft_reply";

export const INTENT_LABELS: Record<IntakeIntent, string> = {
  create_lead: "New lead",
  update_lead: "Update lead",
  add_note: "Add note",
  create_task: "Create task",
  status_change: "Status change",
  review_request: "Review request",
  follow_up: "Follow-up",
  draft_reply: "Draft reply",
};

// The structured fields the parser may fill. All optional — the owner edits
// before approving. Dates are ISO (YYYY-MM-DD); estimated_value is a number.
export interface IntakeFields {
  name?: string | null;
  service_requested?: string | null;
  source?: string | null;
  status?: LeadStatus | null;
  estimated_value?: number | null;
  next_follow_up_date?: string | null;
  note?: string | null;
}

export interface IntakeTask {
  description: string | null;
  due_date: string | null;
  task_type: TaskType | null;
}

export interface IntakeProposal {
  intent: IntakeIntent;
  confidence: number; // 0..1
  summary: string; // one-line plain-English description of the proposed change
  target_name: string | null; // who this is about, if an existing person
  fields: IntakeFields;
  task: IntakeTask | null;
  suggested_reply: string | null;
  transcript: string; // the original text, preserved verbatim
}

// Reasons the parse route can return without a proposal, so the UI can stay calm
// and specific instead of showing a scary error.
export type IntakeFailReason = "unconfigured" | "empty" | "error";

// A lightweight existing-lead match offered to the owner when an update-type
// proposal needs a target. The owner picks one (or "create new") — we never
// guess silently.
export interface LeadCandidate {
  id: string;
  name: string;
  service_requested: string | null;
  status: string;
}

// Every intent except create_lead acts on an existing person, so it needs a
// confirmed target lead before we can write.
export function intentNeedsTarget(intent: IntakeIntent): boolean {
  return intent !== "create_lead";
}

// What the owner confirms on the review screen for update-type intents.
export interface IntakeTarget {
  leadId: string | null; // chosen existing lead
  createNew: boolean; // owner chose to create a new lead instead
}
