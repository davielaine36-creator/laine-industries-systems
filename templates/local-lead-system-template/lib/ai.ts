import Anthropic from "@anthropic-ai/sdk";
import type { LeadAiResult, LeadPriority } from "./types";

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
