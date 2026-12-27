-- Explore India - Complete Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Enable required extensions
create extension if not exists "pgcrypto";

-- ==========================================
-- 1. PROFILES
-- ==========================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ==========================================
-- 2. DESTINATIONS
-- ==========================================
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text not null,
  region text not null,
  theme_key text not null,
  primary_color text not null,
  accent_color text not null,
  bg_tint text not null,
  overview text not null,
  best_time_to_visit text not null,
  estimated_duration text not null,
  hero_image_url text,
  gallery_urls text[] default '{}',
  popular_attractions jsonb not null default '[]'::jsonb,
  travel_experiences jsonb not null default '[]'::jsonb,
  coordinates jsonb not null default '{}'::jsonb,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_destinations_slug on public.destinations(slug);
create index if not exists idx_destinations_featured on public.destinations(featured, sort_order);

-- ==========================================
-- 3. TOUR PACKAGES
-- ==========================================
create table if not exists public.tour_packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  destination_id uuid references public.destinations(id) on delete set null,
  destination_slug text not null,
  title text not null,
  subtitle text,
  duration_days int not null check (duration_days > 0),
  duration_nights int not null check (duration_nights >= 0),
  price_inr int not null check (price_inr >= 0),
  price_label text,
  group_size text,
  difficulty text,
  highlights text[] not null default '{}',
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  itinerary jsonb not null default '[]'::jsonb,
  hero_image_url text,
  featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_tour_packages_slug on public.tour_packages(slug);
create index if not exists idx_tour_packages_destination_slug on public.tour_packages(destination_slug);
create index if not exists idx_tour_packages_active_featured on public.tour_packages(is_active, featured);

-- ==========================================
-- 4. INQUIRIES
-- ==========================================
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text not null,
  preferred_destination text not null,
  travellers_count int not null check (travellers_count > 0),
  travel_start_date date not null,
  travel_duration text not null,
  budget text not null,
  additional_requirements text,
  status text not null default 'Pending' check (
    status in ('Pending', 'Contacted', 'Quotation Sent', 'Confirmed', 'Cancelled')
  ),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inquiries_status on public.inquiries(status);
create index if not exists idx_inquiries_created_at on public.inquiries(created_at desc);
create index if not exists idx_inquiries_destination on public.inquiries(preferred_destination);
create index if not exists idx_inquiries_user_id on public.inquiries(user_id);

-- ==========================================
-- 5. QUOTATIONS
-- ==========================================
create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references public.inquiries(id) on delete cascade,
  quotation_number text unique not null,
  customer_name text not null,
  customer_email text not null,
  destination text not null,
  travel_dates text not null,
  travellers_count int not null check (travellers_count > 0),
  hotel_details text,
  travel_details text,
  total_price_inr numeric(12, 2) not null check (total_price_inr >= 0),
  terms_and_conditions text,
  status text not null default 'Draft' check (
    status in ('Draft', 'Sent', 'Accepted', 'Declined')
  ),
  sent_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_quotations_inquiry_id on public.quotations(inquiry_id);
create index if not exists idx_quotations_status on public.quotations(status);

-- ==========================================
-- 6. QUOTATION ITEMS (Day-wise Itinerary)
-- ==========================================
create table if not exists public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  day_number int not null check (day_number > 0),
  title text not null,
  description text not null,
  accommodation text,
  meals text,
  item_cost_inr numeric(12, 2) not null default 0 check (item_cost_inr >= 0),
  sort_order int not null default 0
);

create index if not exists idx_quotation_items_quotation_id on public.quotation_items(quotation_id, sort_order);

-- ==========================================
-- FUNCTIONS & TRIGGERS
-- ==========================================
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_updated_at_profiles on public.profiles;
create trigger set_updated_at_profiles before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_destinations on public.destinations;
create trigger set_updated_at_destinations before update on public.destinations
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_tour_packages on public.tour_packages;
create trigger set_updated_at_tour_packages before update on public.tour_packages
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_inquiries on public.inquiries;
create trigger set_updated_at_inquiries before update on public.inquiries
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_quotations on public.quotations;
create trigger set_updated_at_quotations before update on public.quotations
  for each row execute function public.handle_updated_at();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Admin helper for RLS
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================
alter table public.profiles enable row level security;
alter table public.destinations enable row level security;
alter table public.tour_packages enable row level security;
alter table public.inquiries enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;

-- Profiles policies
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Admins can manage all profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- Destinations policies (public read, admin write)
create policy "Public can read destinations"
  on public.destinations for select
  using (true);

create policy "Admins can manage destinations"
  on public.destinations for all
  using (public.is_admin())
  with check (public.is_admin());

-- Tour packages policies (public read active, admin write)
create policy "Public can read active tour packages"
  on public.tour_packages for select
  using (is_active = true or public.is_admin());

create policy "Admins can manage tour packages"
  on public.tour_packages for all
  using (public.is_admin())
  with check (public.is_admin());

-- Inquiries policies (public insert with Pending status, admin read/update/delete)
create policy "Anyone can submit a pending inquiry"
  on public.inquiries for insert
  with check (status = 'Pending');

create policy "Admins can view inquiries"
  on public.inquiries for select
  using (public.is_admin());

create policy "Customers can view own inquiries"
  on public.inquiries for select
  using (
    user_id = auth.uid()
    or email = coalesce(auth.jwt()->>'email', '')
  );

create policy "Admins can update inquiries"
  on public.inquiries for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete inquiries"
  on public.inquiries for delete
  using (public.is_admin());

-- Quotations & items policies (admin only)
create policy "Admins can manage quotations"
  on public.quotations for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can manage quotation items"
  on public.quotation_items for all
  using (public.is_admin())
  with check (public.is_admin());
