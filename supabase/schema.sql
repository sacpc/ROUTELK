-- ROUTELK initial Supabase schema
-- Run in Supabase SQL Editor only after creating your project.
-- Keep public route data separate from private user profile data.

create extension if not exists pgcrypto;

create type public.transport_type as enum ('bus', 'train', 'expressway');
create type public.review_status as enum ('pending', 'approved', 'rejected');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table public.routes (
  id uuid primary key default gen_random_uuid(),
  transport_type public.transport_type not null,
  route_code text,
  title text not null,
  origin text not null,
  destination text not null,
  district text not null default 'Galle',
  operator_name text,
  description text,
  source_name text,
  source_url text,
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified','community_reported','operator_confirmed','official_source')),
  last_verified_at timestamptz,
  is_published boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.stops (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  district text not null default 'Galle',
  latitude double precision,
  longitude double precision,
  created_at timestamptz not null default now()
);

create table public.route_stops (
  route_id uuid not null references public.routes(id) on delete cascade,
  stop_id uuid not null references public.stops(id) on delete restrict,
  stop_order integer not null check (stop_order > 0),
  primary key (route_id, stop_id),
  unique (route_id, stop_order)
);

create table public.route_submissions (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid references auth.users(id) on delete set null,
  submitter_name text,
  transport_type public.transport_type not null,
  route_code text,
  origin text not null,
  destination text not null,
  suggested_stops text,
  details text,
  source_url text,
  status public.review_status not null default 'pending',
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  reviewer_note text,
  created_at timestamptz not null default now()
);

create index routes_search_idx on public.routes using gin (
  to_tsvector('english', coalesce(title,'') || ' ' || coalesce(origin,'') || ' ' || coalesce(destination,'') || ' ' || coalesce(route_code,''))
);
create index route_submissions_status_idx on public.route_submissions(status, created_at desc);
create index route_stops_order_idx on public.route_stops(route_id, stop_order);

alter table public.profiles enable row level security;
alter table public.routes enable row level security;
alter table public.stops enable row level security;
alter table public.route_stops enable row level security;
alter table public.route_submissions enable row level security;

-- Public users can read only published routes and their ordered stops.
create policy "Public read published routes" on public.routes
for select using (is_published = true);
create policy "Public read stops for published routes" on public.route_stops
for select using (exists (select 1 from public.routes r where r.id = route_id and r.is_published = true));
create policy "Public read stop directory" on public.stops
for select using (true);

-- Signed-in users may submit suggestions; submissions remain pending.
create policy "Signed-in users submit routes" on public.route_submissions
for insert to authenticated
with check (submitted_by = auth.uid() and status = 'pending');

-- Admin policies must be added only after creating a trusted server-side admin role.
-- Do NOT expose the Supabase service_role key in browser code.
-- Do not allow users to approve their own submissions.
