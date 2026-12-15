-- Run this in Supabase: SQL Editor -> New query -> Run
create table if not exists products (
  id bigint generated always as identity primary key,
  slug text unique not null,
  name text not null,
  style text not null,            -- biker | racer | bomber | trucker | varsity | cafe
  leather text not null,          -- cow | lamb | goat | buff | suede | pu
  leather_label text,
  color_name text not null,       -- must match a colour name in web/lib/jacket.js (COL)
  price int not null check (price >= 0),
  rating numeric(2,1) default 4.5,
  sort int default 0,
  active boolean default true,
  created_at timestamptz default now()
);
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
  created_at timestamptz default now()
);
-- orders.status flow: new -> confirmed -> in_production -> shipped -> delivered
create table if not exists enquiries (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('bulk', 'contact')),
  email text not null,
  payload jsonb not null,
  status text not null default 'new',
  created_at timestamptz default now()
);
alter table products enable row level security;
alter table orders enable row level security;
alter table enquiries enable row level security;
-- Anyone can read active products. Orders have NO policies: only the Node backend (service role key) can touch them.
drop policy if exists "public read active products" on products;
create policy "public read active products" on products for select using (active);

insert into products (slug,name,style,leather,leather_label,color_name,price,rating,sort) values
('midnight-biker','Midnight Biker','biker','cow','Cowhide','Black',289,4.8,1),
('cognac-racer','Cognac Racer','racer','lamb','Lambskin','Cognac',349,4.9,2),
('olive-bomber','Olive Bomber','bomber','goat','Goatskin','Olive',299,4.6,3),
('heritage-trucker','Heritage Trucker','trucker','buff','Buffalo','Tan',319,4.7,4),
('burgundy-varsity','Burgundy Varsity','varsity','cow','Cowhide + wool','Burgundy',309,4.5,5),
('cafe-long-coat','Café Long Coat','cafe','lamb','Lambskin','Black',409,4.9,6),
('suede-trucker','Suede Trucker','trucker','suede','Suede','Cream',304,4.6,7),
('vegan-moto','Vegan Moto','biker','pu','Vegan PU','Grey',229,4.4,8)
on conflict (slug) do nothing;
