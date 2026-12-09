-- Imóveis de Boa — estatísticas detalhadas de navegação
-- Execute este arquivo no SQL Editor do Supabase antes de publicar a versão do site.
create table if not exists public.site_visit_details (
  visit_id uuid primary key,
  session_id text not null,
  visitor_id text not null,
  page_path text not null,
  property_id uuid references public.properties(id) on delete set null,
  property_title text,
  referrer text,
  source text not null default 'Acesso direto',
  device_type text,
  browser text,
  operating_system text,
  language text,
  timezone text,
  screen_size text,
  city text,
  region text,
  country text,
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists site_visit_details_created_at_idx on public.site_visit_details(created_at desc);
create index if not exists site_visit_details_session_idx on public.site_visit_details(session_id);
create index if not exists site_visit_details_visitor_idx on public.site_visit_details(visitor_id);
create index if not exists site_visit_details_source_idx on public.site_visit_details(source);
create index if not exists site_visit_details_page_idx on public.site_visit_details(page_path);

alter table public.site_visit_details enable row level security;
drop policy if exists "Admins read detailed site analytics" on public.site_visit_details;
create policy "Admins read detailed site analytics"
on public.site_visit_details for select to authenticated
using (public.is_admin());

create or replace function public.record_detailed_site_visit(p_payload jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_visit_id uuid;
  v_duration integer;
begin
  v_visit_id := (p_payload ->> 'visit_id')::uuid;
  v_duration := greatest(0, least(86400, coalesce((p_payload ->> 'duration_seconds')::integer, 0)));
  if v_visit_id is null
    or coalesce(length(p_payload ->> 'session_id'), 0) = 0
    or coalesce(length(p_payload ->> 'visitor_id'), 0) = 0
    or coalesce(length(p_payload ->> 'page_path'), 0) = 0 then
    raise exception 'Dados de visita incompletos';
  end if;

  insert into public.site_visit_details (
    visit_id, session_id, visitor_id, page_path, property_id, property_title,
    referrer, source, device_type, browser, operating_system, language,
    timezone, screen_size, city, region, country, duration_seconds
  ) values (
    v_visit_id,
    left(p_payload ->> 'session_id', 100),
    left(p_payload ->> 'visitor_id', 100),
    left(p_payload ->> 'page_path', 500),
    nullif(p_payload ->> 'property_id', '')::uuid,
    left(p_payload ->> 'property_title', 300),
    left(p_payload ->> 'referrer', 1000),
    left(coalesce(p_payload ->> 'source', 'Acesso direto'), 150),
    left(p_payload ->> 'device_type', 40),
    left(p_payload ->> 'browser', 60),
    left(p_payload ->> 'operating_system', 60),
    left(p_payload ->> 'language', 40),
    left(p_payload ->> 'timezone', 100),
    left(p_payload ->> 'screen_size', 30),
    left(p_payload ->> 'city', 120),
    left(p_payload ->> 'region', 120),
    left(p_payload ->> 'country', 120),
    v_duration
  )
  on conflict (visit_id) do update set
    duration_seconds = greatest(site_visit_details.duration_seconds, excluded.duration_seconds),
    city = coalesce(excluded.city, site_visit_details.city),
    region = coalesce(excluded.region, site_visit_details.region),
    country = coalesce(excluded.country, site_visit_details.country),
    updated_at = now();
end;
$$;

revoke all on function public.record_detailed_site_visit(jsonb) from public;
grant execute on function public.record_detailed_site_visit(jsonb) to anon, authenticated;
grant select on public.site_visit_details to authenticated;
