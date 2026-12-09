-- Correção de acesso do administrador do Imóveis de Boa
-- Execute no SQL Editor do projeto Supabase correto.

-- Garante que usuários autenticados possam consultar o próprio perfil.
grant usage on schema public to authenticated;
grant select on table public.profiles to authenticated;

drop policy if exists "Profiles can be read by owner or admin" on public.profiles;
create policy "Profiles can be read by owner or admin"
on public.profiles
for select
to authenticated
using (id = (select auth.uid()) or public.is_admin());

-- Garante que o usuário informado tenha uma linha de perfil e papel de administrador.
insert into public.profiles (id, full_name, role)
select id, coalesce(raw_user_meta_data ->> 'full_name', 'Administrador'), 'admin'
from auth.users
where lower(email) = lower('autoridadedoalto@gmail.com')
on conflict (id) do update
set role = 'admin',
    updated_at = now();

-- Confirma o resultado: deve retornar uma linha com role = admin.
select u.email, p.role
from auth.users u
join public.profiles p on p.id = u.id
where lower(u.email) = lower('autoridadedoalto@gmail.com');
