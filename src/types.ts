export interface PropertyLocation {
  id: string;
  name: string;
  neighborhood: string;
  slug: 'mooca' | 'tatuape' | 'vila-ema';
  tagline: string;
  badge: string;
  formUrl: string;
  priceFrom: string;
  priceNumeric: number;
  installmentFrom: string;
  squareMeters: string;
  bedrooms: string;
  bedroomCount: number;
  bathrooms: string;
  parking: string;
  status: 'Lançamento' | 'Em Obras' | 'Pronto para Morar' | 'Breve Lançamento';
  description: string;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  amenities: { name: string; icon: string }[];
  address: string;
  nearbyPoints: { name: string; distance: string; type: 'metro' | 'shopping' | 'park' | 'food' | 'health' }[];
  financingDetails: {
    minIncome: string;
    subsidioMax?: string;
    programType: string;
    entryInstallments: string;
  };
  colorAccent: {
    bg: string;
    text: string;
    border: string;
    hover: string;
    badgeBg: string;
  };
  priceJustoHighlight?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  description: string;
  options: {
    text: string;
    icon: string;
    match: 'mooca' | 'tatuape' | 'vila-ema';
    detail: string;
  }[];
}

export interface SimulatorState {
  propertyValue: number;
  downPayment: number;
  termMonths: number;
  interestRate: number;
  useFgts: boolean;
  fgtsAmount: number;
}
