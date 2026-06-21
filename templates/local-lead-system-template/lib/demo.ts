// ----------------------------------------------------------------------------
// DEMO MODE DATA
// When NEXT_PUBLIC_DEMO_MODE=true the whole app runs on this in-memory data —
// no Supabase, no login required. Use it to show the system to a prospect
// without touching real client data. Pick which demo business is active with
// NEXT_PUBLIC_DEMO_BUSINESS (slug below); defaults to "detailing".
//
// Pure data only — safe to import anywhere. Dates are relative to "today" so
// the Today's Command / overdue / at-risk views always look alive.
// ----------------------------------------------------------------------------

import type {
  Business,
  Lead,
  Note,
  Task,
  Testimonial,
  Customer,
} from "./types";

function iso(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString();
}
function dateStr(daysOffset: number): string {
  return iso(daysOffset).slice(0, 10);
}

interface DemoBusinessDef {
  slug: string;
  name: string;
  owner_name: string;
  owner_email: string;
  phone: string;
  services: string[];
}

export const DEMO_BUSINESSES: DemoBusinessDef[] = [
  {
    slug: "detailing",
    name: "San Diego Mobile Detailing",
    owner_name: "Marcus Lane",
    owner_email: "owner@sdmobiledetailing.com",
    phone: "(619) 555-0142",
    services: ["Full Detail", "Interior Only", "Ceramic Coating", "Fleet"],
  },
  {
    slug: "medspa",
    name: "Coastline Med Spa",
    owner_name: "Dr. Elena Rivas",
    owner_email: "owner@coastlinemedspa.com",
    phone: "(760) 555-0198",
    services: ["Consultation", "Facial", "Injectables", "Membership"],
  },
  {
    slug: "security",
    name: "Vanguard Security Training Academy",
    owner_name: "Dee Coleman",
    owner_email: "owner@vanguardtraining.com",
    phone: "(858) 555-0177",
    services: ["Guard Card Course", "Firearms Permit", "Corporate", "Renewal"],
  },
  {
    slug: "cleaning",
    name: "Bright Home Cleaning",
    owner_name: "Priya Anand",
    owner_email: "owner@brighthomeclean.com",
    phone: "(619) 555-0123",
    services: ["Standard Clean", "Deep Clean", "Move-Out", "Recurring"],
  },
];

interface DemoDataset {
  business: Business;
  leads: Lead[];
  notes: Note[];
  tasks: Task[];
  testimonials: Testimonial[];
  customers: Customer[];
}

// Deterministic dataset spanning the whole pipeline so every screen has signal.
function buildDataset(def: DemoBusinessDef): DemoDataset {
  const bid = `demo-${def.slug}`;
  const s = def.services;

  const business: Business = {
    id: bid,
    business_name: def.name,
    owner_name: def.owner_name,
    owner_email: def.owner_email,
    phone: def.phone,
    website_url: `https://${def.slug}.example.com`,
    created_at: iso(-220),
  };

  const lead = (
    n: number,
    name: string,
    status: Lead["status"],
    priority: Lead["priority"],
    service: string,
    value: number | null,
    createdDays: number,
    followUpDays: number | null,
    message: string,
    ai?: { summary: string; next: string; reply: string },
  ): Lead => ({
    id: `${bid}-l${n}`,
    business_id: bid,
    name,
    email: `${name.split(" ")[0].toLowerCase()}@example.com`,
    phone: "(555) 555-01" + String(10 + n),
    service_requested: service,
    message,
    source: n % 3 === 0 ? "referral" : "website",
    status,
    priority,
    estimated_value: value,
    ai_summary: ai?.summary ?? null,
    ai_next_step: ai?.next ?? null,
    ai_draft_reply: ai?.reply ?? null,
    next_follow_up_date: followUpDays === null ? null : dateStr(followUpDays),
    last_contacted_at: status === "new" ? null : iso(createdDays + 1),
    created_at: iso(createdDays),
    updated_at: iso(createdDays + 1),
  });

  const leads: Lead[] = [
    lead(1, "Sarah Martinez", "estimate_sent", "high", s[0], 350, -4, -1,
      "Need a quote this week, ideally before the weekend.",
      {
        summary: `Sarah wants a ${s[0].toLowerCase()} and needs availability this week.`,
        next: "Send the estimate and confirm a weekend slot.",
        reply: "Hi Sarah, thanks for reaching out! I can get you on the schedule this weekend — sending your estimate now.",
      }),
    lead(2, "James Reed", "new", "medium", s[1], 180, -2, 0,
      "Saw your work on a neighbor's place. What's pricing?"),
    lead(3, "Maria Lopez", "new", "high", s[2], 900, -3, -1,
      "Looking for the premium option. Two vehicles."),
    lead(4, "David Chen", "contacted", "medium", s[0], 300, -6, 1,
      "Following up on our call — checking availability."),
    lead(5, "Aisha Bello", "estimate_sent", "high", s[3], 1200, -8, -2,
      "Need a recurring/fleet arrangement for 4 units."),
    lead(6, "Tom Becker", "booked", "medium", s[0], 350, -10, 3,
      "Booked for next week, confirmed deposit."),
    lead(7, "Nina Park", "follow_up_later", "low", s[1], 150, -14, -3,
      "Maybe in a month or two, circling back later."),
    lead(8, "Greg Hill", "completed", "medium", s[0], 400, -16, null,
      "Job done, very happy with the result."),
    lead(9, "Olivia Stone", "lost", "low", s[1], 0, -20, null,
      "Went with someone cheaper this time."),
  ];

  const notes: Note[] = [
    { id: `${bid}-n1`, lead_id: `${bid}-l1`, note: "Called, left voicemail. Texting estimate.", created_by: def.owner_email, created_at: iso(-3) },
    { id: `${bid}-n2`, lead_id: `${bid}-l8`, note: "Completed. Ask for a review.", created_by: def.owner_email, created_at: iso(-15) },
  ];

  const tasks: Task[] = [
    { id: `${bid}-t1`, business_id: bid, lead_id: `${bid}-l1`, task_type: "follow_up", description: "Follow up with Sarah Martinez", due_date: dateStr(-1), completed: false, created_at: iso(-4) },
    { id: `${bid}-t2`, business_id: bid, lead_id: `${bid}-l5`, task_type: "send_quote", description: "Send fleet quote to Aisha Bello", due_date: dateStr(-2), completed: false, created_at: iso(-8) },
    { id: `${bid}-t3`, business_id: bid, lead_id: `${bid}-l8`, task_type: "request_review", description: "Ask Greg Hill for a review", due_date: dateStr(0), completed: false, created_at: iso(-15) },
    { id: `${bid}-t4`, business_id: bid, lead_id: `${bid}-l6`, task_type: "check_in", description: "Confirm appointment with Tom Becker", due_date: dateStr(2), completed: false, created_at: iso(-9) },
  ];

  const testimonials: Testimonial[] = [
    { id: `${bid}-r1`, business_id: bid, lead_id: `${bid}-l8`, customer_name: "Greg Hill", review_requested: true, review_received: false, testimonial_text: null, permission_to_use: false, created_at: iso(-15) },
  ];

  const customers: Customer[] = [
    { id: `${bid}-c1`, business_id: bid, lead_id: `${bid}-l8`, name: "Greg Hill", email: "greg@example.com", phone: "(555) 555-0118", first_service: s[0], lifetime_value: 400, last_job_at: iso(-15), created_at: iso(-16) },
    { id: `${bid}-c2`, business_id: bid, lead_id: null, name: "Rachel Kim", email: "rachel@example.com", phone: "(555) 555-0120", first_service: s[1], lifetime_value: 720, last_job_at: iso(-40), created_at: iso(-120) },
  ];

  return { business, leads, notes, tasks, testimonials, customers };
}

const DATASETS: Record<string, DemoDataset> = Object.fromEntries(
  DEMO_BUSINESSES.map((b) => [b.slug, buildDataset(b)]),
);

export function activeDemoSlug(): string {
  const slug = process.env.NEXT_PUBLIC_DEMO_BUSINESS;
  return slug && DATASETS[slug] ? slug : "detailing";
}

export function demoDataset(): DemoDataset {
  return DATASETS[activeDemoSlug()];
}
