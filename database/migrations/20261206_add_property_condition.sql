-- Adiciona a condição do imóvel, preservando os anúncios já cadastrados como imóveis prontos.
ALTER TABLE public.properties
ADD COLUMN IF NOT EXISTS property_condition text NOT NULL DEFAULT 'ready';

ALTER TABLE public.properties
DROP CONSTRAINT IF EXISTS properties_property_condition_check;

ALTER TABLE public.properties
ADD CONSTRAINT properties_property_condition_check
CHECK (property_condition IN ('ready', 'under_construction'));
