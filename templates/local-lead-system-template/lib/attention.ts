// The action-based core. Laine Local OS is built around attention, not storage:
// every screen answers "what needs attention / who needs follow-up / what's at
// risk / what's next?". These pure helpers turn raw rows into those answers.

import type { Lead, Task, Testimonial } from "./types";
import { daysUntil, isOverdue } from "./utils";

const OPEN: Lead["status"][] = [
  "new",
  "contacted",
  "estimate_sent",
  "follow_up_later",
];

export const isOpen = (l: Lead) => OPEN.includes(l.status);

export const openLeads = (leads: Lead[]) => leads.filter(isOpen);

// Open leads whose follow-up date has passed.
export const overdueFollowUps = (leads: Lead[]) =>
  openLeads(leads).filter((l) => isOverdue(l.next_follow_up_date));

export const dueToday = (leads: Lead[]) =>
  openLeads(leads).filter((l) => daysUntil(l.next_follow_up_date) === 0);

// New leads that have sat untouched for more than 24h.
export const staleNewLeads = (leads: Lead[]) =>
  leads.filter(
    (l) =>
      l.status === "new" &&
      Date.now() - new Date(l.created_at).getTime() > 24 * 3600 * 1000,
  );

export const estimateWaiting = (leads: Lead[]) =>
  leads.filter((l) => l.status === "estimate_sent");

export const followUpLater = (leads: Lead[]) =>
  leads.filter((l) => l.status === "follow_up_later");

export const recentlyCompleted = (leads: Lead[]) =>
  leads
    .filter((l) => l.status === "completed")
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));

// At-risk = open leads that are overdue OR sitting in new / estimate_sent /
// follow_up_later. This is the money that slips away without follow-up.
export const atRiskLeads = (leads: Lead[]) =>
  openLeads(leads).filter(
    (l) =>
      isOverdue(l.next_follow_up_date) ||
      ["new", "estimate_sent", "follow_up_later"].includes(l.status),
  );

// "Lost Money View" — estimated revenue tied up in at-risk leads.
export const revenueAtRisk = (leads: Lead[]) =>
  atRiskLeads(leads).reduce((sum, l) => sum + (l.estimated_value ?? 0), 0);

// Open opportunity value across all open leads.
export const openOpportunityValue = (leads: Lead[]) =>
  openLeads(leads).reduce((sum, l) => sum + (l.estimated_value ?? 0), 0);

// Completed customers still needing a review request.
export const reviewsToRequest = (testimonials: Testimonial[]) =>
  testimonials.filter((t) => t.review_requested && !t.review_received);

export interface CommandLine {
  text: string;
  count: number;
  href: string;
}

// Today's Command — the signature home block. Returns the few things the owner
// should act on now, plus a recommended focus sentence.
export function todaysCommand(
  leads: Lead[],
  testimonials: Testimonial[],
): { lines: CommandLine[]; focus: string } {
  const overdue = overdueFollowUps(leads).length;
  const estimates = estimateWaiting(leads).length;
  const reviews = reviewsToRequest(testimonials).length;
  const stale = staleNewLeads(leads).length;

  const lines: CommandLine[] = [];
  if (overdue)
    lines.push({
      text: `${overdue} lead${overdue > 1 ? "s" : ""} need follow-up`,
      count: overdue,
      href: "/dashboard/follow-ups",
    });
  if (estimates)
    lines.push({
      text: `${estimates} estimate${estimates > 1 ? "s are" : " is"} waiting for a response`,
      count: estimates,
      href: "/dashboard/follow-ups",
    });
  if (reviews)
    lines.push({
      text: `${reviews} completed customer${reviews > 1 ? "s" : ""} need${reviews > 1 ? "" : "s"} a review request`,
      count: reviews,
      href: "/dashboard/reviews",
    });
  if (stale)
    lines.push({
      text: `${stale} new lead${stale > 1 ? "s have" : " has"} gone uncontacted over 24h`,
      count: stale,
      href: "/dashboard/leads?status=new",
    });

  let focus = "You're all caught up — nice work.";
  if (overdue) focus = "Recommended focus: clear overdue follow-ups first.";
  else if (estimates)
    focus = "Recommended focus: chase the estimates waiting on a response.";
  else if (stale)
    focus = "Recommended focus: contact the new leads before they go cold.";
  else if (reviews)
    focus = "Recommended focus: request reviews from happy customers.";

  return { lines, focus };
}
