import { PropertyLocation, QuizQuestion } from '../types';

export const PROPERTY_LOCATIONS: PropertyLocation[] = [
  // --- MOOCA OPTIONS (Preços Justos: R$ 245k a R$ 349k) ---
  {
    id: 'mooca-smart',
    name: 'Studio & Smart Mooca',
    neighborhood: 'Mooca',
    slug: 'mooca',
    tagline: 'Design Inteligente, Praticidade e o Menor Preço por m² da Região',
    badge: 'Preço Justo • Oportunidade',
    priceJustoHighlight: 'Economia real de até 22% em relação à média do m² da Mooca',
    formUrl: 'https://forms.gle/2ztLz9TTB3Kpq7xC9',
    priceFrom: 'R$ 245.000',
    priceNumeric: 245000,
    installmentFrom: 'R$ 890/mês',
    squareMeters: '26 a 38 m²',
    bedrooms: 'Studio & 1 Dormitório',
    bedroomCount: 1,
    bathrooms: '1 banheiro',
    parking: 'Opção com ou sem vaga',
    status: 'Lançamento',
    description:
      'A porta de entrada mais acessível para morar ou investir na Mooca. Plantas compactas hiper funcionais, a poucos passos da Rua da Mooca e Av. Paes de Barros, com lavanderia coletiva OMO, coworking integrado e rooftop com vista livre.',
    heroImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'Preço promocional de tabela zero direto com a construtora',
      'A 500m da Estação CPTM Juventus-Mooca',
      'Ideal para 1º imóvel com parcelas menores que aluguel',
      'Coworking equipado com internet de alta velocidade e cabines acústicas',
      'ITBI e Registro 100% Grátis durante a campanha'
    ],
    amenities: [
      { name: 'Rooftop Lounge', icon: 'Wine' },
      { name: 'Fitness Center Equipado', icon: 'Dumbbell' },
      { name: 'Coworking com Cabines', icon: 'Laptop' },
      { name: 'Lavanderia Coletiva OMO', icon: 'Shirt' },
      { name: 'Espaço Delivery Seguro', icon: 'Package' },
      { name: 'Bicicletário Compartilhado', icon: 'Bike' }
    ],
    address: 'Próximo à Av. Paes de Barros e Rua Taquari - Mooca',
    nearbyPoints: [
      { name: 'Estação Juventus-Mooca (Linha 10)', distance: '500 m', type: 'metro' },
      { name: 'Universidade São Judas', distance: '650 m', type: 'park' },
      { name: 'Cantinas Tradicionais da Mooca', distance: '350 m', type: 'food' },
      { name: 'Mooca Plaza Shopping', distance: '1.9 km', type: 'shopping' }
    ],
    financingDetails: {
      minIncome: 'R$ 5.200 (composição de até 3 pessoas)',
      programType: 'SBPE / Financiamento Caixa com Taxas Reduzidas',
      entryInstallments: 'Entrada parcelada em até 50x sem juros'
    },
    colorAccent: {
      bg: 'bg-[#D4D1CA]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },
  {
    id: 'mooca-tradizione',
    name: 'Vila Tradizione Mooca',
    neighborhood: 'Mooca',
    slug: 'mooca',
    tagline: 'O 2 Dormitórios Perfeito para a Família com Preço Justo e Varanda Grill',
    badge: 'Preço Justo • Familiar',
    priceJustoHighlight: 'Valor abaixo da média com vaga de garagem livre inclusa',
    formUrl: 'https://forms.gle/2ztLz9TTB3Kpq7xC9',
    priceFrom: 'R$ 299.000',
    priceNumeric: 299000,
    installmentFrom: 'R$ 1.090/mês',
    squareMeters: '48 a 62 m²',
    bedrooms: '2 dormitórios (opção de suíte)',
    bedroomCount: 2,
    bathrooms: '1 a 2 banheiros',
    parking: '1 vaga de garagem coberta',
    status: 'Lançamento',
    description:
      'Planejado para quem busca espaço confortável, varanda gourmet integrada à cozinha e lazer completo com piscina para as crianças. Conforto e tranquilidade na parte nobre da Mooca.',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'Varanda Grill integrada com vista panorâmica',
      'Piscina adulto e infantil com solarium',
      'Vaga de garagem demarcada e coberta',
      'Excelente relação custo-benefício para famílias',
      'Isenção total de ITBI e Registro no cadastro'
    ],
    amenities: [
      { name: 'Piscina Adulto & Infantil', icon: 'Waves' },
      { name: 'Churrasqueira com Forno de Pizza', icon: 'Utensils' },
      { name: 'Brinquedoteca & Playground', icon: 'Smile' },
      { name: 'Fitness Center Completo', icon: 'Dumbbell' },
      { name: 'Salão de Festas com Espaço Gourmet', icon: 'PartyPopper' },
      { name: 'Pet Place com Circuito Agility', icon: 'Dog' }
    ],
    address: 'Próximo à Av. Paes de Barros e Rua Juventus - Mooca',
    nearbyPoints: [
      { name: 'Clube Atlético Juventus', distance: '700 m', type: 'park' },
      { name: 'Estação Juventus-Mooca', distance: '850 m', type: 'metro' },
      { name: 'Hospital São Cristóvão', distance: '1.1 km', type: 'health' },
      { name: 'Padarias Tradicionais da Mooca', distance: '250 m', type: 'food' }
    ],
    financingDetails: {
      minIncome: 'R$ 6.800 (pode somar renda com cônjuge/família)',
      programType: 'SBPE / Financiamento Caixa',
      entryInstallments: 'Entrada parcelada em até 48x'
    },
    colorAccent: {
      bg: 'bg-[#D4D1CA]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },
  {
    id: 'mooca-origem',
    name: 'Residencial Origem Mooca',
    neighborhood: 'Mooca',
    slug: 'mooca',
    tagline: 'A Tradição Mooquense com Lazer de Clube Resort e Suítes Nobres',
    badge: 'Campanha Tradição & Conforto',
    priceJustoHighlight: 'Metragem ampla e acabamentos nobres com valor promocional de lançamento',
    formUrl: 'https://forms.gle/2ztLz9TTB3Kpq7xC9',
    priceFrom: 'R$ 349.000',
    priceNumeric: 349000,
    installmentFrom: 'R$ 1.250/mês',
    squareMeters: '54 a 84 m²',
    bedrooms: '2 e 3 dormitórios (1 a 2 suítes)',
    bedroomCount: 3,
    bathrooms: '2 banheiros',
    parking: '1 ou 2 vagas demarcadas',
    status: 'Lançamento',
    description:
      'Empreendimento premium com arquitetura acolhedora, varanda gourmet espaçosa com churrasqueira a carvão e mais de 15 itens de lazer estilo resort entregues totalmente equipados e decorados.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'Varanda Gourmet com churrasqueira a carvão',
      'Piscina adulto e infantil com solarium no rooftop',
      'A 6 min da Estação Juventus-Mooca e Av. Paes de Barros',
      'ITBI e Registro Grátis para cadastros da campanha',
      'Ponto de recarga para carros elétricos'
    ],
    amenities: [
      { name: 'Piscina Adulto & Infantil', icon: 'Waves' },
      { name: 'Espaço Gourmet & Churrasqueira', icon: 'Utensils' },
      { name: 'Fitness Center Completo', icon: 'Dumbbell' },
      { name: 'Brinquedoteca & Playground', icon: 'Smile' },
      { name: 'Coworking com Cabines Privativas', icon: 'Laptop' },
      { name: 'Pet Place & Pet Care', icon: 'Dog' },
      { name: 'Bicicletário com Oficina', icon: 'Bike' },
      { name: 'Minimarket 24 horas', icon: 'ShoppingBag' }
    ],
    address: 'Próximo à Av. Paes de Barros e Rua da Mooca - SP',
    nearbyPoints: [
      { name: 'Estação Juventus-Mooca (CPTM Linha 10)', distance: '650 m', type: 'metro' },
      { name: 'Cantinas e Restaurantes Tradicionais', distance: '300 m', type: 'food' },
      { name: 'Hospital Villa-Lobos / São Cristóvão', distance: '1.2 km', type: 'health' },
      { name: 'Mooca Plaza Shopping', distance: '1.8 km', type: 'shopping' }
    ],
    financingDetails: {
      minIncome: 'R$ 7.500 (composição flexível)',
      programType: 'SBPE / Financiamento Caixa ou Bancos Privados',
      entryInstallments: 'Entrada facilitada em até 48x direto com a construtora'
    },
    colorAccent: {
      bg: 'bg-[#D4D1CA]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },

  // --- TATUAPÉ OPTIONS (Preços Justos: R$ 279k a R$ 489k) ---
  {
    id: 'tatuape-smart',
    name: 'Smart Living Tatuapé Metrô',
    neighborhood: 'Tatuapé',
    slug: 'tatuape',
    tagline: 'O Preço Mais Justo do Tatuapé ao Lado do Metrô e Shopping Boulevard',
    badge: 'Preço Justo • Compacto',
    priceJustoHighlight: 'Oportunidade rara: morar no Tatuapé a partir de R$ 279 mil',
    formUrl: 'https://forms.gle/389vEVUdHwJVn8WG9',
    priceFrom: 'R$ 279.000',
    priceNumeric: 279000,
    installmentFrom: 'R$ 980/mês',
    squareMeters: '32 a 46 m²',
    bedrooms: '1 e 2 dormitórios',
    bedroomCount: 1,
    bathrooms: '1 banheiro',
    parking: 'Opção com vaga',
    status: 'Lançamento',
    description:
      'Uma oportunidade inédita de conquistar seu apartamento no Tatuapé com parcelas acessíveis. A 400m da estação de Metrô, com condomínio inteligente de baixo custo, academia panorâmica e coworking.',
    heroImage: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'A 400 metros da Estação Metrô Carrão / Tatuapé',
      'Valor de lançamento imbatível na região do Tatuapé',
      'Varanda com espaço para mesa de home office ou descanso',
      'Rooftop com piscina e vista panorâmica da Zona Leste',
      'Custos de ITBI e Registro totalmente pagos pela construtora'
    ],
    amenities: [
      { name: 'Piscina Panorâmica no Rooftop', icon: 'Waves' },
      { name: 'Academia Completa', icon: 'Dumbbell' },
      { name: 'Coworking com Sala de Reunião', icon: 'Laptop' },
      { name: 'Salão Gourmet & Grill', icon: 'Utensils' },
      { name: 'Espaço Delivery com Lockers', icon: 'Package' },
      { name: 'Lavanderia Compartilhada', icon: 'Shirt' }
    ],
    address: 'Próximo à Rua Melo Freire e Metrô Carrão / Tatuapé - SP',
    nearbyPoints: [
      { name: 'Estação Metrô Carrão (Linha 3-Vermelha)', distance: '400 m', type: 'metro' },
      { name: 'Shopping Metrô Boulevard Tatuapé', distance: '750 m', type: 'shopping' },
      { name: 'Parque do Piqueri', distance: '1.2 km', type: 'park' },
      { name: 'Radial Leste (Acesso Rápido ao Centro)', distance: '250 m', type: 'metro' }
    ],
    financingDetails: {
      minIncome: 'R$ 5.900 (renda familiar conjunta)',
      programType: 'Financiamento Caixa / SBPE com Taxas Especiais',
      entryInstallments: 'Entrada parcelada em até 54x'
    },
    colorAccent: {
      bg: 'bg-[#BCB8AD]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },
  {
    id: 'tatuape-ceret',
    name: 'Residencial Parque Ceret',
    neighborhood: 'Tatuapé',
    slug: 'tatuape',
    tagline: 'Excelente Custo-Benefício ao Lado do CERET e Shopping Anália Franco',
    badge: 'Preço Justo • Parque & Família',
    priceJustoHighlight: 'Alto padrão de acabamento por um valor justo e competitivo no Tatuapé',
    formUrl: 'https://forms.gle/389vEVUdHwJVn8WG9',
    priceFrom: 'R$ 395.000',
    priceNumeric: 395000,
    installmentFrom: 'R$ 1.450/mês',
    squareMeters: '52 a 72 m²',
    bedrooms: '2 e 3 dormitórios (1 suíte)',
    bedroomCount: 2,
    bathrooms: '2 banheiros',
    parking: '1 ou 2 vagas demarcadas',
    status: 'Lançamento',
    description:
      'Viva a poucos minutos das pistas de caminhada do Parque CERET e da sofisticação do Shopping Anália Franco. Apartamentos amplos com varanda gourmet, lazer estilo resort e fluxo de obras facilitado.',
    heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'A 3 min do Parque CERET e Shopping Anália Franco',
      'Varanda com churrasqueira integrada ao living',
      'Quadra recreativa e beach tennis no condomínio',
      'Condições especiais com bônus de entrada na campanha',
      'Isenção de taxas cartorárias (ITBI + Registro)'
    ],
    amenities: [
      { name: 'Piscina com Deck Molhado', icon: 'Waves' },
      { name: 'Quadra de Beach Tennis', icon: 'Activity' },
      { name: 'Salão de Festas Prime', icon: 'PartyPopper' },
      { name: 'Churrasqueira com Choppeira', icon: 'Utensils' },
      { name: 'Academia Climatizada', icon: 'Dumbbell' },
      { name: 'Pet Place com Grama Natural', icon: 'Dog' }
    ],
    address: 'Região do Parque CERET / Anália Franco - Tatuapé - SP',
    nearbyPoints: [
      { name: 'Parque CERET (Pistas e Piscinas)', distance: '400 m', type: 'park' },
      { name: 'Shopping Anália Franco', distance: '850 m', type: 'shopping' },
      { name: 'Hospital São Luiz Anália Franco', distance: '1.2 km', type: 'health' },
      { name: 'Rua Itapura (Gastronomia & Bares)', distance: '900 m', type: 'food' }
    ],
    financingDetails: {
      minIncome: 'R$ 8.500 (composição familiar flexível)',
      programType: 'Financiamento Bancário / SBPE',
      entryInstallments: 'Entrada facilitada direto com a construtora'
    },
    colorAccent: {
      bg: 'bg-[#BCB8AD]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },
  {
    id: 'tatuape-iconic',
    name: 'Iconic Tatuapé Prime',
    neighborhood: 'Tatuapé',
    slug: 'tatuape',
    tagline: 'Alto Padrão, Estilo de Vida Cosmopolita e Máxima Valorização',
    badge: 'Campanha Exclusiva Prime',
    priceJustoHighlight: 'Tabela promocional exclusiva de lançamento para as primeiras unidades',
    formUrl: 'https://forms.gle/389vEVUdHwJVn8WG9',
    priceFrom: 'R$ 489.000',
    priceNumeric: 489000,
    installmentFrom: 'R$ 1.890/mês',
    squareMeters: '56 a 128 m²',
    bedrooms: '2, 3 e 4 dorms (1 a 3 suítes)',
    bedroomCount: 3,
    bathrooms: '2 a 4 banheiros',
    parking: '1 ou 2 vagas demarcadas',
    status: 'Lançamento',
    description:
      'O endereço mais valorizado e desejado da Zona Leste. Empreendimento de altíssimo padrão com arquitetura contemporânea, acabamentos nobres, lazer no 28º andar e localização privilegiada no polo gastronômico do Tatuapé.',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'Rooftop Lounge com Piscina de Borda Infinita e vista 360° de SP',
      'A poucos passos do Polo Gastronômico da Rua Itapura e Euclides Pacheco',
      'Fechadura biométrica e automação residencial integrada',
      'Condições especiais de lançamento com bônus de entrada',
      'Proximidade direta ao Shopping Anália Franco e Parque Ceret'
    ],
    amenities: [
      { name: 'Sky Pool Borda Infinita', icon: 'Waves' },
      { name: 'Rooftop Lounge & Bar', icon: 'Wine' },
      { name: 'Spa & Sauna Seca/Úmida', icon: 'Sparkles' },
      { name: 'Academia assinada com Cross Training', icon: 'Dumbbell' },
      { name: 'Salão de Festas Prime com Terraço', icon: 'PartyPopper' },
      { name: 'Quadra de Beach Tennis & Poliesportiva', icon: 'Activity' },
      { name: 'Espaço Delivery com Lockers Inteligentes', icon: 'Package' },
      { name: 'Vaga com Carregador Veicular', icon: 'Zap' }
    ],
    address: 'Região Nobre do Tatuapé / Próximo à Rua Itapura - SP',
    nearbyPoints: [
      { name: 'Shopping Anália Franco & Parque CERET', distance: '4 min', type: 'shopping' },
      { name: 'Estação Metrô Tatuapé (Linha 3-Vermelha)', distance: '800 m', type: 'metro' },
      { name: 'Restaurantes e Bares da Rua Itapura', distance: '250 m', type: 'food' },
      { name: 'Hospital São Luiz Anália Franco', distance: '1.1 km', type: 'health' }
    ],
    financingDetails: {
      minIncome: 'R$ 11.000 (composição familiar flexível)',
      programType: 'Financiamento Bancário Personalizado / SFH',
      entryInstallments: 'Fluxo de obras com 30% no período de construção e 70% financiamento'
    },
    colorAccent: {
      bg: 'bg-[#BCB8AD]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },

  // --- VILA EMA OPTIONS (Preços Justos: R$ 199k a R$ 259k) ---
  {
    id: 'vila-ema-estacao',
    name: 'Estação Vila Ema São Lucas',
    neighborhood: 'Vila Ema',
    slug: 'vila-ema',
    tagline: 'O Menor Preço da Zona Leste com Subsídio Minha Casa Minha Vida',
    badge: 'Preço Mais Justo • A Partir de R$ 199k',
    priceJustoHighlight: 'Preço recorde de acessibilidade: entrada zero com FGTS e parcelas a partir de R$ 680',
    formUrl: 'https://forms.gle/2RuE2BFtZuVAxUk26',
    priceFrom: 'R$ 199.000',
    priceNumeric: 199000,
    installmentFrom: 'R$ 680/mês',
    squareMeters: '28 a 44 m²',
    bedrooms: 'Studio e 2 dormitórios',
    bedroomCount: 1,
    bathrooms: '1 banheiro',
    parking: 'Opção com ou sem vaga',
    status: 'Lançamento',
    description:
      'A oportunidade mais justa e acessível de São Paulo para conquistar a casa própria. Ao lado da estação de monotrilho São Lucas (Linha 15-Prata), com subsídio do Governo Federal de até R$ 55 mil e parcelas mais baratas que um aluguel simples.',
    heroImage: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'Preço a partir de R$ 199.000 (O mais justo de SP)',
      'A apenas 250m da Estação São Lucas (Monotrilho Linha 15)',
      'Subsídios governamentais de até R$ 55.000',
      'Possibilidade de ENTRADA ZERO utilizando FGTS',
      'Escritura e Registro 100% Grátis inclusos'
    ],
    amenities: [
      { name: 'Piscina com Solarium', icon: 'Waves' },
      { name: 'Churrasqueira Coberta', icon: 'Utensils' },
      { name: 'Fitness Externo & Sala de Treino', icon: 'Dumbbell' },
      { name: 'Lavanderia Coletiva OMO', icon: 'Shirt' },
      { name: 'Salão de Festas Equipado', icon: 'PartyPopper' },
      { name: 'Playground & Horta', icon: 'Sprout' }
    ],
    address: 'Av. Prof. Luiz Ignácio Anhaia Mello - Vila Ema - SP',
    nearbyPoints: [
      { name: 'Estação São Lucas (Linha 15-Prata)', distance: '250 m (3 min a pé)', type: 'metro' },
      { name: 'Assaí Atacadista & Supermercado Joanin', distance: '350 m', type: 'shopping' },
      { name: 'Parque Ecológico Vila Prudente', distance: '1.4 km', type: 'park' },
      { name: 'Linha 2-Verde do Metrô (Conexão Rápida)', distance: '8 min', type: 'metro' }
    ],
    financingDetails: {
      minIncome: 'R$ 2.400 (renda familiar conjunta)',
      subsidioMax: 'Até R$ 55.000',
      programType: 'Minha Casa Minha Vida (Faixas 1 e 2)',
      entryInstallments: 'Entrada parcelada em até 60x direto no boleto'
    },
    colorAccent: {
      bg: 'bg-[#A6A295]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },
  {
    id: 'vila-ema-grand',
    name: 'Grand Viva Vila Ema',
    neighborhood: 'Vila Ema',
    slug: 'vila-ema',
    tagline: 'Mobilidade ao Lado do Metrô, Lazer Completo e Condomínio Super Econômico',
    badge: 'Campanha MCMV & SBPE',
    priceJustoHighlight: 'Condomínio de baixo custo com ampla área de lazer entregue equipada',
    formUrl: 'https://forms.gle/2RuE2BFtZuVAxUk26',
    priceFrom: 'R$ 229.000',
    priceNumeric: 229000,
    installmentFrom: 'R$ 790/mês',
    squareMeters: '34 a 54 m²',
    bedrooms: '1 e 2 dormitórios (opção com varanda)',
    bedroomCount: 2,
    bathrooms: '1 banheiro',
    parking: 'Opção com ou sem vaga',
    status: 'Lançamento',
    description:
      'A união perfeita de mobilidade, economia e lazer estilo clube. Ao lado da estação do Monotrilho/Metrô, plantas funcionais com ventilação natural e taxa de condomínio reduzida.',
    heroImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'A 350 metros da Estação de Metrô / Monotrilho Linha 15-Prata',
      'Subsídios do Governo de até R$ 55.000 (Minha Casa Minha Vida)',
      'Possibilidade de Entrada Zero com FGTS',
      'Documentação Grátis (Escritura + Registro) na campanha atual',
      'Lazer completo entregue equipado e decorado sem taxa extra'
    ],
    amenities: [
      { name: 'Piscina com Deck Molhado', icon: 'Waves' },
      { name: 'Churrasqueira com Forno de Pizza', icon: 'Utensils' },
      { name: 'Fitness Externo & Sala de Ginástica', icon: 'Dumbbell' },
      { name: 'Salão de Jogos & Gamer Zone', icon: 'Gamepad2' },
      { name: 'Espaço Luau com Fire Pit', icon: 'Flame' },
      { name: 'Playground e Horta Comunitária', icon: 'Sprout' },
      { name: 'Lavanderia Coletiva OMO', icon: 'Shirt' },
      { name: 'Bicicletário Compartilhado', icon: 'Bike' }
    ],
    address: 'Av. Prof. Luiz Ignácio Anhaia Mello / Vila Ema - SP',
    nearbyPoints: [
      { name: 'Estação São Lucas / Oratório (Linha 15-Prata)', distance: '350 m (4 min a pé)', type: 'metro' },
      { name: 'Supermercado Joanin & Assaí Atacadista', distance: '400 m', type: 'shopping' },
      { name: 'Parque Ecológico Vila Prudente', distance: '1.5 km', type: 'park' },
      { name: 'Acesso rápido à Av. Salim Farah Maluf', distance: '3 min', type: 'metro' }
    ],
    financingDetails: {
      minIncome: 'R$ 2.900 (renda familiar conjunta)',
      subsidioMax: 'Até R$ 55.000',
      programType: 'Minha Casa Minha Vida (Faixas 1, 2 e 3) & SBPE',
      entryInstallments: 'Entrada parcelada em até 60x direto no boleto'
    },
    colorAccent: {
      bg: 'bg-[#A6A295]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  },
  {
    id: 'vila-ema-jardins',
    name: 'Jardins da Vila Ema Clube',
    neighborhood: 'Vila Ema',
    slug: 'vila-ema',
    tagline: 'Apartamentos de 2 Dormitórios com Varanda e Vaga Demarcada',
    badge: 'Preço Justo • 2 Dormitórios c/ Vaga',
    priceJustoHighlight: 'Melhor custo por m² de 2 dormitórios com vaga demarcada da Zona Leste',
    formUrl: 'https://forms.gle/2RuE2BFtZuVAxUk26',
    priceFrom: 'R$ 259.000',
    priceNumeric: 259000,
    installmentFrom: 'R$ 890/mês',
    squareMeters: '46 a 56 m²',
    bedrooms: '2 dormitórios com varanda',
    bedroomCount: 2,
    bathrooms: '1 banheiro',
    parking: '1 vaga de garagem demarcada',
    status: 'Lançamento',
    description:
      'Plantas confortáveis com varanda espaçosa, vaga de garagem livre e condomínio clube com piscina semiolímpica, quadra poliesportiva e pomar com árvores frutíferas.',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    highlights: [
      'Vaga de garagem livre e demarcada inclusa no preço',
      'Varanda com espaço para mesa e vista arborizada',
      'Enquadramento no Minha Casa Minha Vida ou SBPE',
      'Piscina semiolímpica com raia de 25 metros',
      'ITBI e Registro Grátis garantidos na campanha'
    ],
    amenities: [
      { name: 'Piscina Raia de 25m & Infantil', icon: 'Waves' },
      { name: 'Quadra Poliesportiva', icon: 'Activity' },
      { name: 'Churrasqueiras com Pérgola', icon: 'Utensils' },
      { name: 'Academia & Espaço Funcional', icon: 'Dumbbell' },
      { name: 'Pomar & Horta Orgânica', icon: 'Sprout' },
      { name: 'Pet Park com Equipamentos', icon: 'Dog' }
    ],
    address: 'Rua Solidônio Leite / Vila Ema - SP',
    nearbyPoints: [
      { name: 'Estação Camilo Haddad / São Lucas', distance: '600 m', type: 'metro' },
      { name: 'Comércio, Padarias e Bancos da Vila Ema', distance: '200 m', type: 'food' },
      { name: 'Parque Ecológico Vila Prudente', distance: '1.8 km', type: 'park' }
    ],
    financingDetails: {
      minIncome: 'R$ 3.800 (pode somar renda)',
      programType: 'MCMV & Financiamento Caixa',
      entryInstallments: 'Entrada em até 60x sem juros'
    },
    colorAccent: {
      bg: 'bg-[#A6A295]',
      text: 'text-stone-900',
      border: 'border-stone-400',
      hover: 'hover:bg-stone-800',
      badgeBg: 'bg-stone-100 text-stone-900 border-stone-300'
    }
  }
];

export const CAMPAIGN_ADVANTAGES = [
  {
    icon: 'Percent',
    title: 'Preços Justos & Tabela Zero',
    description: 'Imóveis negociados diretamente com as construtoras com valores de m² até 25% abaixo da média da região.'
  },
  {
    icon: 'FileCheck',
    title: 'ITBI e Registro 100% Grátis',
    description: 'Economia real de mais de R$ 12.000 nos custos de documentação e cartório durante o período de campanha.'
  },
  {
    icon: 'Coins',
    title: 'Uso do FGTS + Entrada em até 60x',
    description: 'Utilize o saldo do seu FGTS como entrada ou amortização, com parcelamento do saldo direto no fluxo de obras.'
  },
  {
    icon: 'ShieldCheck',
    title: 'Análise de Crédito Sem Custo',
    description: 'Simulação rápida com resposta em até 2 horas por consultores especialistas credenciados pela Caixa.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Qual é o seu principal objetivo com este imóvel?',
    description: 'Isso nos ajuda a encontrar a opção com o preço e a localização perfeitos para você.',
    options: [
      {
        text: 'Conquistar o 1º imóvel pelo menor preço possível (a partir de R$ 199 mil)',
        icon: 'Key',
        match: 'vila-ema',
        detail: 'Foco em máxima economia, subsídio MCMV e monotrilho'
      },
      {
        text: 'Espaço, aconchego e tradição na Mooca com preço justo e varanda',
        icon: 'Home',
        match: 'mooca',
        detail: 'Foco em qualidade de vida, gastronomia e conforto familiar'
      },
      {
        text: 'Tatuapé com alto padrão ou compacto ao lado do metrô',
        icon: 'Crown',
        match: 'tatuape',
        detail: 'Foco em valorização, shoppings e conveniência total'
      }
    ]
  },
  {
    id: 2,
    question: 'Qual faixa de investimento / renda mensal melhor representa sua realidade?',
    description: 'Você pode compor renda com cônjuge, pais ou familiares.',
    options: [
      {
        text: 'Renda de R$ 2.400 a R$ 6.500 (Imóveis de R$ 199k a R$ 259k)',
        icon: 'Wallet',
        match: 'vila-ema',
        detail: 'Perfeito para subsídios de até R$ 55 mil'
      },
      {
        text: 'Renda de R$ 5.200 a R$ 10.000 (Imóveis de R$ 245k a R$ 349k)',
        icon: 'CreditCard',
        match: 'mooca',
        detail: 'Excelente enquadramento com parcelas a partir de R$ 890'
      },
      {
        text: 'Renda a partir de R$ 6.000 (Imóveis de R$ 279k a R$ 489k)',
        icon: 'TrendingUp',
        match: 'tatuape',
        detail: 'Opções compactas acessíveis ou plantas nobres com rooftop'
      }
    ]
  },
  {
    id: 3,
    question: 'O que é indispensável na sua nova rotina diária?',
    description: 'A localização ideal transforma seu dia a dia.',
    options: [
      {
        text: 'Metrô a 3 minutos a pé para economizar tempo e dinheiro',
        icon: 'Train',
        match: 'vila-ema',
        detail: 'Linha 15-Prata integrada com a Linha 2-Verde (Paulista)'
      },
      {
        text: 'Clima acolhedor de bairro, padarias, cantinas e segurança',
        icon: 'Coffee',
        match: 'mooca',
        detail: 'Cultura única e as melhores cantinas tradicionais de SP'
      },
      {
        text: 'Shoppings, academias premium, parques e fácil acesso à Radial',
        icon: 'Sparkles',
        match: 'tatuape',
        detail: 'Polo do CERET, Anália Franco e Rua Itapura'
      }
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: 'Juliana & Rodrigo Silva',
    location: 'Compradores - Mooca',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    comment:
      'Conseguimos comprar nosso 2 dormitórios na Mooca por R$ 299 mil com entrada super facilitada e ITBI grátis da campanha. O preço foi muito justo para o padrão da região!',
    rating: 5,
    unit: 'Vila Tradizione Mooca - 48m² c/ Vaga'
  },
  {
    name: 'Lucas Ferreira',
    location: 'Comprador - Tatuapé',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    comment:
      'Achei que o Tatuapé estava fora do meu orçamento, mas com o Smart Living Tatuapé por R$ 279 mil ao lado do metrô foi a oportunidade perfeita para sair do aluguel.',
    rating: 5,
    unit: 'Smart Living Tatuapé Metrô'
  },
  {
    name: 'Beatriz Martins',
    location: 'Compradora - Vila Ema',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    comment:
      'Comprei por R$ 199 mil na Estação Vila Ema com subsídio do Minha Casa Minha Vida. Pago R$ 680 de prestação, bem menos do que eu pagava no aluguel!',
    rating: 5,
    unit: 'Estação Vila Ema São Lucas - 2 Dorms'
  }
];

export const FAQ_ITEMS = [
  {
    question: 'Por que os preços dos imóveis desta campanha são mais justos?',
    answer:
      'Nossa campanha reúne oportunidades negociadas na tabela zero de lançamento diretamente com as incorporadoras parceiras na Zona Leste, garantindo preços por metro quadrado até 25% mais baixos que a média do mercado, sem intermediários adicionais e com subsídio nos custos cartorários de ITBI e Registro.'
  },
  {
    question: 'Como funciona o preenchimento do formulário da campanha?',
    answer:
      'Cada região (Mooca, Tatuapé ou Vila Ema) possui um formulário oficial e seguro no Google Forms. Ao selecionar o imóvel e clicar no botão, você preenche seus dados básicos de contato para receber a tabela de preços oficial detalhada, simulação de crédito e agendar visita VIP ao decorado.'
  },
  {
    question: 'É possível comprar com Entrada Zero ou parcelada?',
    answer:
      'Sim! Empreendimentos enquadrados no Minha Casa Minha Vida (especialmente na Vila Ema a partir de R$ 199 mil) permitem entrada zero com o uso do saldo de FGTS e subsídios. Nas opções de 2 e 3 dormitórios na Mooca e Tatuapé, a construtora parcela a entrada em até 60 vezes direto no fluxo de obras.'
  },
  {
    question: 'Posso somar renda com outras pessoas para aprovar o financiamento?',
    answer:
      'Sim, a composição de renda familiar permite somar o ganho de até 3 pessoas (cônjuges, pais, filhos, irmãos ou parceiros), facilitando a aprovação do crédito e garantindo menores taxas de juros.'
  },
  {
    question: 'Como funciona o benefício de ITBI e Registro 100% Grátis?',
    answer:
      'Durante o período promocional desta campanha, as taxas cartorárias de Imposto de Transmissão de Bens Imóveis (ITBI) e Registro de Imóveis são 100% custeadas pela construtora para todos os clientes cadastrados pelos formulários oficiais desta página.'
  }
];
