-- ============================================================================
-- Local Business Lead Retention System — v1 schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).
--
-- Security model:
--   * The public website submits leads through a server route that uses the
--     SERVICE ROLE key (bypasses RLS). Anonymous users have NO direct table
--     access.
--   * The business owner logs in with Supabase Auth. RLS ties every row to the
--     owner via businesses.owner_email = the authenticated user's email.
-- ============================================================================

-- Needed for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. businesses  (supports multiple clients down the line)
-- ---------------------------------------------------------------------------
create table if not exists public.businesses (
  id            uuid primary key default gen_random_uuid(),
  business_name text not null,
  owner_name    text,
  owner_email   text not null,
  phone         text,
  website_url   text,
  created_at    timestamptz not null default now()
);

create index if not exists businesses_owner_email_idx on public.businesses (owner_email);

-- ---------------------------------------------------------------------------
-- 2. leads  (core table)
-- ---------------------------------------------------------------------------
create table if not exists public.leads (
  id                  uuid primary key default gen_random_uuid(),
  business_id         uuid not null references public.businesses (id) on delete cascade,
  name                text not null,
  email               text,
  phone               text,
  service_requested   text,
  message             text,
  source              text default 'website',
  status              text not null default 'new'
                      check (status in ('new','contacted','estimate_sent','booked','completed','lost','follow_up_later')),
  priority            text not null default 'medium'
                      check (priority in ('low','medium','high')),
  estimated_value     numeric,
  ai_summary          text,
  ai_next_step        text,
  ai_draft_reply      text,
  next_follow_up_date date,
  last_contacted_at   timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists leads_business_id_idx on public.leads (business_id);
create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_follow_up_idx on public.leads (next_follow_up_date);

-- ---------------------------------------------------------------------------
-- 3. notes
-- ---------------------------------------------------------------------------
create table if not exists public.notes (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references public.leads (id) on delete cascade,
  note       text not null,
  created_by text,
  created_at timestamptz not null default now()
);

create index if not exists notes_lead_id_idx on public.notes (lead_id);

-- ---------------------------------------------------------------------------
-- 4. tasks  (follow-ups / reminders)
-- ---------------------------------------------------------------------------
create table if not exists public.tasks (
  id          uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  lead_id     uuid references public.leads (id) on delete cascade,
  task_type   text not null default 'follow_up'
              check (task_type in ('follow_up','send_quote','request_review','check_in')),
  description text,
  due_date    date,
  completed   boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists tasks_business_id_idx on public.tasks (business_id);
create index if not exists tasks_due_date_idx on public.tasks (due_date);

-- ---------------------------------------------------------------------------
-- 5. testimonials  (review / testimonial tracking)
-- ---------------------------------------------------------------------------
create table if not exists public.testimonials (
  id                 uuid primary key default gen_random_uuid(),
  business_id        uuid not null references public.businesses (id) on delete cascade,
  lead_id            uuid unique references public.leads (id) on delete set null,
  customer_name      text,
  review_requested   boolean not null default false,
  review_received    boolean not null default false,
  testimonial_text   text,
  permission_to_use  boolean not null default false,
  created_at         timestamptz not null default now()
);

create index if not exists testimonials_business_id_idx on public.testimonials (business_id);

-- ---------------------------------------------------------------------------
-- 6. customers  (leads that became real jobs)
-- ---------------------------------------------------------------------------
create table if not exists public.customers (
  id             uuid primary key default gen_random_uuid(),
  business_id    uuid not null references public.businesses (id) on delete cascade,
  lead_id        uuid unique references public.leads (id) on delete set null,
  name           text not null,
  email          text,
  phone          text,
  first_service  text,
  lifetime_value numeric,
  last_job_at    timestamptz,
  created_at     timestamptz not null default now()
);

create index if not exists customers_business_id_idx on public.customers (business_id);

-- ---------------------------------------------------------------------------
-- 7. monthly_reports  (snapshot of monthly metrics + AI insight)
-- ---------------------------------------------------------------------------
create table if not exists public.monthly_reports (
  id          uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  month       date not null,                 -- first day of the report month
  metrics     jsonb not null default '{}'::jsonb,
  ai_summary  text,
  created_at  timestamptz not null default now(),
  unique (business_id, month)
);

create index if not exists monthly_reports_business_id_idx on public.monthly_reports (business_id);

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.businesses      enable row level security;
alter table public.leads           enable row level security;
alter table public.notes           enable row level security;
alter table public.tasks           enable row level security;
alter table public.testimonials    enable row level security;
alter table public.customers       enable row level security;
alter table public.monthly_reports enable row level security;

-- Helper: businesses owned by the current authenticated user (matched by email).
-- (Anonymous / service-role requests bypass RLS entirely.)

-- businesses ----------------------------------------------------------------
create policy "owner reads own business" on public.businesses
  for select to authenticated
  using (owner_email = (auth.jwt() ->> 'email'));

create policy "owner updates own business" on public.businesses
  for update to authenticated
  using (owner_email = (auth.jwt() ->> 'email'));

-- leads ---------------------------------------------------------------------
create policy "owner manages own leads" on public.leads
  for all to authenticated
  using (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  );

-- notes (ownership via the parent lead's business) --------------------------
create policy "owner manages own notes" on public.notes
  for all to authenticated
  using (
    lead_id in (
      select l.id from public.leads l
      join public.businesses b on b.id = l.business_id
      where b.owner_email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    lead_id in (
      select l.id from public.leads l
      join public.businesses b on b.id = l.business_id
      where b.owner_email = (auth.jwt() ->> 'email')
    )
  );

-- tasks ---------------------------------------------------------------------
create policy "owner manages own tasks" on public.tasks
  for all to authenticated
  using (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  );

-- testimonials --------------------------------------------------------------
create policy "owner manages own testimonials" on public.testimonials
  for all to authenticated
  using (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  );

-- customers -----------------------------------------------------------------
create policy "owner manages own customers" on public.customers
  for all to authenticated
  using (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  );

-- monthly_reports -----------------------------------------------------------
create policy "owner manages own monthly_reports" on public.monthly_reports
  for all to authenticated
  using (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    business_id in (
      select id from public.businesses where owner_email = (auth.jwt() ->> 'email')
    )
  );
