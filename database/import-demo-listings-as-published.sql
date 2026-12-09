-- Importação inicial dos anúncios demonstrativos como PUBLICADOS.
-- Execute uma única vez no SQL Editor do Supabase. O script evita duplicar registros pelo título e localização.
-- As fotografias são ilustrativas; substitua-as pelos arquivos reais no painel.

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento aconchegante próximo ao comércio', 'Apartamento', 'Venda', 285000, 2, 1, 1, 1, 68, 'Apartamento bem distribuído, com sala arejada, cozinha funcional e fácil acesso a mercados, bancos e transporte público.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento aconchegante próximo ao comércio' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com quintal em rua residencial', 'Casa', 'Venda', 340000, 3, 1, 2, 1, 112, 'Casa com ambientes espaçosos, área externa para reunir a família e boa localização, perto de serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Jardim Primavera'
and not exists (select 1 from public.properties existing where existing.title='Casa com quintal em rua residencial' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa ampla com varanda', 'Casa', 'Venda', 395000, 3, 1, 2, 2, 145, 'Imóvel com varanda, quintal e espaço para estacionamento, ideal para quem busca tranquilidade e mais espaço.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Xerém'
and not exists (select 1 from public.properties existing where existing.title='Casa ampla com varanda' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa moderna com espaço gourmet', 'Casa', 'Venda', 315000, 2, 0, 1, 1, 95, 'Casa funcional com acabamento atual, sala integrada e área externa com potencial para espaço gourmet.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Vila Maria Helena'
and not exists (select 1 from public.properties existing where existing.title='Casa moderna com espaço gourmet' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento familiar com varanda', 'Apartamento', 'Venda', 265000, 2, 1, 1, 1, 62, 'Apartamento com varanda, boa iluminação natural e condomínio com estrutura para o dia a dia.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Campo Grande'
and not exists (select 1 from public.properties existing where existing.title='Apartamento familiar com varanda' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento próximo à praia', 'Apartamento', 'Venda', 520000, 2, 1, 2, 1, 82, 'Planta confortável, varanda e localização que facilita aproveitar o comércio e as áreas de lazer da região.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Recreio dos Bandeirantes'
and not exists (select 1 from public.properties existing where existing.title='Apartamento próximo à praia' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento clássico perto do metrô', 'Apartamento', 'Venda', 430000, 3, 1, 2, 1, 88, 'Apartamento com três quartos, sala confortável e acesso prático ao metrô, comércio e serviços.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Tijuca'
and not exists (select 1 from public.properties existing where existing.title='Apartamento clássico perto do metrô' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento compacto e bem localizado', 'Apartamento', 'Venda', 198000, 2, 0, 1, 0, 55, 'Opção prática para quem deseja morar perto de lojas, serviços e opções de transporte.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento compacto e bem localizado' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa térrea com garagem', 'Casa', 'Venda', 275000, 2, 0, 1, 1, 78, 'Casa térrea com garagem, ambientes bem aproveitados e comércio variado nas proximidades.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Vilar dos Teles'
and not exists (select 1 from public.properties existing where existing.title='Casa térrea com garagem' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa de família com quintal', 'Casa', 'Venda', 245000, 2, 0, 1, 1, 84, 'Imóvel com quintal e espaços bem distribuídos, em uma região residencial com conveniências por perto.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Coelho da Rocha'
and not exists (select 1 from public.properties existing where existing.title='Casa de família com quintal' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento renovado com sala ampla', 'Apartamento', 'Venda', 310000, 2, 1, 2, 1, 74, 'Apartamento renovado, com ambientes integrados, boa iluminação e localização prática no Centro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento renovado com sala ampla' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa espaçosa com garagem', 'Casa', 'Venda', 365000, 3, 1, 2, 1, 128, 'Casa confortável com garagem, cozinha ampla e quintal para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Jardim Primavera'
and not exists (select 1 from public.properties existing where existing.title='Casa espaçosa com garagem' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com jardim e área externa', 'Casa', 'Venda', 420000, 3, 1, 2, 2, 156, 'Casa com jardim, varanda e espaço externo, ideal para quem valoriza tranquilidade.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Xerém'
and not exists (select 1 from public.properties existing where existing.title='Casa com jardim e área externa' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa contemporânea com dois quartos', 'Casa', 'Venda', 289000, 2, 0, 1, 1, 88, 'Casa prática e bem planejada, com sala confortável e área externa privativa.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Vila Maria Helena'
and not exists (select 1 from public.properties existing where existing.title='Casa contemporânea com dois quartos' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa duplex em condomínio', 'Casa', 'Venda', 390000, 3, 1, 2, 2, 105, 'Casa duplex com ambientes bem divididos, vaga de garagem e espaço para toda a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Campo Grande'
and not exists (select 1 from public.properties existing where existing.title='Casa duplex em condomínio' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Cobertura com terraço privativo', 'Cobertura', 'Venda', 890000, 3, 2, 3, 2, 138, 'Cobertura com terraço privativo, espaços amplos e excelente potencial para receber amigos.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Recreio dos Bandeirantes'
and not exists (select 1 from public.properties existing where existing.title='Cobertura com terraço privativo' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento reformado com três quartos', 'Apartamento', 'Venda', 495000, 3, 1, 2, 1, 96, 'Apartamento reformado, com planta confortável e fácil acesso ao comércio e transporte.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Tijuca'
and not exists (select 1 from public.properties existing where existing.title='Apartamento reformado com três quartos' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com suíte e varanda', 'Apartamento', 'Venda', 235000, 2, 1, 2, 1, 61, 'Apartamento com suíte, varanda e ambientes funcionais próximo aos serviços do Centro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com suíte e varanda' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa independente com área gourmet', 'Casa', 'Venda', 330000, 3, 1, 2, 1, 110, 'Casa independente com área gourmet, garagem e espaços pensados para o convívio familiar.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Vilar dos Teles'
and not exists (select 1 from public.properties existing where existing.title='Casa independente com área gourmet' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa confortável com varanda', 'Casa', 'Venda', 268000, 2, 0, 1, 1, 91, 'Casa com varanda, boa distribuição dos cômodos e espaço para estacionar.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Coelho da Rocha'
and not exists (select 1 from public.properties existing where existing.title='Casa confortável com varanda' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com varanda e ótima iluminação', 'Apartamento', 'Venda', 298000, 2, 0, 1, 1, 58, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com varanda e ótima iluminação' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento próximo a escolas e comércio', 'Casa', 'Venda', 325000, 2, 1, 1, 2, 71, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento próximo a escolas e comércio' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento reformado com ambientes integrados', 'Apartamento', 'Venda', 335000, 3, 0, 2, 1, 84, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento reformado com ambientes integrados' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa independente com área de serviço', 'Casa', 'Venda', 355000, 2, 0, 1, 1, 65, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Jardim Primavera'
and not exists (select 1 from public.properties existing where existing.title='Casa independente com área de serviço' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa duplex com quintal privativo', 'Casa', 'Venda', 378000, 2, 1, 1, 2, 78, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Jardim Primavera'
and not exists (select 1 from public.properties existing where existing.title='Casa duplex com quintal privativo' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa familiar com varanda e garagem', 'Casa', 'Venda', 389000, 3, 0, 2, 1, 91, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Jardim Primavera'
and not exists (select 1 from public.properties existing where existing.title='Casa familiar com varanda e garagem' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com amplo terreno e varanda', 'Casa', 'Venda', 405000, 2, 0, 1, 1, 72, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Xerém'
and not exists (select 1 from public.properties existing where existing.title='Casa com amplo terreno e varanda' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa aconchegante em rua tranquila', 'Casa', 'Venda', 368000, 2, 1, 1, 2, 85, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Xerém'
and not exists (select 1 from public.properties existing where existing.title='Casa aconchegante em rua tranquila' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com espaço para toda a família', 'Casa', 'Venda', 435000, 3, 0, 2, 1, 98, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Xerém'
and not exists (select 1 from public.properties existing where existing.title='Casa com espaço para toda a família' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com acabamento moderno', 'Casa', 'Venda', 305000, 2, 0, 1, 1, 79, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Vila Maria Helena'
and not exists (select 1 from public.properties existing where existing.title='Casa com acabamento moderno' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa independente com quintal', 'Casa', 'Venda', 325000, 2, 1, 1, 2, 92, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Vila Maria Helena'
and not exists (select 1 from public.properties existing where existing.title='Casa independente com quintal' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa funcional perto do comércio local', 'Casa', 'Venda', 298000, 3, 0, 2, 1, 105, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Duque de Caxias' and c.state='RJ' and n.name='Vila Maria Helena'
and not exists (select 1 from public.properties existing where existing.title='Casa funcional perto do comércio local' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com sala ampla', 'Apartamento', 'Venda', 285000, 2, 0, 1, 1, 86, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Campo Grande'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com sala ampla' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com quintal em condomínio', 'Casa', 'Venda', 410000, 2, 1, 1, 2, 99, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Campo Grande'
and not exists (select 1 from public.properties existing where existing.title='Casa com quintal em condomínio' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com cozinha planejada', 'Apartamento', 'Venda', 310000, 3, 0, 2, 1, 112, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Campo Grande'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com cozinha planejada' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com varanda gourmet', 'Apartamento', 'Venda', 575000, 2, 0, 1, 1, 93, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Recreio dos Bandeirantes'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com varanda gourmet' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Cobertura com área de lazer', 'Casa', 'Venda', 960000, 2, 1, 1, 2, 106, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Recreio dos Bandeirantes'
and not exists (select 1 from public.properties existing where existing.title='Cobertura com área de lazer' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento espaçoso em localização valorizada', 'Apartamento', 'Venda', 625000, 3, 0, 2, 1, 119, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Recreio dos Bandeirantes'
and not exists (select 1 from public.properties existing where existing.title='Apartamento espaçoso em localização valorizada' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento perto do metrô', 'Apartamento', 'Venda', 455000, 2, 0, 1, 1, 100, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Tijuca'
and not exists (select 1 from public.properties existing where existing.title='Apartamento perto do metrô' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com ambientes amplos', 'Casa', 'Venda', 475000, 2, 1, 1, 2, 113, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Tijuca'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com ambientes amplos' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento reformado na Tijuca', 'Apartamento', 'Venda', 510000, 3, 0, 2, 1, 126, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='Rio de Janeiro' and c.state='RJ' and n.name='Tijuca'
and not exists (select 1 from public.properties existing where existing.title='Apartamento reformado na Tijuca' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento bem distribuído', 'Apartamento', 'Venda', 215000, 2, 0, 1, 1, 107, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento bem distribuído' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Apartamento com vaga de garagem', 'Casa', 'Venda', 228000, 2, 1, 1, 2, 120, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Apartamento com vaga de garagem' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa compacta próxima ao comércio', 'Apartamento', 'Venda', 260000, 3, 0, 2, 1, 133, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Centro'
and not exists (select 1 from public.properties existing where existing.title='Casa compacta próxima ao comércio' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com garagem coberta', 'Casa', 'Venda', 298000, 2, 0, 1, 1, 114, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Vilar dos Teles'
and not exists (select 1 from public.properties existing where existing.title='Casa com garagem coberta' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa independente com varanda', 'Casa', 'Venda', 315000, 2, 1, 1, 2, 127, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Vilar dos Teles'
and not exists (select 1 from public.properties existing where existing.title='Casa independente com varanda' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa ampla para família', 'Casa', 'Venda', 345000, 3, 0, 2, 1, 140, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Vilar dos Teles'
and not exists (select 1 from public.properties existing where existing.title='Casa ampla para família' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com quintal e garagem', 'Casa', 'Venda', 255000, 2, 0, 1, 1, 121, 'Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Coelho da Rocha'
and not exists (select 1 from public.properties existing where existing.title='Casa com quintal e garagem' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa com sala integrada', 'Casa', 'Venda', 280000, 2, 1, 1, 2, 134, 'Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Coelho da Rocha'
and not exists (select 1 from public.properties existing where existing.title='Casa com sala integrada' and existing.city_id=c.id and existing.neighborhood_id=n.id);

insert into public.properties (city_id, neighborhood_id, title, property_type, transaction_type, price, bedrooms, suites, bathrooms, parking_spots, area_m2, description, status, featured)
select c.id, n.id, 'Casa confortável em rua residencial', 'Casa', 'Venda', 292000, 3, 0, 2, 1, 147, 'Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.', 'published', false
from public.cities c join public.neighborhoods n on n.city_id=c.id
where c.name='São João de Meriti' and c.state='RJ' and n.name='Coelho da Rocha'
and not exists (select 1 from public.properties existing where existing.title='Casa confortável em rua residencial' and existing.city_id=c.id and existing.neighborhood_id=n.id);
