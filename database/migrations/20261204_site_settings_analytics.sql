-- Estatísticas anônimas e configurações administráveis do site
create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
drop policy if exists "Admins manage site settings" on public.site_settings;
create policy "Admins manage site settings" on public.site_settings
for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Public reads WhatsApp setting" on public.site_settings;
create policy "Public reads WhatsApp setting" on public.site_settings
for select to anon, authenticated using (key = 'whatsapp_phone');

insert into public.site_settings(key,value) values
('whatsapp_phone','5521971001418'),('contact_name','Luciano')
on conflict (key) do nothing;

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('visit','property_view')),
  property_id uuid references public.properties(id) on delete cascade,
  session_id text not null check (length(session_id) between 16 and 80),
  created_at timestamptz not null default now(),
  constraint analytics_property_required check (
    (event_type = 'visit' and property_id is null) or
    (event_type = 'property_view' and property_id is not null)
  )
);
create unique index if not exists analytics_one_visit_per_session
on public.analytics_events(session_id) where event_type = 'visit';
create unique index if not exists analytics_one_property_view_per_session
on public.analytics_events(session_id,property_id) where event_type = 'property_view';
create index if not exists analytics_events_created_at_idx on public.analytics_events(created_at desc);
create index if not exists analytics_events_property_idx on public.analytics_events(property_id,created_at desc);
alter table public.analytics_events enable row level security;
drop policy if exists "Admins read analytics" on public.analytics_events;
create policy "Admins read analytics" on public.analytics_events
for select to authenticated using (public.is_admin());

create or replace function public.record_site_visit(p_session_id text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if p_session_id is null or length(p_session_id) < 16 or length(p_session_id) > 80 then return; end if;
  insert into public.analytics_events(event_type,session_id)
  values ('visit',p_session_id) on conflict do nothing;
end;
$$;

create or replace function public.record_property_view(p_property_id uuid,p_session_id text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if p_session_id is null or length(p_session_id) < 16 or length(p_session_id) > 80 then return; end if;
  if not exists(select 1 from public.properties where id=p_property_id and status='published') then return; end if;
  insert into public.analytics_events(event_type,property_id,session_id)
  values ('property_view',p_property_id,p_session_id) on conflict do nothing;
end;
$$;
revoke all on function public.record_site_visit(text) from public;
revoke all on function public.record_property_view(uuid,text) from public;
grant execute on function public.record_site_visit(text) to anon, authenticated;
grant execute on function public.record_property_view(uuid,text) to anon, authenticated;
