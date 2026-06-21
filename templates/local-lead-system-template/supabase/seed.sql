-- Seed one business so the template runs out of the box.
-- 1. Replace owner_email with the email you'll log in with (create that user in
--    Supabase Auth -> Users, or via the signup flow).
-- 2. Copy the printed id into NEXT_PUBLIC_BUSINESS_ID in .env.local.

insert into public.businesses (id, business_name, owner_name, owner_email, phone, website_url)
values (
  '00000000-0000-0000-0000-000000000001',
  'Demo Pressure Washing Co.',
  'Owner Name',
  'owner@example.com',          -- <-- change to your Supabase Auth user's email
  '(555) 123-4567',
  'https://example.com'
)
on conflict (id) do nothing;

-- A couple of sample leads so the dashboard isn't empty.
insert into public.leads (business_id, name, email, phone, service_requested, message, status, priority, estimated_value, next_follow_up_date)
values
  ('00000000-0000-0000-0000-000000000001', 'Sarah Martinez', 'sarah@example.com', '555-0101', 'Driveway & Concrete', 'Need a quote for my driveway this week.', 'estimate_sent', 'high', 350, current_date),
  ('00000000-0000-0000-0000-000000000001', 'James Reed', 'james@example.com', '555-0102', 'House & Siding Wash', 'Two-story house, lots of mildew.', 'new', 'medium', 500, current_date + 2),
  ('00000000-0000-0000-0000-000000000001', 'Maria Lopez', 'maria@example.com', '555-0103', 'Decks & Fences', 'Deck refinish prep.', 'completed', 'medium', 280, null)
on conflict do nothing;
