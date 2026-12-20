-- Run this in Supabase: SQL Editor -> New query -> paste this file -> Run
-- Customer accounts are optional. Guest checkout still works.
-- Carts and profiles are only touched by the Node server (service role).

alter table orders add column if not exists user_id uuid references auth.users(id) on delete set null;

do $$
declare r record;
begin
  for r in
    select conname
    from pg_constraint
    where conrelid = 'orders'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%quantity%'
  loop
    execute format('alter table orders drop constraint %I', r.conname);
  end loop;
end $$;

alter table orders add constraint orders_quantity_check check (quantity between 1 and 50);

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
create index if not exists orders_created_idx on orders (created_at desc);
create index if not exists profiles_email_idx on profiles (email);
