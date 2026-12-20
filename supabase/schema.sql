-- Run this in Supabase: SQL Editor -> New query -> paste this file, then supabase/seed.sql -> Run
-- Service role stays on the Node server. The browser never writes orders.

create table if not exists products (
  id bigint generated always as identity primary key,
  slug text unique not null,
  name text not null,
  style text not null,
  leather text not null,
  leather_label text,
  color_name text not null,
  price int not null check (price >= 0),
  rating numeric(2,1) default 4.5,
  reviews int not null default 0,
  category text,
  featured boolean not null default false,
  sort int default 0,
  active boolean default true,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table products add column if not exists reviews int not null default 0;
alter table products add column if not exists category text;
alter table products add column if not exists featured boolean not null default false;
alter table products add column if not exists images jsonb not null default '[]'::jsonb;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create table if not exists orders (
  id bigint generated always as identity primary key,
  order_code text unique not null,
  customer jsonb not null,
  design jsonb not null,
  quantity int not null check (quantity between 1 and 10),
  total numeric(10,2) not null,
  payment text not null,
  notes text default '',
  status text not null default 'new',
  kind text not null default 'design',
  product_slug text,
  size text,
  created_at timestamptz default now()
);

alter table orders add column if not exists kind text not null default 'design';
alter table orders add column if not exists product_slug text;
alter table orders add column if not exists size text;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'orders_status_check'
  ) then
    alter table orders add constraint orders_status_check
      check (status in ('new', 'confirmed', 'in_production', 'shipped', 'delivered'));
  end if;
  if not exists (
    select 1 from pg_constraint where conname = 'orders_kind_check'
  ) then
    alter table orders add constraint orders_kind_check
      check (kind in ('design', 'catalog'));
  end if;
end $$;

-- orders.status flow: new -> confirmed -> in_production -> shipped -> delivered

create table if not exists enquiries (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('bulk', 'contact')),
  email text not null,
  payload jsonb not null,
  status text not null default 'new',
  created_at timestamptz default now()
);

create table if not exists newsletter_signups (
  id bigint generated always as identity primary key,
  email text unique not null,
  offer text not null default 'first-order-10',
  created_at timestamptz default now()
);

alter table products enable row level security;
alter table orders enable row level security;
alter table enquiries enable row level security;
alter table newsletter_signups enable row level security;

-- Anyone can read active products. Orders, enquiries, and newsletter rows have no public policies:
-- only the Node backend (service role key) can touch them.
drop policy if exists "public read active products" on products;
create policy "public read active products" on products for select using (active);

create index if not exists products_style_idx on products (style);
create index if not exists products_featured_idx on products (featured);
create index if not exists orders_created_idx on orders (created_at desc);
create index if not exists enquiries_created_idx on enquiries (created_at desc);

alter table orders add column if not exists user_id uuid references auth.users(id) on delete set null;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text not null default '',
  created_at timestamptz default now()
);

create table if not exists carts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  items jsonb not null default '{"catalog":[],"design":[]}'::jsonb,
  updated_at timestamptz default now()
);

alter table profiles enable row level security;
alter table carts enable row level security;

create index if not exists orders_user_idx on orders (user_id);
create index if not exists profiles_email_idx on profiles (email);
