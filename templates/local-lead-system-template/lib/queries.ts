// Server-side data-access layer. Every dashboard screen reads through these so
// Demo Mode (in-memory fake data) and live mode (Supabase, RLS-scoped to the
// logged-in owner) share one interface. Mutations live in app/dashboard/actions.ts.

import { createClient } from "./supabase/server";
import { isDemoMode } from "./demo-mode";
import { demoDataset } from "./demo";
import type {
  Business,
  Lead,
  Note,
  Task,
  Testimonial,
  Customer,
} from "./types";

export { isDemoMode };

const businessId = () => process.env.NEXT_PUBLIC_BUSINESS_ID;

export async function getOwnerEmail(): Promise<string> {
  if (isDemoMode()) return demoDataset().business.owner_email;
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.email ?? "";
}

export async function getBusiness(): Promise<Business | null> {
  if (isDemoMode()) return demoDataset().business;
  const supabase = createClient();
  const { data } = await supabase
    .from("businesses")
    .select("*")
    .eq("id", businessId())
    .maybeSingle();
  return (data as Business) ?? null;
}

export async function getLeads(): Promise<Lead[]> {
  if (isDemoMode()) return demoDataset().leads;
  const supabase = createClient();
  const { data } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });
  return (data ?? []) as Lead[];
}

export async function getLead(id: string): Promise<Lead | null> {
  if (isDemoMode()) return demoDataset().leads.find((l) => l.id === id) ?? null;
  const supabase = createClient();
  const { data } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  return (data as Lead) ?? null;
}

export async function getNotes(leadId: string): Promise<Note[]> {
  if (isDemoMode())
    return demoDataset()
      .notes.filter((n) => n.lead_id === leadId)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  const supabase = createClient();
  const { data } = await supabase
    .from("notes")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false });
  return (data ?? []) as Note[];
}

export async function getTasks(): Promise<Task[]> {
  if (isDemoMode())
    return [...demoDataset().tasks].sort((a, b) =>
      (a.due_date ?? "").localeCompare(b.due_date ?? ""),
    );
  const supabase = createClient();
  const { data } = await supabase
    .from("tasks")
    .select("*")
    .order("due_date", { ascending: true });
  return (data ?? []) as Task[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (isDemoMode()) return demoDataset().testimonials;
  const supabase = createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });
  return (data ?? []) as Testimonial[];
}

export async function getCustomers(): Promise<Customer[]> {
  if (isDemoMode()) return demoDataset().customers;
  const supabase = createClient();
  const { data } = await supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });
  return (data ?? []) as Customer[];
}
