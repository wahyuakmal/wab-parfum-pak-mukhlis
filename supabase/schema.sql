-- LA REINE — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Run this script in the Supabase SQL Editor before running seed.sql.

create extension if not exists "pgcrypto";

-- 1. Admin Users Allowlist (prevents unauthorized authenticated users from managing store data)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

create policy "Admins can view own admin entry"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id);

-- 2. Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text default '',
  image_url text default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "Public can read active categories"
  on public.categories
  for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

create policy "Admins can manage categories"
  on public.categories
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Collections
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  subtitle text default '',
  description text default '',
  image_url text default '',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.collections enable row level security;

create policy "Public can read active collections"
  on public.collections
  for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

create policy "Admins can manage collections"
  on public.collections
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  subtitle text default '',
  description text not null,
  price numeric(12, 2) not null check (price >= 0),
  category text not null,
  collection text not null,
  aroma_family text not null,
  images text[] not null default '{}',
  fragrance_notes jsonb not null default '{"top": [], "middle": [], "base": []}'::jsonb,
  size text not null default '100 ml',
  sizes jsonb not null default '[]'::jsonb,
  longevity text default '10 - 12 Hours',
  concentration text default 'Extrait de Parfum',
  character_tags text[] not null default '{}',
  occasion_tags text[] not null default '{}',
  intensity text not null default 'Rich',
  stock integer not null default 0 check (stock >= 0),
  shopee_url text,
  is_best_seller boolean not null default false,
  is_new_arrival boolean not null default false,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Public can read active products"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

create policy "Admins can insert products"
  on public.products
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update products"
  on public.products
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete products"
  on public.products
  for delete
  to authenticated
  using (public.is_admin());

-- 5. Site Settings (singleton row id = 'default')
create table if not exists public.site_settings (
  id text primary key default 'default',
  announcement_text text not null default 'Gratis Ongkir Ekspres untuk Pembelian Minimal 3 Botol — Koleksi Eksklusif IDR 35.000',
  announcement_active boolean not null default true,
  hero_headline text not null default 'SCENT THAT DEFINES YOU.',
  hero_subheadline text not null default 'Diracik dari esens botani langka dan dikemas dalam kaca obsidian. LA REINE menghadirkan haute parfumerie kontemporer untuk karakter yang berkelas.',
  hero_cta_text text not null default 'JELAJAHI KOLEKSI',
  hero_image_url text not null default '/images/hero-flacon.jpg',
  brand_intro_title text not null default 'Atelier Kemewahan yang Tenang dan Berkarakter',
  brand_intro_body text not null default 'Lahir dari penghormatan terhadap resin malam yang langka, sitrus perasan dingin, dan kayu-kayuan mulia, LA REINE menyuling kenangan menjadi arsitektur aroma.',
  brand_intro_image_url text not null default '/images/brand-intro.jpg',
  featured_collection_slug text not null default 'Signature Collection',
  featured_collection_title text not null default 'KOLEKSI SIGNATURE OBSIDIAN',
  featured_collection_description text not null default 'Lima Extrait de Parfum berkonsentrasi tinggi dalam botol kristal asap berdesain tegas. Seimbang untuk bertahan anggun dari senja hingga fajar.',
  featured_collection_image_url text not null default '/images/featured-collection.jpg',
  philosophy_title text not null default 'Hadir Berwibawa Tanpa Berlebihan',
  philosophy_body text not null default 'Kami percaya kemewahan sejati berbisik sebelum memikat. Setiap kreasi LA REINE diracik dalam batch kecil demi ketahanan dan keanggunan yang abadi.',
  logo_url text default '/logo-la-reine.png',
  instagram_url text default '',
  tiktok_url text default '',
  shopee_store_url text default '',
  contact_email text default 'concierge@lareineparfums.com',
  contact_phone text default '+62 21 5550 1890',
  contact_address text default 'Senopati Atelier No. 18, Jakarta Selatan',
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

create policy "Admins can update site settings"
  on public.site_settings
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 6. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;

create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

create policy "Admins can view newsletter subscribers"
  on public.newsletter_subscribers
  for select
  to authenticated
  using (public.is_admin());

create policy "Admins can delete newsletter subscribers"
  on public.newsletter_subscribers
  for delete
  to authenticated
  using (public.is_admin());

-- 7. Cart & Shopee Click Activity Log (non-payment telemetry for admin summary)
create table if not exists public.cart_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('add_to_cart', 'shopee_redirect', 'cart_checkout_opened')),
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  size text default '',
  quantity integer not null default 1,
  subtotal numeric(12, 2) not null default 0,
  shopee_url text,
  created_at timestamptz not null default now()
);

alter table public.cart_events enable row level security;

create policy "Public can log cart activity"
  on public.cart_events
  for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view cart activity"
  on public.cart_events
  for select
  to authenticated
  using (public.is_admin());

-- 8. Storage Bucket for Product & Editorial Images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public can read product images"
  on storage.objects
  for select
  to public
  using (bucket_id = 'product-images');

create policy "Admins can upload product images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

create policy "Admins can update product images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

create policy "Admins can delete product images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
