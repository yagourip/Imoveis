import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Car,
  Maximize2,
  BedDouble,
  Bath,
  Train,
  Sparkles,
  DollarSign,
  Tag,
  CheckCircle2
} from 'lucide-react';
import { PropertyLocation } from '../types';

interface NeighborhoodCardProps {
  property: PropertyLocation;
  index: number;
}

export const NeighborhoodCard: React.FC<NeighborhoodCardProps> = ({ property, index }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const getGeometricMonogram = (slug: string) => {
    switch (slug) {
      case 'mooca':
        return (
          <div className="w-14 h-14 bg-[#D4D1CA] rounded-full border-2 border-white flex items-center justify-center text-stone-900 text-xl font-serif font-bold shadow-xs">
            M
          </div>
        );
      case 'tatuape':
        return (
          <div className="w-14 h-14 bg-[#BCB8AD] rotate-45 border-2 border-white flex items-center justify-center text-stone-900 text-xl font-serif font-bold shadow-xs">
            <span className="-rotate-45">T</span>
          </div>
        );
      default:
        return (
          <div className="w-16 h-12 bg-[#A6A295] rounded-lg border-2 border-white flex items-center justify-center text-white text-lg font-serif font-bold shadow-xs">
            VE
          </div>
        );
    }
  };

  return (
    <article
      id={property.id || property.slug}
      className="scroll-mt-24 bg-white border border-stone-200 shadow-xs mb-12 overflow-hidden"
    >
      {/* Top Architectural Header Bar */}
      <div className="p-6 sm:p-10 border-b border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white">
        <div className="flex items-start sm:items-center gap-5">
          {getGeometricMonogram(property.slug)}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400">
                {property.neighborhood}
              </span>
              <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
              <span className="px-2 py-0.5 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-wider">
                {property.badge}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-600">
                • {property.status}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-stone-900">
              {property.name}
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              {property.address}
            </p>
          </div>
        </div>

        <div className="flex flex-col md:items-end border-t md:border-t-0 md:border-l border-stone-200 pt-4 md:pt-0 md:pl-8">
          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
            Preço Justo de Lançamento
          </span>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-serif text-stone-900 my-0.5">
            {property.priceFrom}
          </div>
          <span className="text-xs text-stone-500 font-medium">
            Parcelas estimadas de {property.installmentFrom}
          </span>
        </div>
      </div>

      {/* Preço Justo Highlight Banner if available */}
      {property.priceJustoHighlight && (
        <div className="bg-[#F8F7F4] px-6 sm:px-10 py-3 border-b border-stone-200 flex items-center gap-2.5 text-xs text-stone-800">
          <Tag className="w-3.5 h-3.5 text-stone-600 shrink-0" />
          <span className="font-semibold text-[11px] uppercase tracking-wider text-stone-500">Diferencial Comercial:</span>
          <span className="font-medium text-stone-900">{property.priceJustoHighlight}</span>
        </div>
      )}

      <div className="p-6 sm:p-10">
        {/* Gallery & Core Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-10">
          {/* Gallery Carousel */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative h-64 sm:h-84 lg:h-96 border border-stone-200 overflow-hidden bg-stone-100">
              <img
                src={property.gallery[activeImageIndex] || property.heroImage}
                alt={`Perspectiva ${property.name} ${activeImageIndex + 1}`}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute top-4 right-4 bg-white/95 text-stone-900 text-[10px] font-bold uppercase tracking-wider px-3 py-1 border border-stone-200 shadow-xs">
                Perspectiva {activeImageIndex + 1} de {property.gallery.length}
              </div>
            </div>

            {/* Thumbnail Selectors */}
            <div className="grid grid-cols-4 gap-2">
              {property.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative h-16 sm:h-20 border transition-all cursor-pointer overflow-hidden ${
                    activeImageIndex === idx
                      ? 'border-stone-900 ring-1 ring-stone-900'
                      : 'border-stone-200 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Specifications & Key Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-1">
                Conceito do Empreendimento
              </span>
              <h3 className="text-xl font-serif text-stone-900 mb-2">
                {property.tagline}
              </h3>
              <p className="text-stone-500 text-xs sm:text-sm leading-relaxed mb-6">
                {property.description}
              </p>

              {/* Specs Pills */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3 bg-[#F8F7F4] border border-stone-200 flex items-center gap-3">
                  <BedDouble className="w-4 h-4 text-stone-700 shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Tipologia</div>
                    <div className="text-xs font-bold text-stone-900">{property.bedrooms}</div>
                  </div>
                </div>

                <div className="p-3 bg-[#F8F7F4] border border-stone-200 flex items-center gap-3">
                  <Maximize2 className="w-4 h-4 text-stone-700 shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Metragens</div>
                    <div className="text-xs font-bold text-stone-900">{property.squareMeters}</div>
                  </div>
                </div>

                <div className="p-3 bg-[#F8F7F4] border border-stone-200 flex items-center gap-3">
                  <Bath className="w-4 h-4 text-stone-700 shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Banheiros</div>
                    <div className="text-xs font-bold text-stone-900">{property.bathrooms}</div>
                  </div>
                </div>

                <div className="p-3 bg-[#F8F7F4] border border-stone-200 flex items-center gap-3">
                  <Car className="w-4 h-4 text-stone-700 shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Garagem</div>
                    <div className="text-xs font-bold text-stone-900">{property.parking}</div>
                  </div>
                </div>
              </div>

              {/* Differential bullets */}
              <div className="space-y-2 mb-6">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                  Diferenciais do Projeto:
                </h4>
                {property.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-stone-600">
                    <span className="w-1.5 h-1.5 bg-stone-900 rotate-45 shrink-0 mt-1.5"></span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Big Action Button to Google Form */}
            <div className="space-y-2 pt-2">
              <a
                href={property.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-800 text-white text-center text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Acessar Formulário Oficial ({property.neighborhood})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <p className="text-center text-[10px] text-stone-400 uppercase tracking-wider">
                Preencha para receber tabela oficial e agendamento de visita VIP
              </p>
            </div>
          </div>
        </div>

        {/* Lower Row: Amenities & Nearby Points & Financing */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-200 bg-white">
          {/* Amenities */}
          <div className="p-6 border-b md:border-b-0 md:border-r border-stone-200">
            <h4 className="font-serif text-base text-stone-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-stone-400" />
              Lazer & Comodidades
            </h4>
            <ul className="space-y-2.5">
              {property.amenities.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs text-stone-600">
                  <span className="w-1 h-1 bg-stone-400 rounded-full"></span>
                  <span className="truncate">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Proximities */}
          <div className="p-6 border-b md:border-b-0 md:border-r border-stone-200">
            <h4 className="font-serif text-base text-stone-900 mb-4 flex items-center gap-2">
              <Train className="w-4 h-4 text-stone-400" />
              Localização & Mobilidade
            </h4>
            <ul className="space-y-2.5">
              {property.nearbyPoints.map((point, idx) => (
                <li key={idx} className="flex items-center justify-between text-xs text-stone-600">
                  <span className="truncate">{point.name}</span>
                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-stone-400 ml-2">
                    {point.distance}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Financing Requirements */}
          <div className="p-6 flex flex-col justify-between bg-[#F8F7F4]">
            <div>
              <h4 className="font-serif text-base text-stone-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-stone-400" />
                Condições & Financiamento
              </h4>
              <div className="space-y-2.5 text-xs text-stone-600">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">Renda Familiar Recomendada:</span>
                  <span className="font-semibold text-stone-900">{property.financingDetails.minIncome}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">Enquadramento:</span>
                  <span className="font-semibold text-stone-900">{property.financingDetails.programType}</span>
                </div>
                {property.financingDetails.subsidioMax && (
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">Subsídio do Governo:</span>
                    <span className="font-semibold text-stone-900">{property.financingDetails.subsidioMax}</span>
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">Entrada Facilitada:</span>
                  <span className="text-stone-600">{property.financingDetails.entryInstallments}</span>
                </div>
              </div>
            </div>

            <a
              href={property.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 px-3 border border-stone-900 bg-white text-stone-900 hover:bg-stone-900 hover:text-white transition-colors text-center text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5"
            >
              <span>Consultar Tabela ({property.neighborhood})</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
