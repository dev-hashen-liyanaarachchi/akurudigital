-- =============================================================================
-- Akuru Digital Lanka - Supabase PostgreSQL Database Schema
-- Run this SQL inside your Supabase Dashboard -> SQL Editor when ready to
-- switch from hardcoded data to live database storage.
-- =============================================================================

-- 1. Client Inquiries & Project Quote Leads
create table if not exists public.inquiries (
  id uuid default gen_random_uuid() primary key,
  reference_id text unique not null,
  full_name text not null,
  phone_whatsapp text not null,
  email text,
  service_type text not null,
  budget_range text,
  project_details text not null,
  source text default 'website',
  status text default 'new' check (status in ('new', 'contacted', 'in_progress', 'completed', 'archived')),
  created_at timestamptz default now()
);

-- 2. Portfolio Projects Showcase
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  client text not null,
  category text not null,
  year text not null,
  tagline text not null,
  summary text not null,
  challenge text,
  solution text,
  metrics jsonb default '[]'::jsonb,
  tech_stack text[] default '{}',
  accent_from text default '#00d4ff',
  accent_to text default '#8b5cf6',
  live_preview_label text,
  live_url text,
  featured boolean default false,
  created_at timestamptz default now()
);

-- 3. Services Catalog
create table if not exists public.services (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  sinhala_subtitle text,
  category text not null check (category in ('business', 'academic')),
  short_description text not null,
  full_description text,
  icon text default 'Globe',
  highlights text[] default '{}',
  technologies text[] default '{}',
  starting_price_lkr text,
  delivery_estimate text,
  featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 4. Client Testimonials
create table if not exists public.testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  organization text not null,
  quote text not null,
  rating integer default 5 check (rating between 1 and 5),
  project_type text,
  created_at timestamptz default now()
);

-- =============================================================================
-- Row Level Security (RLS) Policies
-- =============================================================================
alter table public.inquiries enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;

-- Public website visitors can submit new inquiries (INSERT only, cannot read other clients' leads)
create policy "Allow public insert on inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

-- Public visitors can read portfolio projects, services, and testimonials
create policy "Allow public read on projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

create policy "Allow public read on services"
  on public.services
  for select
  to anon, authenticated
  using (true);

create policy "Allow public read on testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (true);
