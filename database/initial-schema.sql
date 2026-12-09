-- Imóveis de Boa — estrutura inicial do banco Supabase
-- Execute este arquivo no SQL Editor do projeto Supabase.
-- A chave publishable pode ficar no frontend; NUNCA coloque service_role/secret no navegador.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  state text not null default 'RJ',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (name, state)
);

create table if not exists public.neighborhoods (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references public.cities(id) on delete restrict,
  name text not null,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (city_id, name)
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references public.cities(id) on delete restrict,
  neighborhood_id uuid not null references public.neighborhoods(id) on delete restrict,
  title text not null,
  property_type text not null check (property_type in ('Casa', 'Apartamento', 'Cobertura', 'Terreno', 'Comercial', 'Outro')),
  transaction_type text not null default 'Venda' check (transaction_type in ('Venda', 'Aluguel')),
  price numeric(14,2) not null check (price >= 0),
  bedrooms integer not null default 0 check (bedrooms >= 0),
  suites integer not null default 0 check (suites >= 0),
  bathrooms integer not null default 0 check (bathrooms >= 0),
  parking_spots integer not null default 0 check (parking_spots >= 0),
  area_m2 numeric(10,2) not null default 0 check (area_m2 >= 0),
  description text not null default '',
  address text,
  google_maps_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'sold', 'rented', 'archived')),
  featured boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.property_photos (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  display_order integer not null default 0,
  is_cover boolean not null default false,
  created_at timestamptz not null default now(),
  unique (storage_path)
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete set null,
  name text not null,
  phone text not null,
  email text,
  message text,
  source text not null default 'site',
  created_at timestamptz not null default now()
);

create index if not exists neighborhoods_city_id_idx on public.neighborhoods(city_id);
create index if not exists properties_location_idx on public.properties(city_id, neighborhood_id);
create index if not exists properties_public_listing_idx on public.properties(status, created_at desc);
create index if not exists property_photos_property_order_idx on public.property_photos(property_id, display_order);
create index if not exists leads_created_at_idx on public.leads(created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists properties_set_updated_at on public.properties;
create trigger properties_set_updated_at before update on public.properties
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.cities enable row level security;
alter table public.neighborhoods enable row level security;
alter table public.properties enable row level security;
alter table public.property_photos enable row level security;
alter table public.leads enable row level security;

drop policy if exists "Profiles can be read by owner or admin" on public.profiles;
create policy "Profiles can be read by owner or admin"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or public.is_admin());

drop policy if exists "Admins manage profiles" on public.profiles;
create policy "Admins manage profiles"
on public.profiles for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public reads active cities" on public.cities;
create policy "Public reads active cities"
on public.cities for select to anon, authenticated
using (active = true or public.is_admin());

drop policy if exists "Admins manage cities" on public.cities;
create policy "Admins manage cities"
on public.cities for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public reads active neighborhoods" on public.neighborhoods;
create policy "Public reads active neighborhoods"
on public.neighborhoods for select to anon, authenticated
using (
  (active = true and exists (
    select 1 from public.cities c where c.id = city_id and c.active = true
  )) or public.is_admin()
);

drop policy if exists "Admins manage neighborhoods" on public.neighborhoods;
create policy "Admins manage neighborhoods"
on public.neighborhoods for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public reads published properties" on public.properties;
create policy "Public reads published properties"
on public.properties for select to anon, authenticated
using (status = 'published' or public.is_admin());

drop policy if exists "Admins manage properties" on public.properties;
create policy "Admins manage properties"
on public.properties for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public reads photos of published properties" on public.property_photos;
create policy "Public reads photos of published properties"
on public.property_photos for select to anon, authenticated
using (
  exists (
    select 1 from public.properties p
    where p.id = property_id and p.status = 'published'
  ) or public.is_admin()
);

drop policy if exists "Admins manage property photos" on public.property_photos;
create policy "Admins manage property photos"
on public.property_photos for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Anyone can submit a lead" on public.leads;
create policy "Anyone can submit a lead"
on public.leads for insert to anon, authenticated
with check (length(trim(name)) > 0 and length(trim(phone)) > 0);

drop policy if exists "Admins read and manage leads" on public.leads;
create policy "Admins read and manage leads"
on public.leads for all to authenticated
using (public.is_admin()) with check (public.is_admin());

-- Bucket público para exibir fotos dos imóveis. Upload, alteração e exclusão são exclusivos do administrador.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'property-images',
  'property-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view property images" on storage.objects;
create policy "Public can view property images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'property-images');

drop policy if exists "Admins upload property images" on storage.objects;
create policy "Admins upload property images"
on storage.objects for insert to authenticated
with check (bucket_id = 'property-images' and public.is_admin());

drop policy if exists "Admins update property images" on storage.objects;
create policy "Admins update property images"
on storage.objects for update to authenticated
using (bucket_id = 'property-images' and public.is_admin())
with check (bucket_id = 'property-images' and public.is_admin());

drop policy if exists "Admins delete property images" on storage.objects;
create policy "Admins delete property images"
on storage.objects for delete to authenticated
using (bucket_id = 'property-images' and public.is_admin());

-- Localidades iniciais para alimentar os filtros. Podem ser alteradas pelo painel depois.
insert into public.cities (name, state) values
  ('Duque de Caxias', 'RJ'),
  ('Rio de Janeiro', 'RJ'),
  ('São João de Meriti', 'RJ')
on conflict (name, state) do nothing;

insert into public.neighborhoods (city_id, name)
select c.id, n.name
from public.cities c
join (values
  ('Duque de Caxias', 'Centro'),
  ('Duque de Caxias', 'Jardim Primavera'),
  ('Duque de Caxias', 'Xerém'),
  ('Duque de Caxias', 'Vila Maria Helena'),
  ('Rio de Janeiro', 'Campo Grande'),
  ('Rio de Janeiro', 'Recreio dos Bandeirantes'),
  ('Rio de Janeiro', 'Tijuca'),
  ('São João de Meriti', 'Centro'),
  ('São João de Meriti', 'Vilar dos Teles'),
  ('São João de Meriti', 'Coelho da Rocha')
) as n(city_name, name) on n.city_name = c.name
on conflict (city_id, name) do nothing;

-- Depois de criar seu usuário em Authentication > Users, torne-o administrador:
-- update public.profiles
-- set role = 'admin'
-- where id = (select id from auth.users where email = 'SEU_EMAIL_AQUI');
