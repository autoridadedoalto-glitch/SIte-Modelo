-- Permite o novo tipo de imóvel "Casa em condomínio".
-- Mantém os tipos já utilizados pela aplicação.
alter table public.properties
  drop constraint if exists properties_property_type_check;

alter table public.properties
  add constraint properties_property_type_check
  check (
    property_type in (
      'Casa',
      'Casa em condomínio',
      'Apartamento',
      'Cobertura',
      'Terreno',
      'Comercial',
      'Outro'
    )
  );
