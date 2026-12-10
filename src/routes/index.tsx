import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import { getPropertyPhotoUrl } from "@/lib/property-photo-url";
import { trackSiteVisit } from "@/lib/site-analytics";
import { createFileRoute } from "@tanstack/react-router";
import { Bath, BedDouble, CarFront, DoorOpen, MapPin, Maximize2, Search } from "lucide-react";

function cleanRichText(value: string) {
  return value
    .replace(/<(script|style|iframe|object|svg|math)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/?div\b[^>]*>/gi, (match) => match.startsWith("</") ? "</p>" : "<p>")
    .replace(/<\/?(?!\/?(?:p|br|strong|b|em|i|u|ul|ol|li|h2|h3|blockquote)\b)[^>]*>/gi, "")
    .replace(/<(p|br|strong|b|em|i|u|ul|ol|li|h2|h3|blockquote)\b[^>]*>/gi, "<$1>")
    .replace(/<\/(p|br|strong|b|em|i|u|ul|ol|li|h2|h3|blockquote)\s*>/gi, "</$1>");
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Casas, Apartamentos e Terrenos à Venda em Duque de Caxias | Imóveis de Boa" },
      {
        name: "description",
        content:
          "Encontre casas, apartamentos e terrenos à venda em Duque de Caxias, RJ. Pesquise imóveis por município e bairro, veja fotos, características e valores e fale com a Imóveis de Boa.",
      },
      { property: "og:title", content: "Casas, Apartamentos e Terrenos à Venda em Duque de Caxias | Imóveis de Boa" },
      {
        property: "og:description",
        content: "Casas, apartamentos e terrenos à venda em Duque de Caxias, RJ. Encontre imóveis por bairro com a Imóveis de Boa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: LandingPage,
});

export type Property = {
  id: string | number;
  city: string;
  neighborhood: string;
  title: string;
  type: string;
  propertyCondition?: string;
  price: string;
  acceptsBankFinancing?: boolean;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parkingSpots: number;
  area: number;
  description: string;
  image: string;
};

const neighborhoodsByCity: Record<string, string[]> = {
  "Duque de Caxias": ["Centro", "Jardim Primavera", "Xerém", "Vila Maria Helena"],
  "Rio de Janeiro": ["Campo Grande", "Recreio dos Bandeirantes", "Tijuca"],
  "São João de Meriti": ["Centro", "Vilar dos Teles", "Coelho da Rocha"],
};

export const demoProperties: Property[] = [
  {
    id: 1,
    city: "Duque de Caxias",
    neighborhood: "Centro",
    title: "Apartamento aconchegante próximo ao comércio",
    type: "Apartamento",
    price: "R$ 285.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 1,
    area: 68,
    description: "Apartamento bem distribuído, com sala arejada, cozinha funcional e fácil acesso a mercados, bancos e transporte público.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    city: "Duque de Caxias",
    neighborhood: "Jardim Primavera",
    title: "Casa com quintal em rua residencial",
    type: "Casa",
    price: "R$ 340.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 112,
    description: "Casa com ambientes espaçosos, área externa para reunir a família e boa localização, perto de serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    city: "Duque de Caxias",
    neighborhood: "Xerém",
    title: "Casa ampla com varanda",
    type: "Casa",
    price: "R$ 395.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 2,
    area: 145,
    description: "Imóvel com varanda, quintal e espaço para estacionamento, ideal para quem busca tranquilidade e mais espaço.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    city: "Duque de Caxias",
    neighborhood: "Vila Maria Helena",
    title: "Casa moderna com espaço gourmet",
    type: "Casa",
    price: "R$ 315.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 95,
    description: "Casa funcional com acabamento atual, sala integrada e área externa com potencial para espaço gourmet.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    city: "Rio de Janeiro",
    neighborhood: "Campo Grande",
    title: "Apartamento familiar com varanda",
    type: "Apartamento",
    price: "R$ 265.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 1,
    area: 62,
    description: "Apartamento com varanda, boa iluminação natural e condomínio com estrutura para o dia a dia.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    city: "Rio de Janeiro",
    neighborhood: "Recreio dos Bandeirantes",
    title: "Apartamento próximo à praia",
    type: "Apartamento",
    price: "R$ 520.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 82,
    description: "Planta confortável, varanda e localização que facilita aproveitar o comércio e as áreas de lazer da região.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    city: "Rio de Janeiro",
    neighborhood: "Tijuca",
    title: "Apartamento clássico perto do metrô",
    type: "Apartamento",
    price: "R$ 430.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 88,
    description: "Apartamento com três quartos, sala confortável e acesso prático ao metrô, comércio e serviços.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    city: "São João de Meriti",
    neighborhood: "Centro",
    title: "Apartamento compacto e bem localizado",
    type: "Apartamento",
    price: "R$ 198.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 0,
    area: 55,
    description: "Opção prática para quem deseja morar perto de lojas, serviços e opções de transporte.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    city: "São João de Meriti",
    neighborhood: "Vilar dos Teles",
    title: "Casa térrea com garagem",
    type: "Casa",
    price: "R$ 275.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 78,
    description: "Casa térrea com garagem, ambientes bem aproveitados e comércio variado nas proximidades.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 10,
    city: "São João de Meriti",
    neighborhood: "Coelho da Rocha",
    title: "Casa de família com quintal",
    type: "Casa",
    price: "R$ 245.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 84,
    description: "Imóvel com quintal e espaços bem distribuídos, em uma região residencial com conveniências por perto.",
    image: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1000&q=85",
  },

  {
    id: 11,
    city: "Duque de Caxias",
    neighborhood: "Centro",
    title: "Apartamento renovado com sala ampla",
    type: "Apartamento",
    price: "R$ 310.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 74,
    description: "Apartamento renovado, com ambientes integrados, boa iluminação e localização prática no Centro.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 12,
    city: "Duque de Caxias",
    neighborhood: "Jardim Primavera",
    title: "Casa espaçosa com garagem",
    type: "Casa",
    price: "R$ 365.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 128,
    description: "Casa confortável com garagem, cozinha ampla e quintal para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 13,
    city: "Duque de Caxias",
    neighborhood: "Xerém",
    title: "Casa com jardim e área externa",
    type: "Casa",
    price: "R$ 420.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 2,
    area: 156,
    description: "Casa com jardim, varanda e espaço externo, ideal para quem valoriza tranquilidade.",
    image: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 14,
    city: "Duque de Caxias",
    neighborhood: "Vila Maria Helena",
    title: "Casa contemporânea com dois quartos",
    type: "Casa",
    price: "R$ 289.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 88,
    description: "Casa prática e bem planejada, com sala confortável e área externa privativa.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 15,
    city: "Rio de Janeiro",
    neighborhood: "Campo Grande",
    title: "Casa duplex em condomínio",
    type: "Casa",
    price: "R$ 390.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 2,
    area: 105,
    description: "Casa duplex com ambientes bem divididos, vaga de garagem e espaço para toda a família.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 16,
    city: "Rio de Janeiro",
    neighborhood: "Recreio dos Bandeirantes",
    title: "Cobertura com terraço privativo",
    type: "Cobertura",
    price: "R$ 890.000",
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parkingSpots: 2,
    area: 138,
    description: "Cobertura com terraço privativo, espaços amplos e excelente potencial para receber amigos.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 17,
    city: "Rio de Janeiro",
    neighborhood: "Tijuca",
    title: "Apartamento reformado com três quartos",
    type: "Apartamento",
    price: "R$ 495.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 96,
    description: "Apartamento reformado, com planta confortável e fácil acesso ao comércio e transporte.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 18,
    city: "São João de Meriti",
    neighborhood: "Centro",
    title: "Apartamento com suíte e varanda",
    type: "Apartamento",
    price: "R$ 235.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 61,
    description: "Apartamento com suíte, varanda e ambientes funcionais próximo aos serviços do Centro.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 19,
    city: "São João de Meriti",
    neighborhood: "Vilar dos Teles",
    title: "Casa independente com área gourmet",
    type: "Casa",
    price: "R$ 330.000",
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    area: 110,
    description: "Casa independente com área gourmet, garagem e espaços pensados para o convívio familiar.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 20,
    city: "São João de Meriti",
    neighborhood: "Coelho da Rocha",
    title: "Casa confortável com varanda",
    type: "Casa",
    price: "R$ 268.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 91,
    description: "Casa com varanda, boa distribuição dos cômodos e espaço para estacionar.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 21,
    city: "Duque de Caxias",
    neighborhood: "Centro",
    title: "Apartamento com varanda e ótima iluminação",
    type: "Apartamento",
    price: "R$ 298.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 58,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 22,
    city: "Duque de Caxias",
    neighborhood: "Centro",
    title: "Apartamento próximo a escolas e comércio",
    type: "Casa",
    price: "R$ 325.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 71,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 23,
    city: "Duque de Caxias",
    neighborhood: "Centro",
    title: "Apartamento reformado com ambientes integrados",
    type: "Apartamento",
    price: "R$ 335.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 84,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 24,
    city: "Duque de Caxias",
    neighborhood: "Jardim Primavera",
    title: "Casa independente com área de serviço",
    type: "Casa",
    price: "R$ 355.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 65,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 25,
    city: "Duque de Caxias",
    neighborhood: "Jardim Primavera",
    title: "Casa duplex com quintal privativo",
    type: "Casa",
    price: "R$ 378.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 78,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 26,
    city: "Duque de Caxias",
    neighborhood: "Jardim Primavera",
    title: "Casa familiar com varanda e garagem",
    type: "Casa",
    price: "R$ 389.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 91,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 27,
    city: "Duque de Caxias",
    neighborhood: "Xerém",
    title: "Casa com amplo terreno e varanda",
    type: "Casa",
    price: "R$ 405.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 72,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 28,
    city: "Duque de Caxias",
    neighborhood: "Xerém",
    title: "Casa aconchegante em rua tranquila",
    type: "Casa",
    price: "R$ 368.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 85,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 29,
    city: "Duque de Caxias",
    neighborhood: "Xerém",
    title: "Casa com espaço para toda a família",
    type: "Casa",
    price: "R$ 435.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 98,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 30,
    city: "Duque de Caxias",
    neighborhood: "Vila Maria Helena",
    title: "Casa com acabamento moderno",
    type: "Casa",
    price: "R$ 305.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 79,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 31,
    city: "Duque de Caxias",
    neighborhood: "Vila Maria Helena",
    title: "Casa independente com quintal",
    type: "Casa",
    price: "R$ 325.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 92,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 32,
    city: "Duque de Caxias",
    neighborhood: "Vila Maria Helena",
    title: "Casa funcional perto do comércio local",
    type: "Casa",
    price: "R$ 298.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 105,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 33,
    city: "Rio de Janeiro",
    neighborhood: "Campo Grande",
    title: "Apartamento com sala ampla",
    type: "Apartamento",
    price: "R$ 285.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 86,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 34,
    city: "Rio de Janeiro",
    neighborhood: "Campo Grande",
    title: "Casa com quintal em condomínio",
    type: "Casa",
    price: "R$ 410.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 99,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 35,
    city: "Rio de Janeiro",
    neighborhood: "Campo Grande",
    title: "Apartamento com cozinha planejada",
    type: "Apartamento",
    price: "R$ 310.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 112,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 36,
    city: "Rio de Janeiro",
    neighborhood: "Recreio dos Bandeirantes",
    title: "Apartamento com varanda gourmet",
    type: "Apartamento",
    price: "R$ 575.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 93,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 37,
    city: "Rio de Janeiro",
    neighborhood: "Recreio dos Bandeirantes",
    title: "Cobertura com área de lazer",
    type: "Casa",
    price: "R$ 960.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 106,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 38,
    city: "Rio de Janeiro",
    neighborhood: "Recreio dos Bandeirantes",
    title: "Apartamento espaçoso em localização valorizada",
    type: "Apartamento",
    price: "R$ 625.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 119,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 39,
    city: "Rio de Janeiro",
    neighborhood: "Tijuca",
    title: "Apartamento perto do metrô",
    type: "Apartamento",
    price: "R$ 455.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 100,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 40,
    city: "Rio de Janeiro",
    neighborhood: "Tijuca",
    title: "Apartamento com ambientes amplos",
    type: "Casa",
    price: "R$ 475.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 113,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 41,
    city: "Rio de Janeiro",
    neighborhood: "Tijuca",
    title: "Apartamento reformado na Tijuca",
    type: "Apartamento",
    price: "R$ 510.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 126,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 42,
    city: "São João de Meriti",
    neighborhood: "Centro",
    title: "Apartamento bem distribuído",
    type: "Apartamento",
    price: "R$ 215.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 107,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 43,
    city: "São João de Meriti",
    neighborhood: "Centro",
    title: "Apartamento com vaga de garagem",
    type: "Casa",
    price: "R$ 228.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 120,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 44,
    city: "São João de Meriti",
    neighborhood: "Centro",
    title: "Casa compacta próxima ao comércio",
    type: "Apartamento",
    price: "R$ 260.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 133,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 45,
    city: "São João de Meriti",
    neighborhood: "Vilar dos Teles",
    title: "Casa com garagem coberta",
    type: "Casa",
    price: "R$ 298.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 114,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 46,
    city: "São João de Meriti",
    neighborhood: "Vilar dos Teles",
    title: "Casa independente com varanda",
    type: "Casa",
    price: "R$ 315.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 127,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 47,
    city: "São João de Meriti",
    neighborhood: "Vilar dos Teles",
    title: "Casa ampla para família",
    type: "Casa",
    price: "R$ 345.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 140,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 48,
    city: "São João de Meriti",
    neighborhood: "Coelho da Rocha",
    title: "Casa com quintal e garagem",
    type: "Casa",
    price: "R$ 255.000",
    bedrooms: 2,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    area: 121,
    description: "Imóvel com ambientes bem distribuídos, boa iluminação natural e praticidade para a rotina.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 49,
    city: "São João de Meriti",
    neighborhood: "Coelho da Rocha",
    title: "Casa com sala integrada",
    type: "Casa",
    price: "R$ 280.000",
    bedrooms: 2,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 2,
    area: 134,
    description: "Uma opção confortável, com espaços funcionais e localização próxima a serviços do bairro.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 50,
    city: "São João de Meriti",
    neighborhood: "Coelho da Rocha",
    title: "Casa confortável em rua residencial",
    type: "Casa",
    price: "R$ 292.000",
    bedrooms: 3,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 1,
    area: 147,
    description: "Imóvel demonstrativo com planta agradável e espaço para aproveitar com a família.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  }
];

export function LandingPage() {
  const [city, setCity] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [propertyConditionFilter, setPropertyConditionFilter] = useState("all");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState("all");
  const [bedroomsFilter, setBedroomsFilter] = useState("all");
  const [searched, setSearched] = useState(false);
  const [cities, setCities] = useState<Array<{id:string;name:string}>>([]);
  const [neighborhoods, setNeighborhoods] = useState<Array<{id:string;name:string}>>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingResults, setUpdatingResults] = useState(false);
  const searchRequestRef = useRef(0);

  useEffect(() => {
    const stopTracking = trackSiteVisit({ pagePath: window.location.pathname });
    try {
      let sessionId = sessionStorage.getItem("ibd_analytics_session");
      if (!sessionId) { sessionId = crypto.randomUUID(); sessionStorage.setItem("ibd_analytics_session", sessionId); }
      void supabase.rpc("record_site_visit", { p_session_id: sessionId });
    } catch { /* analytics must not block the public site */ }
    return stopTracking;
  }, []);

  useEffect(() => {
    let active = true;
    async function loadCities() {
      const { data, error: queryError } = await supabase
        .from("cities").select("id,name").eq("active", true).order("name");
      if (!active) return;
      if (queryError) setError("Não foi possível carregar os municípios. Tente novamente.");
      else setCities(data || []);
      setLoading(false);
    }
    void loadCities();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    setNeighborhoods([]);
    if (!city) return () => { active = false; };
    async function loadNeighborhoods() {
      const { data, error: queryError } = await supabase
        .from("neighborhoods").select("id,name").eq("city_id", city)
        .eq("active", true).order("name");
      if (!active) return;
      if (queryError) setError("Não foi possível carregar os bairros deste município.");
      else setNeighborhoods(data || []);
    }
    void loadNeighborhoods();
    return () => { active = false; };
  }, [city]);

  const results = useMemo(
    () => properties
      .filter((property) => propertyConditionFilter === "all" || property.propertyCondition === propertyConditionFilter)
      .filter((property) => propertyTypeFilter === "all" || property.type === propertyTypeFilter)
      .filter((property) => bedroomsFilter === "all" || (bedroomsFilter === "4+" ? property.bedrooms >= 4 : property.bedrooms === Number(bedroomsFilter)))
      .sort((a, b) => Number(b.acceptsBankFinancing === true) - Number(a.acceptsBankFinancing === true)),
    [properties, propertyConditionFilter, propertyTypeFilter, bedroomsFilter],
  );

  async function runSearch(selectedCity: string, selectedNeighborhood: string) {
    const requestId = ++searchRequestRef.current;
    setError("");
    if (!selectedCity || !selectedNeighborhood) return;
    setUpdatingResults(true);
    let propertyQuery = supabase
      .from("properties")
      .select("id,title,property_type,property_condition,price,accepts_bank_financing,bedrooms,suites,bathrooms,parking_spots,area_m2,description,city_id,neighborhood_id,cities(name),neighborhoods(name),property_photos(storage_path,display_order,is_cover)")
      .eq("status", "published")
       .eq("city_id", selectedCity);

    if (selectedNeighborhood !== "__all__") {
      propertyQuery = propertyQuery.eq("neighborhood_id", selectedNeighborhood);
    }

    const { data, error: queryError } = await propertyQuery
      .order("created_at", { ascending: false });
    if (requestId !== searchRequestRef.current) return;
    if (queryError) {
      setProperties([]);
      setError("Não foi possível realizar a busca. Tente novamente.");
      setUpdatingResults(false);
      return;
    }
    const mapped = (data || []).map((item: any) => {
      const photos = [...(item.property_photos || [])].sort((a: any,b: any) =>
        Number(b.is_cover) - Number(a.is_cover) || a.display_order - b.display_order
      );
      const imagePath = photos[0]?.storage_path;
      const image = imagePath
        ? getPropertyPhotoUrl(imagePath)
        : "";
      return {
        id: item.id,
        city: item.cities?.name || "",
        neighborhood: item.neighborhoods?.name || "",
        title: item.title,
        type: item.property_type,
        propertyCondition: item.property_condition || "ready",
        price: Number(item.price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
        acceptsBankFinancing: item.accepts_bank_financing === true,
        bedrooms: item.bedrooms,
        suites: item.suites,
        bathrooms: item.bathrooms,
        parkingSpots: item.parking_spots,
        area: Number(item.area_m2),
        description: item.description,
        image,
      } as Property;
    });
    if (requestId === searchRequestRef.current) {
      setProperties(mapped);
      setUpdatingResults(false);
    }
  }

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
    await runSearch(city, neighborhood);
  }

  return (
    <main className="home-search-page">
      <section className="home-search-content" aria-label="Busca de imóveis">
        <a className="home-search-logo-link" href="/" aria-label="Voltar para a página inicial de busca">
          <img className="home-search-logo" src="/images/logomodelo.png?v=3" alt="Imóveis de Boa" width={745} height={394} />
        </a>
        <form className="home-search-form" onSubmit={handleSearch}>
          <div className="home-search-fields">
            <div className="home-search-field">
              <label htmlFor="city">MUNICÍPIO</label>
              <select id="city" value={city} onChange={(event) => {
                const nextCity = event.target.value;
                setCity(nextCity);
                setNeighborhood("");
                if (searched && nextCity) {
                  // Depois da primeira busca, trocar o município mantém os resultados abertos.
                  setSearched(true);
                  setNeighborhood("__all__");
                  void runSearch(nextCity, "__all__");
                } else {
                  setSearched(false);
                  setProperties([]);
                }
              }} required>
                <option value="">{loading ? "Carregando municípios..." : "Selecione o município"}</option>
                {cities.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
            <div className="home-search-field">
              <label htmlFor="neighborhood">BAIRRO</label>
              <select id="neighborhood" value={neighborhood} onChange={(event) => {
                const nextNeighborhood = event.target.value;
                setNeighborhood(nextNeighborhood);
                if (searched && city && nextNeighborhood) {
                  // Depois da primeira busca, trocar o bairro atualiza os cards nesta mesma página.
                  setSearched(true);
                  void runSearch(city, nextNeighborhood);
                } else if (!searched) {
                  setProperties([]);
                }
              }} disabled={!city} required>
                <option value="">Selecione o bairro</option>
                <option value="__all__">Todos</option>
                {neighborhoods.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
          </div>
          {searched && (
            <div className="home-search-fields" style={{ marginTop: "14px", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
              <div className="home-search-field">
                <label htmlFor="property-condition-filter">CONDIÇÃO DO IMÓVEL</label>
                <select id="property-condition-filter" value={propertyConditionFilter} onChange={(event) => setPropertyConditionFilter(event.target.value)}>
                  <option value="all">Todas</option>
                  <option value="ready">Imóvel pronto</option>
                  <option value="under_construction">Imóvel em construção</option>
                </select>
              </div>
              <div className="home-search-field">
                <label htmlFor="property-type-filter">TIPO DE IMÓVEL</label>
                <select id="property-type-filter" value={propertyTypeFilter} onChange={(event) => setPropertyTypeFilter(event.target.value)}>
                  <option value="all">Todos os tipos</option>
                  {["Casa", "Casa em condomínio", "Apartamento", "Cobertura", "Terreno", "Comercial", "Outro"].map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div className="home-search-field">
                <label htmlFor="bedrooms-filter">QUANTIDADE DE QUARTOS</label>
                <select id="bedrooms-filter" value={bedroomsFilter} onChange={(event) => setBedroomsFilter(event.target.value)}>
                  <option value="all">Qualquer quantidade</option>
                  <option value="1">1 quarto</option>
                  <option value="2">2 quartos</option>
                  <option value="3">3 quartos</option>
                  <option value="4+">4 ou mais quartos</option>
                </select>
              </div>
            </div>
          )}
          <button className="home-search-button" type="submit" disabled={loading || !city || !neighborhood}>
            <Search aria-hidden="true" /> Buscar imóveis
          </button>
        </form>
        {error && <p role="alert" className="property-no-results">{error}</p>}
        {searched && (
          <section className="property-results" aria-live="polite">
            <div className="property-results-heading">
              <div>
                <p className="property-results-eyebrow">Resultado da busca</p>
                <h1>{neighborhood === "__all__" ? "Todos os imóveis do município" : `Imóveis em ${neighborhoods.find((item) => item.id === neighborhood)?.name}`}</h1>
                <p>{cities.find((item) => item.id === city)?.name} · {results.length} {results.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}</p>
              </div>
              <MapPin aria-hidden="true" />
            </div>
            {results.length > 0 ? (
              <div className="property-grid">
                {results.map((property) => (
                  <article className="property-card" key={property.id}>
                    <a className="property-image-wrap property-image-button" href={typeof property.id === "string" ? `/imovel/${property.id}` : "#"} aria-label={`Ver detalhes: ${property.title}`}>
                      {property.image ? <img src={property.image} alt={property.title} loading="lazy" /> : <div className="property-no-image">Foto não cadastrada</div>}
                      <span className="property-gallery-hint">Ver fotos</span>
                      <span className="property-type">{property.type}</span>
                    </a>
                    <div className="property-card-content">
                      <p className="property-location"><MapPin aria-hidden="true" /> {property.neighborhood}, {property.city}</p>
                      <p className="property-price">{property.price}</p>
                      {<p className={`property-financing-label ${property.acceptsBankFinancing ? "" : "property-financing-label--no"}`}>{property.acceptsBankFinancing ? "Aceita financiamento bancário" : "Não aceita financiamento bancário"}</p>}
                      <h2>{property.title}</h2>
                      <div className="property-details">
                        <span><BedDouble aria-hidden="true" /> {property.bedrooms} quartos</span>
                        <span><DoorOpen aria-hidden="true" /> {property.suites} {property.suites === 1 ? "suíte" : "suítes"}</span>
                        <span><Bath aria-hidden="true" /> {property.bathrooms} {property.bathrooms === 1 ? "banheiro" : "banheiros"}</span>
                        <span><CarFront aria-hidden="true" /> {property.parkingSpots} {property.parkingSpots === 1 ? "vaga" : "vagas"}</span>
                        <span><Maximize2 aria-hidden="true" /> {property.area} m²</span>
                      </div>
                      <div className="property-description property-rich-description" dangerouslySetInnerHTML={{ __html: cleanRichText(property.description || "") }} />
                      <a className="property-more-details" href={`/imovel/${property.id}`}>Mais detalhes <span aria-hidden="true">→</span></a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="property-no-results">
                <Search aria-hidden="true" />
                <h2>{neighborhood === "__all__" ? "Nenhum imóvel publicado encontrado neste município." : "Nenhum imóvel publicado encontrado neste bairro."}</h2>
                <p>Confira se o anúncio está com status Publicado no painel administrativo.</p>
              </div>
            )}
          </section>
        )}
      </section>
    </main>
  );
}
