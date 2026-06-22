import Anthropic from "@anthropic-ai/sdk";
import type { LeadAiResult, LeadPriority, LeadStatus, TaskType } from "./types";
import type { IntakeIntent, IntakeProposal } from "./intake";

// Server-only. Generates a short summary, priority, recommended next step, and a
// draft reply for an incoming lead.
//
// Structured output is obtained via a FORCED TOOL CALL (tool_choice), which is
// supported across @anthropic-ai/sdk versions — the newer `output_config.format`
// param is not available in all SDK releases, so we don't rely on it.
//
// Returns null (never throws) when there's no API key or the call fails, so lead
// capture is never blocked by the AI step.

interface SummarizeInput {
  name: string;
  service_requested?: string | null;
  message?: string | null;
  source?: string | null;
  businessName?: string | null;
}

const RESULT_SCHEMA = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description: "One or two sentences summarizing what the customer wants.",
    },
    priority: {
      type: "string",
      enum: ["low", "medium", "high"],
      description: "How urgent/valuable this lead looks.",
    },
    next_step: {
      type: "string",
      description: "The single recommended next action for the owner.",
    },
    draft_reply: {
      type: "string",
      description: "A short, friendly draft reply the owner can send as-is.",
    },
  },
  required: ["summary", "priority", "next_step", "draft_reply"],
  additionalProperties: false,
} as Anthropic.Tool.InputSchema;

export async function summarizeLead(
  input: SummarizeInput,
): Promise<LeadAiResult | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-4-5";
  const client = new Anthropic({ apiKey });

  const prompt = [
    `You are an assistant for "${input.businessName ?? "a local service business"}".`,
    "A new lead just came in through the website. Summarize it for the owner.",
    "",
    `Customer name: ${input.name}`,
    `Service requested: ${input.service_requested ?? "(not specified)"}`,
    `Source: ${input.source ?? "website"}`,
    `Message: ${input.message ?? "(none)"}`,
    "",
    "Use the record_lead_summary tool to return a concise summary, the priority,",
    "the single best next step, and a short friendly draft reply.",
  ].join("\n");

  try {
    const response = await client.messages.create({
      model,
      max_tokens: 1024,
      tools: [
        {
          name: "record_lead_summary",
          description: "Record the structured summary of an incoming lead.",
          input_schema: RESULT_SCHEMA,
        },
      ],
      tool_choice: { type: "tool", name: "record_lead_summary" },
      messages: [{ role: "user", content: prompt }],
    });

    const toolUse = response.content.find((b) => b.type === "tool_use");
    if (!toolUse || toolUse.type !== "tool_use") return null;

    const parsed = toolUse.input as Partial<LeadAiResult>;
    const priority: LeadPriority =
      parsed.priority === "high" || parsed.priority === "low"
        ? parsed.priority
        : "medium";

    return {
      summary: parsed.summary ?? "",
      priority,
      next_step: parsed.next_step ?? "",
      draft_reply: parsed.draft_reply ?? "",
    };
  } catch (err) {
    // Log to the server console (and Sentry if wired). Never block lead capture.
    console.error("summarizeLead failed:", err);
    return null;
  }
}

// ===========================================================================
// Quick Capture intake parser (C3).
//
// Turns a free-text owner update ("New lead Sarah, house washing, ~$350,
// follow up tomorrow") into a structured IntakeProposal the owner reviews
// before anything is written. Same forced-tool-call approach as above.
//
// Returns null (never throws) when there's no API key or the call fails — the
// route maps that to a calm "not configured / try again" message.
// ===========================================================================

const INTENTS: IntakeIntent[] = [
  "create_lead",
  "update_lead",
  "add_note",
  "create_task",
  "status_change",
  "review_request",
  "follow_up",
  "draft_reply",
];

const LEAD_STATUS_VALUES: LeadStatus[] = [
  "new",
  "contacted",
  "estimate_sent",
  "booked",
  "completed",
  "lost",
  "follow_up_later",
];

const TASK_TYPE_VALUES: TaskType[] = [
  "follow_up",
  "send_quote",
  "request_review",
  "check_in",
];

const PROPOSAL_SCHEMA = {
  type: "object",
  properties: {
    intent: {
      type: "string",
      enum: INTENTS,
      description: "The single best-fitting action for this update.",
    },
    confidence: {
      type: "number",
      description: "Your confidence from 0 to 1 that this proposal is correct.",
    },
    summary: {
      type: "string",
      description:
        "One plain-English sentence describing what will happen if approved.",
    },
    target_name: {
      type: ["string", "null"],
      description:
        "The name of the existing person this is about, or null for a brand-new lead.",
    },
    fields: {
      type: "object",
      properties: {
        name: { type: ["string", "null"] },
        service_requested: { type: ["string", "null"] },
        source: { type: ["string", "null"] },
        status: { type: ["string", "null"], enum: [...LEAD_STATUS_VALUES, null] },
        estimated_value: { type: ["number", "null"] },
        next_follow_up_date: {
          type: ["string", "null"],
          description: "ISO date YYYY-MM-DD, resolved from phrases like 'tomorrow'.",
        },
        note: { type: ["string", "null"] },
      },
      required: [],
      additionalProperties: false,
    },
    task: {
      type: ["object", "null"],
      properties: {
        description: { type: ["string", "null"] },
        due_date: { type: ["string", "null"], description: "ISO date YYYY-MM-DD." },
        task_type: { type: ["string", "null"], enum: [...TASK_TYPE_VALUES, null] },
      },
      required: [],
      additionalProperties: false,
    },
    suggested_reply: {
      type: ["string", "null"],
      description: "A short, friendly message the owner could send, or null.",
    },
  },
  required: ["intent", "confidence", "summary", "fields"],
  additionalProperties: false,
} as Anthropic.Tool.InputSchema;

interface ParseIntakeInput {
  text: string;
  today: string; // ISO date, so relative phrases resolve correctly
  businessName?: string | null;
  knownNames?: string[]; // existing lead/customer names to help targeting
}

export async function parseIntake(
  input: ParseIntakeInput,
): Promise<IntakeProposal | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-4-5";
  const client = new Anthropic({ apiKey });

  const prompt = [
    `You are the intake assistant for "${input.businessName ?? "a local service business"}".`,
    "The owner just typed (or dictated) a quick update. Turn it into ONE structured proposal.",
    `Today's date is ${input.today}. Resolve relative dates ("tomorrow", "next Friday", "next month") to ISO YYYY-MM-DD.`,
    input.knownNames && input.knownNames.length
      ? `Existing people in the system: ${input.knownNames.join(", ")}. If the update clearly refers to one of them, set target_name to that exact name and choose an update/status/review intent. Otherwise treat it as a new lead.`
      : "If the update introduces a new person, use intent create_lead.",
    "Only fill fields the text supports — leave the rest null. Keep the suggested reply short and friendly. Never invent contact details.",
    "",
    `Owner update: ${input.text}`,
    "",
    "Call record_intake_proposal with your structured result.",
  ].join("\n");

  try {
    const response = await client.messages.create({
      model,
      max_tokens: 1024,
      tools: [
        {
          name: "record_intake_proposal",
          description: "Record the structured proposal for an owner's quick update.",
          input_schema: PROPOSAL_SCHEMA,
        },
      ],
      tool_choice: { type: "tool", name: "record_intake_proposal" },
      messages: [{ role: "user", content: prompt }],
    });

    const toolUse = response.content.find((b) => b.type === "tool_use");
    if (!toolUse || toolUse.type !== "tool_use") return null;

    const p = toolUse.input as Partial<IntakeProposal>;
    const intent: IntakeIntent = INTENTS.includes(p.intent as IntakeIntent)
      ? (p.intent as IntakeIntent)
      : "create_lead";

    return {
      intent,
      confidence:
        typeof p.confidence === "number"
          ? Math.max(0, Math.min(1, p.confidence))
          : 0.5,
      summary: p.summary ?? "",
      target_name: p.target_name ?? null,
      fields: {
        name: p.fields?.name ?? null,
        service_requested: p.fields?.service_requested ?? null,
        source: p.fields?.source ?? null,
        status: p.fields?.status ?? null,
        estimated_value:
          typeof p.fields?.estimated_value === "number"
            ? p.fields.estimated_value
            : null,
        next_follow_up_date: p.fields?.next_follow_up_date ?? null,
        note: p.fields?.note ?? null,
      },
      task: p.task
        ? {
            description: p.task.description ?? null,
            due_date: p.task.due_date ?? null,
            task_type: p.task.task_type ?? null,
          }
        : null,
      suggested_reply: p.suggested_reply ?? null,
      transcript: input.text,
    };
  } catch (err) {
    console.error("parseIntake failed:", err);
    return null;
  }
}
