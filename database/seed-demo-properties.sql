-- Base demonstrativa do Site Modelo / Imóveis de Boa
-- Executar uma única vez (ou novamente sem duplicar anúncios/fotos) no SQL Editor do projeto Supabase.
-- Todos os imóveis abaixo são FICTÍCIOS e entram como RASCUNHO.
-- As fotografias são imagens ilustrativas do Unsplash; substitua pelas fotos reais antes de publicar.
-- As URLs externas são armazenadas em property_photos.storage_path; o frontend foi preparado para exibi-las.
begin;

insert into public.cities (name,state,active)
values
('Duque de Caxias','RJ',true),
('São João de Meriti','RJ',true),
('Nova Iguaçu','RJ',true),
('Belford Roxo','RJ',true),
('Nilópolis','RJ',true),
('Mesquita','RJ',true),
('Rio de Janeiro','RJ',true),
('São Gonçalo','RJ',true)
on conflict (name,state) do update set active=true;

insert into public.neighborhoods (city_id,name,active)
select c.id,v.name,true
from public.cities c
join (values
  ('Duque de Caxias','Centro'),
  ('Duque de Caxias','25 de Agosto'),
  ('Duque de Caxias','Jardim Primavera'),
  ('Duque de Caxias','Xerém'),
  ('São João de Meriti','Centro'),
  ('São João de Meriti','Vilar dos Teles'),
  ('São João de Meriti','Coelho da Rocha'),
  ('Nova Iguaçu','Centro'),
  ('Nova Iguaçu','Miguel Couto'),
  ('Nova Iguaçu','Cabuçu'),
  ('Belford Roxo','Centro'),
  ('Belford Roxo','Heliópolis'),
  ('Nilópolis','Centro'),
  ('Nilópolis','Olinda'),
  ('Mesquita','Centro'),
  ('Mesquita','Edson Passos'),
  ('Rio de Janeiro','Campo Grande'),
  ('Rio de Janeiro','Bangu'),
  ('Rio de Janeiro','Taquara'),
  ('Rio de Janeiro','Tijuca'),
  ('Rio de Janeiro','Recreio dos Bandeirantes'),
  ('São Gonçalo','Centro'),
  ('São Gonçalo','Alcântara')
) as v(city_name,name) on v.city_name=c.name
where c.state='RJ'
on conflict (city_id,name) do update set active=true;

with demo(city_name,neighborhood_name,title,property_type,price,bedrooms,suites,bathrooms,parking_spots,area_m2,description,condominium_description,accepts_bank_financing) as (
  values
  ('Duque de Caxias','Centro','DEMO - Apartamento de 2 quartos com varanda - Centro','Apartamento',244000,2,0,1,1,62,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com sala confortável, varanda, cozinha funcional e boa iluminação natural. Planta prática para o dia a dia, com ambientes bem distribuídos e fácil manutenção.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Duque de Caxias','Centro','DEMO - Casa em condomínio com área de lazer - Centro','Casa em condomínio',473000,3,1,2,2,128,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia em condomínio para demonstração, com planta bem aproveitada, suíte, vaga para dois veículos e espaço externo. O condomínio conta, como texto ilustrativo, com áreas de convivência e lazer.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Duque de Caxias','25 de Agosto','DEMO - Casa em condomínio com área de lazer - 25 de Agosto','Casa em condomínio',692000,3,1,2,2,128,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia em condomínio para demonstração, com planta bem aproveitada, suíte, vaga para dois veículos e espaço externo. O condomínio conta, como texto ilustrativo, com áreas de convivência e lazer.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Duque de Caxias','25 de Agosto','DEMO - Casa térrea com garagem - 25 de Agosto','Casa',410000,2,0,1,1,82,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa térrea fictícia para demonstração, com dois quartos, sala, cozinha e garagem. Uma opção funcional para quem procura praticidade e ambientes de fácil circulação.','',true),
  ('Duque de Caxias','Jardim Primavera','DEMO - Casa térrea com garagem - Jardim Primavera','Casa',313000,2,0,1,1,82,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa térrea fictícia para demonstração, com dois quartos, sala, cozinha e garagem. Uma opção funcional para quem procura praticidade e ambientes de fácil circulação.','',true),
  ('Duque de Caxias','Jardim Primavera','DEMO - Casa com quintal e espaço para família - Jardim Primavera','Casa',371000,3,1,2,1,112,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia para demonstração, com ambientes amplos, quintal e espaço para reunir a família. Conta com sala arejada, cozinha independente e boa distribuição entre os cômodos.','',true),
  ('Duque de Caxias','Xerém','DEMO - Casa com quintal e espaço para família - Xerém','Casa',307000,3,1,2,1,112,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia para demonstração, com ambientes amplos, quintal e espaço para reunir a família. Conta com sala arejada, cozinha independente e boa distribuição entre os cômodos.','',true),
  ('Duque de Caxias','Xerém','DEMO - Terreno residencial com boa metragem - Xerém','Terreno',173000,0,0,0,0,240,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Terreno fictício para demonstração, com metragem interessante para projeto residencial. Anúncio ilustrativo para testar cadastro, filtros e edição no painel administrativo.','',false),
  ('São João de Meriti','Centro','DEMO - Terreno residencial com boa metragem - Centro','Terreno',166000,0,0,0,0,240,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Terreno fictício para demonstração, com metragem interessante para projeto residencial. Anúncio ilustrativo para testar cadastro, filtros e edição no painel administrativo.','',false),
  ('São João de Meriti','Centro','DEMO - Sala comercial em localização movimentada - Centro','Comercial',267000,0,0,1,0,58,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Espaço comercial fictício para demonstração, indicado para escritório, consultório ou prestação de serviços. Planta versátil, com banheiro e possibilidade de adaptação conforme a atividade.','',false),
  ('São João de Meriti','Vilar dos Teles','DEMO - Sala comercial em localização movimentada - Vilar dos Teles','Comercial',284000,0,0,1,0,58,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Espaço comercial fictício para demonstração, indicado para escritório, consultório ou prestação de serviços. Planta versátil, com banheiro e possibilidade de adaptação conforme a atividade.','',false),
  ('São João de Meriti','Vilar dos Teles','DEMO - Apartamento moderno com suíte - Vilar dos Teles','Apartamento',338000,3,1,2,1,84,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com três quartos, suíte, sala integrada e varanda. Uma opção confortável, com ambientes funcionais e boa entrada de luz natural.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('São João de Meriti','Coelho da Rocha','DEMO - Apartamento moderno com suíte - Coelho da Rocha','Apartamento',297000,3,1,2,1,84,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com três quartos, suíte, sala integrada e varanda. Uma opção confortável, com ambientes funcionais e boa entrada de luz natural.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('São João de Meriti','Coelho da Rocha','DEMO - Cobertura com terraço e churrasqueira - Coelho da Rocha','Cobertura',505000,3,1,3,2,152,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Cobertura fictícia para demonstração, com ambientes amplos, terraço privativo e espaço previsto para receber amigos. A planta combina área social confortável e dormitórios reservados.','',true),
  ('Nova Iguaçu','Centro','DEMO - Cobertura com terraço e churrasqueira - Centro','Cobertura',729000,3,1,3,2,152,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Cobertura fictícia para demonstração, com ambientes amplos, terraço privativo e espaço previsto para receber amigos. A planta combina área social confortável e dormitórios reservados.','',true),
  ('Nova Iguaçu','Centro','DEMO - Apartamento de 2 quartos com varanda - Centro','Apartamento',291000,2,0,1,1,62,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com sala confortável, varanda, cozinha funcional e boa iluminação natural. Planta prática para o dia a dia, com ambientes bem distribuídos e fácil manutenção.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Nova Iguaçu','Miguel Couto','DEMO - Apartamento de 2 quartos com varanda - Miguel Couto','Apartamento',244000,2,0,1,1,62,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com sala confortável, varanda, cozinha funcional e boa iluminação natural. Planta prática para o dia a dia, com ambientes bem distribuídos e fácil manutenção.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Nova Iguaçu','Miguel Couto','DEMO - Casa em condomínio com área de lazer - Miguel Couto','Casa em condomínio',473000,3,1,2,2,128,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia em condomínio para demonstração, com planta bem aproveitada, suíte, vaga para dois veículos e espaço externo. O condomínio conta, como texto ilustrativo, com áreas de convivência e lazer.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Nova Iguaçu','Cabuçu','DEMO - Casa em condomínio com área de lazer - Cabuçu','Casa em condomínio',419000,3,1,2,2,128,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia em condomínio para demonstração, com planta bem aproveitada, suíte, vaga para dois veículos e espaço externo. O condomínio conta, como texto ilustrativo, com áreas de convivência e lazer.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Nova Iguaçu','Cabuçu','DEMO - Casa térrea com garagem - Cabuçu','Casa',248000,2,0,1,1,82,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa térrea fictícia para demonstração, com dois quartos, sala, cozinha e garagem. Uma opção funcional para quem procura praticidade e ambientes de fácil circulação.','',true),
  ('Belford Roxo','Centro','DEMO - Casa térrea com garagem - Centro','Casa',238000,2,0,1,1,82,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa térrea fictícia para demonstração, com dois quartos, sala, cozinha e garagem. Uma opção funcional para quem procura praticidade e ambientes de fácil circulação.','',true),
  ('Belford Roxo','Centro','DEMO - Casa com quintal e espaço para família - Centro','Casa',282000,3,1,2,1,112,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia para demonstração, com ambientes amplos, quintal e espaço para reunir a família. Conta com sala arejada, cozinha independente e boa distribuição entre os cômodos.','',true),
  ('Belford Roxo','Heliópolis','DEMO - Casa com quintal e espaço para família - Heliópolis','Casa',262000,3,1,2,1,112,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia para demonstração, com ambientes amplos, quintal e espaço para reunir a família. Conta com sala arejada, cozinha independente e boa distribuição entre os cômodos.','',true),
  ('Belford Roxo','Heliópolis','DEMO - Terreno residencial com boa metragem - Heliópolis','Terreno',148000,0,0,0,0,240,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Terreno fictício para demonstração, com metragem interessante para projeto residencial. Anúncio ilustrativo para testar cadastro, filtros e edição no painel administrativo.','',false),
  ('Nilópolis','Centro','DEMO - Terreno residencial com boa metragem - Centro','Terreno',205000,0,0,0,0,240,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Terreno fictício para demonstração, com metragem interessante para projeto residencial. Anúncio ilustrativo para testar cadastro, filtros e edição no painel administrativo.','',false),
  ('Nilópolis','Centro','DEMO - Sala comercial em localização movimentada - Centro','Comercial',331000,0,0,1,0,58,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Espaço comercial fictício para demonstração, indicado para escritório, consultório ou prestação de serviços. Planta versátil, com banheiro e possibilidade de adaptação conforme a atividade.','',false),
  ('Nilópolis','Olinda','DEMO - Sala comercial em localização movimentada - Olinda','Comercial',307000,0,0,1,0,58,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Espaço comercial fictício para demonstração, indicado para escritório, consultório ou prestação de serviços. Planta versátil, com banheiro e possibilidade de adaptação conforme a atividade.','',false),
  ('Nilópolis','Olinda','DEMO - Apartamento moderno com suíte - Olinda','Apartamento',366000,3,1,2,1,84,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com três quartos, suíte, sala integrada e varanda. Uma opção confortável, com ambientes funcionais e boa entrada de luz natural.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Mesquita','Centro','DEMO - Apartamento moderno com suíte - Centro','Apartamento',379000,3,1,2,1,84,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com três quartos, suíte, sala integrada e varanda. Uma opção confortável, com ambientes funcionais e boa entrada de luz natural.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Mesquita','Centro','DEMO - Cobertura com terraço e churrasqueira - Centro','Cobertura',646000,3,1,3,2,152,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Cobertura fictícia para demonstração, com ambientes amplos, terraço privativo e espaço previsto para receber amigos. A planta combina área social confortável e dormitórios reservados.','',true),
  ('Mesquita','Edson Passos','DEMO - Cobertura com terraço e churrasqueira - Edson Passos','Cobertura',588000,3,1,3,2,152,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Cobertura fictícia para demonstração, com ambientes amplos, terraço privativo e espaço previsto para receber amigos. A planta combina área social confortável e dormitórios reservados.','',true),
  ('Mesquita','Edson Passos','DEMO - Apartamento de 2 quartos com varanda - Edson Passos','Apartamento',235000,2,0,1,1,62,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com sala confortável, varanda, cozinha funcional e boa iluminação natural. Planta prática para o dia a dia, com ambientes bem distribuídos e fácil manutenção.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Rio de Janeiro','Campo Grande','DEMO - Apartamento de 2 quartos com varanda - Campo Grande','Apartamento',367000,2,0,1,1,62,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com sala confortável, varanda, cozinha funcional e boa iluminação natural. Planta prática para o dia a dia, com ambientes bem distribuídos e fácil manutenção.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Rio de Janeiro','Campo Grande','DEMO - Casa em condomínio com área de lazer - Campo Grande','Casa em condomínio',710000,3,1,2,2,128,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia em condomínio para demonstração, com planta bem aproveitada, suíte, vaga para dois veículos e espaço externo. O condomínio conta, como texto ilustrativo, com áreas de convivência e lazer.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Rio de Janeiro','Bangu','DEMO - Casa em condomínio com área de lazer - Bangu','Casa em condomínio',582000,3,1,2,2,128,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia em condomínio para demonstração, com planta bem aproveitada, suíte, vaga para dois veículos e espaço externo. O condomínio conta, como texto ilustrativo, com áreas de convivência e lazer.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('Rio de Janeiro','Bangu','DEMO - Casa térrea com garagem - Bangu','Casa',346000,2,0,1,1,82,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa térrea fictícia para demonstração, com dois quartos, sala, cozinha e garagem. Uma opção funcional para quem procura praticidade e ambientes de fácil circulação.','',true),
  ('Rio de Janeiro','Taquara','DEMO - Casa térrea com garagem - Taquara','Casa',518000,2,0,1,1,82,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa térrea fictícia para demonstração, com dois quartos, sala, cozinha e garagem. Uma opção funcional para quem procura praticidade e ambientes de fácil circulação.','',true),
  ('Rio de Janeiro','Taquara','DEMO - Casa com quintal e espaço para família - Taquara','Casa',614000,3,1,2,1,112,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia para demonstração, com ambientes amplos, quintal e espaço para reunir a família. Conta com sala arejada, cozinha independente e boa distribuição entre os cômodos.','',true),
  ('Rio de Janeiro','Tijuca','DEMO - Casa com quintal e espaço para família - Tijuca','Casa',922000,3,1,2,1,112,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Casa fictícia para demonstração, com ambientes amplos, quintal e espaço para reunir a família. Conta com sala arejada, cozinha independente e boa distribuição entre os cômodos.','',true),
  ('Rio de Janeiro','Tijuca','DEMO - Terreno residencial com boa metragem - Tijuca','Terreno',518000,0,0,0,0,240,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Terreno fictício para demonstração, com metragem interessante para projeto residencial. Anúncio ilustrativo para testar cadastro, filtros e edição no painel administrativo.','',false),
  ('Rio de Janeiro','Recreio dos Bandeirantes','DEMO - Terreno residencial com boa metragem - Recreio dos Bandeirantes','Terreno',641000,0,0,0,0,240,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Terreno fictício para demonstração, com metragem interessante para projeto residencial. Anúncio ilustrativo para testar cadastro, filtros e edição no painel administrativo.','',false),
  ('Rio de Janeiro','Recreio dos Bandeirantes','DEMO - Sala comercial em localização movimentada - Recreio dos Bandeirantes','Comercial',1032000,0,0,1,0,58,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Espaço comercial fictício para demonstração, indicado para escritório, consultório ou prestação de serviços. Planta versátil, com banheiro e possibilidade de adaptação conforme a atividade.','',false),
  ('São Gonçalo','Centro','DEMO - Sala comercial em localização movimentada - Centro','Comercial',319000,0,0,1,0,58,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Espaço comercial fictício para demonstração, indicado para escritório, consultório ou prestação de serviços. Planta versátil, com banheiro e possibilidade de adaptação conforme a atividade.','',false),
  ('São Gonçalo','Centro','DEMO - Apartamento moderno com suíte - Centro','Apartamento',379000,3,1,2,1,84,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com três quartos, suíte, sala integrada e varanda. Uma opção confortável, com ambientes funcionais e boa entrada de luz natural.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('São Gonçalo','Alcântara','DEMO - Apartamento moderno com suíte - Alcântara','Apartamento',407000,3,1,2,1,84,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Apartamento fictício para demonstração, com três quartos, suíte, sala integrada e varanda. Uma opção confortável, com ambientes funcionais e boa entrada de luz natural.','Conteúdo ilustrativo: descrição do condomínio, estrutura de lazer, segurança e serviços disponíveis. Edite este campo com as informações verdadeiras do empreendimento.',true),
  ('São Gonçalo','Alcântara','DEMO - Cobertura com terraço e churrasqueira - Alcântara','Cobertura',693000,3,1,3,2,152,'ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO — substitua todas as informações antes de publicar. Cobertura fictícia para demonstração, com ambientes amplos, terraço privativo e espaço previsto para receber amigos. A planta combina área social confortável e dormitórios reservados.','',true)
)
insert into public.properties (
 city_id,neighborhood_id,title,property_type,transaction_type,price,bedrooms,suites,bathrooms,
 parking_spots,area_m2,description,condominium_description,property_condition,accepts_bank_financing,
 status,featured,address
)
select c.id,n.id,d.title,d.property_type,'Venda',d.price,d.bedrooms,d.suites,d.bathrooms,
 d.parking_spots,d.area_m2,d.description,d.condominium_description,'ready',d.accepts_bank_financing,
 'draft',false,null
from demo d
join public.cities c on c.name=d.city_name and c.state='RJ'
join public.neighborhoods n on n.city_id=c.id and n.name=d.neighborhood_name
where not exists (
 select 1 from public.properties p
 where p.title=d.title and p.city_id=c.id and p.neighborhood_id=n.id
);

with photo_pool(url) as (
 values
    (''https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80''),
    (''https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'')
),
demo_properties as (
 select p.id,p.title,row_number() over(order by p.created_at,p.title) as rn
 from public.properties p
 where p.title like 'DEMO - %'
),
numbered_photos as (
 select dp.id,dp.title,g.photo_no,
        (select url from photo_pool offset ((dp.rn*3+g.photo_no-2) % 18) limit 1) as photo_url
 from demo_properties dp
 cross join generate_series(1,3) as g(photo_no)
)
insert into public.property_photos(property_id,storage_path,alt_text,display_order,is_cover)
select id,
       photo_url || '&ixid=demo-' || id::text || '-' || photo_no::text,
       'Imagem ilustrativa — ' || title,
       photo_no-1,
       photo_no=1
from numbered_photos
on conflict (storage_path) do nothing;

commit;

-- Conferência: deve retornar 46 anúncios fictícios em rascunho e 3 fotos por anúncio.
select c.name as municipio,n.name as bairro,count(p.id) as anuncios
from public.properties p
join public.cities c on c.id=p.city_id
join public.neighborhoods n on n.id=p.neighborhood_id
where p.title like 'DEMO - %' and p.status='draft'
group by c.name,n.name
order by c.name,n.name;
