-- Adiciona a informação opcional de financiamento bancário aos imóveis existentes.
alter table public.properties
add column if not exists accepts_bank_financing boolean not null default false;
