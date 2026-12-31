-- ============================================================================
-- Vijay Tailors — Digital Tailoring & Order Management
-- Supabase PostgreSQL Schema + Row Level Security (RLS)
-- ============================================================================

create extension if not exists "uuid-ossp";

-- 1. PROFILES (Customers, Tailors, Admins)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin', 'tailor')),
  avatar_url text,
  specialty text, -- For tailors (e.g. 'Bespoke Suits', 'Bridal Blouses')
  loyalty_points integer not null default 0,
  referral_code text unique,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'ta')),
  created_at timestamptz not null default now()
);

-- 2. CATEGORIES
create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  name_ta text,
  slug text unique not null,
  description text,
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. FABRICS
create table if not exists public.fabrics (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  material_type text not null, -- Cotton, Linen, Silk, Velvet, Wool, Brocade
  color_name text not null,
  color_hex text not null,
  price_per_meter numeric(10,2) not null default 0,
  stock_meters numeric(10,2) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. DESIGNS CATALOGUE
create table if not exists public.designs (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  slug text unique not null,
  description text,
  occasion text not null default 'Formal', -- Wedding, Festive, Formal, Casual, Party
  base_price numeric(10,2) not null,
  fabric_name text,
  color_name text,
  image_url text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. DIGITAL MEASUREMENTS
create table if not exists public.measurements (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references public.profiles(id) on delete cascade,
  profile_name text not null, -- e.g. 'Self', 'Arjun (Son)', 'Priya'
  relation text not null default 'Self',
  gender text not null default 'Men' check (gender in ('Men', 'Women', 'Kids')),
  chest numeric(5,2),
  waist numeric(5,2),
  hips numeric(5,2),
  shoulder numeric(5,2),
  sleeve_length numeric(5,2),
  shirt_length numeric(5,2),
  neck numeric(5,2),
  trouser_length numeric(5,2),
  inseam numeric(5,2),
  notes text,
  verified_by_tailor boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 6. APPOINTMENTS
create table if not exists public.appointments (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  service_type text not null,
  visit_type text not null default 'shop_visit' check (visit_type in ('shop_visit', 'home_visit')),
  appointment_date date not null,
  time_slot text not null,
  address text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rescheduled', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

-- 7. ORDERS
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text unique not null, -- e.g. VT1024
  customer_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  customer_phone text,
  tailor_id uuid references public.profiles(id) on delete set null,
  tailor_name text,
  measurement_id uuid references public.measurements(id) on delete set null,
  order_type text not null default 'online' check (order_type in ('online', 'walk_in')),
  service_title text not null,
  customization_json jsonb default '{}'::jsonb,
  reference_image_url text,
  is_urgent boolean not null default false,
  subtotal numeric(10,2) not null default 0,
  discount_amount numeric(10,2) not null default 0,
  urgent_fee numeric(10,2) not null default 0,
  total_amount numeric(10,2) not null default 0,
  advance_paid numeric(10,2) not null default 0,
  balance_due numeric(10,2) not null default 0,
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'advance_paid', 'paid')),
  payment_method text default 'UPI',
  current_stage integer not null default 1 check (current_stage between 1 and 8),
  status text not null default 'confirmed',
  expected_delivery date,
  created_at timestamptz not null default now()
);

-- 8. ORDER STAGE LOGS
create table if not exists public.order_stage_logs (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade not null,
  stage_number integer not null,
  stage_label text not null,
  notes text,
  updated_by text,
  created_at timestamptz not null default now()
);

-- 9. WISHLIST
create table if not exists public.wishlist (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references public.profiles(id) on delete cascade not null,
  design_id uuid references public.designs(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  unique(customer_id, design_id)
);

-- 10. COUPONS & OFFERS
create table if not exists public.coupons (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  title text not null,
  discount_type text not null check (discount_type in ('percent', 'flat')),
  discount_value numeric(10,2) not null,
  min_order numeric(10,2) not null default 0,
  valid_until date,
  is_active boolean not null default true
);

-- 11. REVIEWS
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references public.profiles(id) on delete set null,
  customer_name text not null,
  order_id uuid references public.orders(id) on delete set null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

-- 12. TAILOR MATERIAL REQUESTS
create table if not exists public.material_requests (
  id uuid primary key default uuid_generate_v4(),
  tailor_id uuid references public.profiles(id) on delete set null,
  tailor_name text not null,
  order_number text not null,
  fabric_name text not null,
  meters_needed numeric(6,2) not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'issued')),
  created_at timestamptz not null default now()
);

-- 13. SHOP SETTINGS
create table if not exists public.shop_settings (
  id integer primary key default 1,
  shop_name text not null default 'Vijay Tailors',
  tagline text not null default 'Bespoke Tailoring & Luxury Craftsmanship',
  phone text not null default '+91 85089 90099 / +91 97884 99601',
  whatsapp_number text not null default '918508990099',
  email text not null default 'concierge@vijaytailors.in',
  address text not null default '3/45, North Street, Keelapoovani, Srivaikundam, Thoothukudi, 628303',
  working_hours text not null default 'Mon – Sat: 9:30 AM – 8:30 PM | Sun: 10:30 AM – 5:00 PM',
  urgent_fee numeric(10,2) not null default 350,
  advance_percent integer not null default 40
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.fabrics enable row level security;
alter table public.designs enable row level security;
alter table public.measurements enable row level security;
alter table public.appointments enable row level security;
alter table public.orders enable row level security;
alter table public.order_stage_logs enable row level security;
alter table public.wishlist enable row level security;
alter table public.coupons enable row level security;
alter table public.reviews enable row level security;
alter table public.material_requests enable row level security;
alter table public.shop_settings enable row level security;

-- Public read access for catalogue, categories, fabrics, coupons, approved reviews, shop_settings
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read fabrics" on public.fabrics for select using (is_active = true);
create policy "Public read designs" on public.designs for select using (is_active = true);
create policy "Public read coupons" on public.coupons for select using (is_active = true);
create policy "Public read approved reviews" on public.reviews for select using (is_approved = true);
create policy "Public read shop settings" on public.shop_settings for select using (true);

-- Profiles: users can view & update their own profile; admins can view all
create policy "Users view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);

-- Measurements: customers manage own; tailors & admins can view/verify
create policy "Customers manage own measurements" on public.measurements
  for all using (auth.uid() = customer_id);

-- Appointments: customers create/view own
create policy "Customers manage own appointments" on public.appointments
  for all using (auth.uid() = customer_id);

-- Orders: customers view own orders; public tracking by order_number handled via RPC or auth
create policy "Customers view own orders" on public.orders
  for select using (auth.uid() = customer_id);
create policy "Customers create orders" on public.orders
  for insert with check (auth.uid() = customer_id);

-- Wishlist
create policy "Customers manage own wishlist" on public.wishlist
  for all using (auth.uid() = customer_id);
