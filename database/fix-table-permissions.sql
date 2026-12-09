-- Imóveis de Boa: corrigir privilégios SQL das tabelas
-- Execute este arquivo no SQL Editor do projeto Supabase conectado ao site.
-- As políticas RLS continuam controlando QUEM pode executar cada operação.
-- Estes GRANTs apenas permitem que o papel authenticated chegue às políticas.

grant usage on schema public to anon, authenticated;

-- Usuários autenticados podem executar as operações; as políticas RLS
-- "Admins manage ..." restringem gravação/alteração/exclusão aos administradores.
grant select, insert, update, delete on table
  public.cities,
  public.neighborhoods,
  public.properties,
  public.property_photos,
  public.profiles,
  public.leads
to authenticated;

-- A vitrine pública precisa consultar apenas registros liberados pelas políticas RLS.
grant select on table
  public.cities,
  public.neighborhoods,
  public.properties,
  public.property_photos
to anon;

-- Visitantes não autenticados podem apenas enviar formulário de contato.
grant insert on table public.leads to anon;

-- Garante que usuários autenticados possam avaliar a função usada nas políticas.
grant execute on function public.is_admin() to authenticated;


-- Políticas explícitas de exclusão para municípios e bairros.
-- Mantêm a exclusão restrita a administradores autenticados.
drop policy if exists "Admins delete cities" on public.cities;
create policy "Admins delete cities"
on public.cities for delete to authenticated
using (public.is_admin());

drop policy if exists "Admins delete neighborhoods" on public.neighborhoods;
create policy "Admins delete neighborhoods"
on public.neighborhoods for delete to authenticated
using (public.is_admin());

grant delete on table public.cities, public.neighborhoods to authenticated;

-- Conferência dos privilégios concedidos para as localidades.
select
  grantee,
  table_name,
  privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('cities', 'neighborhoods')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;
