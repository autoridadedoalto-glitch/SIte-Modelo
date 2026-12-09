-- Adiciona um campo independente para a descrição do condomínio.
-- O campo é opcional e preserva todos os anúncios já cadastrados.
ALTER TABLE public.properties
ADD COLUMN IF NOT EXISTS condominium_description text NOT NULL DEFAULT '';
