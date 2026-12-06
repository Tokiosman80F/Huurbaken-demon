-- Leads from the offer form. Run once in the Supabase SQL editor.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  property_type text not null check (property_type in ('apartment','house','apartment_building','mixed_use','commercial')),
  postcode text not null check (postcode ~ '^[0-9]{5}$'),
  city text not null,
  units integer not null check (units between 1 and 500),
  annual_rent integer check (annual_rent >= 0),
  situations text[] not null default '{}',
  name text not null,
  email text not null,
  phone text,
  contact_time text not null check (contact_time in ('morning','afternoon','anytime','email_only')),
  consent boolean not null check (consent),
  locale text not null check (locale in ('nl','en')),
  source_page text
);

-- RLS on, no policies: the anon key can do nothing. Only the service key (server action) inserts.
alter table public.leads enable row level security;
