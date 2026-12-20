-- Run this in Supabase: SQL Editor -> New query -> paste this whole file -> Run
-- This creates the tables and loads the current catalog.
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
-- Current storefront catalog. Safe to re-run.
insert into products (slug,name,style,leather,leather_label,color_name,price,rating,reviews,category,featured,sort,active) values
('classic-black-letterman','Classic Black Letterman','varsity','cow','Melton wool + cowhide','Black',279,4.9,100,'varsity-jackets',true,1,true),
('black-white-letterman','Black & White Letterman','varsity','cow','Melton wool + cowhide','Grey',279,4.8,100,'varsity-jackets',true,2,true),
('burgundy-gold-varsity','Burgundy & Gold Varsity','varsity','cow','Melton wool + cowhide','Burgundy',289,4.9,100,'varsity-jackets',true,3,true),
('navy-white-letterman','Navy & White Letterman','varsity','cow','Melton wool + cowhide','Navy',279,4.8,100,'varsity-jackets',true,4,true),
('royal-cream-varsity','Navy Cream Varsity','varsity','lamb','Melton wool + lambskin','Cream',309,4.7,100,'varsity-jackets',true,5,true),
('olive-leather-varsity','Olive Leather Varsity','varsity','cow','Melton wool + cowhide','Olive',289,4.6,100,'varsity-jackets',true,6,true),
('cognac-heritage-varsity','Cognac Heritage Varsity','varsity','buff','Melton wool + buffalo','Cognac',319,4.8,100,'varsity-jackets',true,7,true),
('red-black-letterman','Red & Black Letterman','varsity','cow','Melton wool + cowhide','Red',279,4.7,100,'varsity-jackets',true,8,true),
('all-black-leather-varsity','All-Black Leather Varsity','varsity','cow','Full cowhide','Black',349,4.9,100,'varsity-jackets',true,9,true),
('tan-brown-varsity','Tan Brown Varsity','varsity','goat','Melton wool + goatskin','Tan',299,4.5,100,'varsity-jackets',true,10,true),
('dark-brown-letterman','Dark Brown Letterman','varsity','cow','Melton wool + cowhide','Dark Brown',289,4.6,100,'varsity-jackets',true,11,true),
('cream-burgundy-varsity','Cream Burgundy Varsity','varsity','lamb','Melton wool + lambskin','Burgundy',309,4.8,100,'varsity-jackets',true,12,true),
('grey-navy-varsity','Grey Navy Varsity','varsity','cow','Melton wool + cowhide','Navy',279,4.7,100,'varsity-jackets',true,13,true),
('vegan-black-varsity','Vegan Black Varsity','varsity','pu','Melton wool + vegan PU','Black',229,4.4,100,'varsity-jackets',true,14,true),
('black-lambskin-bomber','Black Lambskin Leather Bomber','bomber','lamb','Leather','Black',329,4.9,214,'bomber-jackets',false,15,true),
('brown-cowhide-bomber','Dark Brown Cowhide Bomber','bomber','cow','Leather','Dark Brown',299,4.8,167,'bomber-jackets',false,16,true),
('cognac-goatskin-bomber','Cognac Goatskin Bomber','bomber','goat','Leather','Cognac',319,4.8,98,'bomber-jackets',false,17,true),
('camel-suede-bomber','Camel Suede Bomber','bomber','suede','Suede','Camel',289,4.7,121,'bomber-jackets',false,18,true),
('black-suede-bomber','Black Suede Bomber','bomber','suede','Suede','Black',289,4.8,88,'bomber-jackets',false,19,true),
('red-satin-bomber','Red Satin Bomber','bomber','pu','Satin','Red',129,4.7,143,'bomber-jackets',false,20,true),
('sky-blue-satin-bomber','Sky Blue Satin Bomber','bomber','pu','Satin','Sky Blue',129,4.6,76,'bomber-jackets',false,21,true),
('black-nylon-bomber','Black Nylon Flight Bomber','bomber','pu','Nylon','Black',139,4.8,190,'bomber-jackets',false,22,true),
('olive-nylon-bomber','Olive MA-1 Nylon Bomber','bomber','pu','Nylon','Olive',139,4.7,132,'bomber-jackets',false,23,true),
('black-matte-puffer','Black Matte Puffer','puffer','pu','Matte','Black',179,4.8,156,'puffer-jackets',false,24,true),
('navy-matte-puffer','Navy Matte Puffer','puffer','pu','Matte','Navy',179,4.7,104,'puffer-jackets',false,25,true),
('olive-hooded-puffer','Olive Hooded Puffer','puffer','pu','Hooded','Olive',199,4.8,92,'puffer-jackets',false,26,true),
('black-hooded-puffer','Black Hooded Puffer','puffer','pu','Hooded','Black',199,4.9,171,'puffer-jackets',false,27,true),
('cream-hooded-puffer','Cream Hooded Puffer','puffer','pu','Hooded','Cream',209,4.6,63,'puffer-jackets',false,28,true),
('black-glossy-puffer','Black Glossy Puffer','puffer','pu','Glossy','Black',219,4.8,118,'puffer-jackets',false,29,true),
('red-glossy-puffer','Red Glossy Puffer','puffer','pu','Glossy','Red',219,4.7,71,'puffer-jackets',false,30,true),
('silver-glossy-puffer','Silver Glossy Puffer','puffer','pu','Glossy','Silver',229,4.6,54,'puffer-jackets',false,31,true),
('light-wash-trucker','Light Wash Trucker','denim','denim','Light wash','Light blue',109,4.7,138,'denim-jackets',false,32,true),
('mid-wash-trucker','Mid Wash Trucker','denim','denim','Mid wash','Mid blue',109,4.8,201,'denim-jackets',false,33,true),
('dark-indigo-trucker','Dark Indigo Trucker','denim','denim','Dark wash','Indigo',119,4.8,166,'denim-jackets',false,34,true),
('black-denim-trucker','Black Denim Trucker','denim','denim','Dark wash','Black',119,4.7,97,'denim-jackets',false,35,true),
('mid-wash-sherpa','Mid Wash Sherpa Trucker','denim','denim','Sherpa','Mid blue',149,4.9,112,'denim-jackets',false,36,true),
('dark-sherpa','Dark Indigo Sherpa Trucker','denim','denim','Sherpa','Indigo',159,4.8,84,'denim-jackets',false,37,true),
('ecru-denim-trucker','Ecru Denim Trucker','denim','denim','Light wash','Ecru',119,4.6,58,'denim-jackets',false,38,true),
('wl-black-white','Black & White Letterman','varsity','cow','Wool Leather','Black / White',279,4.9,312,'varsity-jackets/wool-leather',false,39,true),
('wl-navy-gold','Navy & Gold Letterman','varsity','cow','Wool Leather','Navy / Cream',279,4.8,201,'varsity-jackets/wool-leather',false,40,true),
('wl-red-black','Red & Black Letterman','varsity','cow','Wool Leather','Red / Black',279,4.8,176,'varsity-jackets/wool-leather',false,41,true),
('wl-royal-white','Royal Blue & White Letterman','varsity','cow','Wool Leather','Royal / White',279,4.9,154,'varsity-jackets/wool-leather',false,42,true),
('wl-green-gold','Forest Green & Gold Letterman','varsity','cow','Wool Leather','Green / Cream',289,4.7,98,'varsity-jackets/wool-leather',false,43,true),
('wl-maroon-cream','Maroon & Cream Letterman','varsity','cow','Wool Leather','Maroon / Cream',289,4.8,121,'varsity-jackets/wool-leather',false,44,true),
('aw-black-grey','Black & Grey Wool Varsity','varsity','suede','All Wool','Black / Grey',199,4.7,143,'varsity-jackets/all-wool',false,45,true),
('aw-navy-grey','Navy & Heather Wool Varsity','varsity','suede','All Wool','Navy / Heather',199,4.7,101,'varsity-jackets/all-wool',false,46,true),
('aw-red-white','Red & White Wool Varsity','varsity','suede','All Wool','Red / White',199,4.8,88,'varsity-jackets/all-wool',false,47,true),
('aw-royal-gold','Royal & Gold Wool Varsity','varsity','suede','All Wool','Royal / Gold',209,4.6,64,'varsity-jackets/all-wool',false,48,true),
('aw-purple-white','Purple & White Wool Varsity','varsity','suede','All Wool','Purple / White',209,4.7,57,'varsity-jackets/all-wool',false,49,true),
('fl-black-black','All-Black Vegan Varsity','varsity','pu','Faux Leather','Black / Black',219,4.6,92,'varsity-jackets/faux-leather',false,50,true),
('fl-navy-white','Navy & White Vegan Varsity','varsity','pu','Faux Leather','Navy / White',219,4.7,77,'varsity-jackets/faux-leather',false,51,true),
('fl-grey-black','Grey & Black Vegan Varsity','varsity','pu','Faux Leather','Grey / Black',219,4.5,51,'varsity-jackets/faux-leather',false,52,true),
('fl-burgundy-cream','Burgundy & Cream Vegan Varsity','varsity','pu','Faux Leather','Burgundy / Cream',229,4.6,46,'varsity-jackets/faux-leather',false,53,true),
('al-black-white','Black & White Leather Varsity','varsity','cow','Full Leather','Black / White',389,4.9,87,'varsity-jackets/all-leather',false,54,true),
('al-brown-cream','Brown & Cream Leather Varsity','varsity','cow','Full Leather','Brown / Cream',389,4.8,64,'varsity-jackets/all-leather',false,55,true),
('al-black-black','All-Black Leather Varsity','varsity','cow','Full Leather','Black / Black',379,4.9,112,'varsity-jackets/all-leather',false,56,true),
('al-red-white','Red & White Leather Varsity','varsity','cow','Full Leather','Red / White',399,4.7,41,'varsity-jackets/all-leather',false,57,true),
('hd-black-grey','Black Hooded Varsity, Grey Hood','varsity','cow','Hooded Style','Black / White',309,4.8,96,'varsity-jackets/hooded',false,58,true),
('hd-navy-navy','Navy Hooded Varsity','varsity','cow','Hooded Style','Navy / Cream',309,4.7,72,'varsity-jackets/hooded',false,59,true),
('hd-red-black','Red Hooded Varsity, Black Hood','varsity','cow','Hooded Style','Red / Black',309,4.7,58,'varsity-jackets/hooded',false,60,true),
('hd-green-cream','Green Hooded Varsity','varsity','cow','Hooded Style','Green / Cream',319,4.6,39,'varsity-jackets/hooded',false,61,true),
('rt-cream-brown','Cream & Brown Retro Varsity','varsity','cow','Retro Style','Cream / Brown',289,4.8,83,'varsity-jackets/retro',false,62,true),
('rt-mustard-navy','Mustard & Navy Retro Varsity','varsity','cow','Retro Style','Mustard / Navy',289,4.7,61,'varsity-jackets/retro',false,63,true),
('rt-olive-tan','Olive & Tan Retro Varsity','varsity','cow','Retro Style','Olive / Tan',299,4.6,44,'varsity-jackets/retro',false,64,true),
('rt-burgundy-cream','Burgundy & Cream Retro Varsity','varsity','cow','Retro Style','Burgundy / Cream',289,4.8,70,'varsity-jackets/retro',false,65,true),
('st-black','Black Satin Varsity','varsity','pu','Polyester Satin','Black',149,4.7,134,'varsity-jackets/satin',false,66,true),
('st-royal','Royal Blue Satin Varsity','varsity','pu','Polyester Satin','Royal Blue',149,4.8,98,'varsity-jackets/satin',false,67,true),
('st-red','Red Satin Varsity','varsity','pu','Polyester Satin','Red',149,4.7,87,'varsity-jackets/satin',false,68,true),
('st-pink','Pink Satin Varsity','varsity','pu','Polyester Satin','Pink',149,4.6,52,'varsity-jackets/satin',false,69,true),
('st-gold','Gold Satin Varsity','varsity','pu','Polyester Satin','Gold',159,4.6,33,'varsity-jackets/satin',false,70,true),
('fc-grey-navy','Heather Grey & Navy Fleece Varsity','varsity','suede','Cotton Fleece','Grey / Navy',129,4.6,76,'varsity-jackets/fleece',false,71,true),
('fc-black-white','Black & White Fleece Varsity','varsity','suede','Cotton Fleece','Black / White',129,4.7,63,'varsity-jackets/fleece',false,72,true),
('fc-navy-grey','Navy & Grey Fleece Varsity','varsity','suede','Cotton Fleece','Navy / Grey',129,4.6,48,'varsity-jackets/fleece',false,73,true),
('fc-cream-green','Cream & Green Fleece Varsity','varsity','suede','Cotton Fleece','Cream / Green',139,4.5,29,'varsity-jackets/fleece',false,74,true),
('tw-khaki-navy','Khaki & Navy Twill Varsity','varsity','pu','Cotton Twill','Khaki / Navy',139,4.6,54,'varsity-jackets/cotton-twill',false,75,true),
('tw-black','Black Twill Varsity','varsity','pu','Cotton Twill','Black',139,4.7,61,'varsity-jackets/cotton-twill',false,76,true),
('tw-olive-cream','Olive & Cream Twill Varsity','varsity','pu','Cotton Twill','Olive / Cream',139,4.5,33,'varsity-jackets/cotton-twill',false,77,true),
('tw-navy-red','Navy & Red Twill Varsity','varsity','pu','Cotton Twill','Navy / Red',149,4.6,27,'varsity-jackets/cotton-twill',false,78,true)
on conflict (slug) do update set
  name = excluded.name,
  style = excluded.style,
  leather = excluded.leather,
  leather_label = excluded.leather_label,
  color_name = excluded.color_name,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  category = excluded.category,
  featured = excluded.featured,
  sort = excluded.sort,
  active = true;

update products set active = false
where slug in ('midnight-biker','cognac-racer','olive-bomber','heritage-trucker','burgundy-varsity','cafe-long-coat','suede-trucker','vegan-moto');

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
