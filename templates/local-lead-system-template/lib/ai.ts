import Anthropic from "@anthropic-ai/sdk";
import type { LeadAiResult, LeadPriority } from "./types";

// Server-only. Generates a short summary, priority, recommended next step, and a
// draft reply for an incoming lead, using the Anthropic Messages API with a
// JSON-schema structured output so the result is always parseable.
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
} as const;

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
    "Write a concise summary, judge the priority, recommend the single best next",
    "step, and draft a short friendly reply the owner could send.",
  ].join("\n");

  try {
    const response = await client.messages.create({
      model,
      max_tokens: 1024,
      output_config: { format: { type: "json_schema", schema: RESULT_SCHEMA } },
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") return null;

    const parsed = JSON.parse(textBlock.text) as Partial<LeadAiResult>;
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
