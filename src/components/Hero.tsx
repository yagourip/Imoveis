import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PROPERTY_LOCATIONS } from '../data/properties';

interface HeroProps {
  onSelectProperty: (slug: 'mooca' | 'tatuape' | 'vila-ema') => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectProperty }) => {
  const [activeTab, setActiveTab] = useState<'mooca' | 'tatuape' | 'vila-ema'>('mooca');
  
  // Get highlighted property for the active tab
  const currentProperty =
    PROPERTY_LOCATIONS.find((p) => p.slug === activeTab) || PROPERTY_LOCATIONS[0];

  return (
    <section className="relative overflow-hidden bg-[#F8F7F4] text-[#1A1A1A] pt-12 pb-20 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Editorial Serif Hero Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Campanha Zona Leste 2026 • Preços Justos & Tabela Zero
            </span>
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif italic text-stone-900 leading-[1.12] mb-6">
            Conectando você aos melhores imóveis da Zona Leste
          </h1>

          <p className="text-stone-500 max-w-2xl text-base sm:text-lg leading-relaxed mb-4">
            Novas opções com valores justos, subsídios e condições facilitadas de entrada. Escolha a região ideal entre Mooca, Tatuapé e Vila Ema com isenção total de ITBI e Registro.
          </p>
        </div>

        {/* 3-Column Geometric Balance Cards with Fair Price Ranges */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-200 shadow-sm mb-16 bg-white">
          {/* 1. MOOCA CARD */}
          <div className="border-b md:border-b-0 md:border-r border-stone-200 flex flex-col group transition-all">
            <div className="h-52 relative overflow-hidden bg-[#D4D1CA] flex items-center justify-center">
              <div className="w-24 h-24 border-2 border-white/60 rounded-full flex items-center justify-center text-white text-3xl font-serif group-hover:scale-105 transition-transform">
                M
              </div>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 text-stone-900">
                A partir de R$ 245.000
              </div>
              <div className="absolute bottom-3 right-3 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                3 Empreendimentos
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-serif text-stone-900">Mooca</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Studios, 2 e 3 Dorms
                </span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed mb-6 flex-1">
                Desde studios compactos inteligentes por R$ 245 mil até 2 dormitórios com varanda e vaga. Tradição, polo gastronômico e valorização consistente.
              </p>
              <div className="space-y-2">
                <a
                  href="https://forms.gle/2ztLz9TTB3Kpq7xC9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-stone-900 text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Tenho Interesse na Mooca</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => onSelectProperty('mooca')}
                  className="w-full py-2 text-[11px] font-bold uppercase tracking-wider text-stone-400 hover:text-stone-900 transition-colors cursor-pointer text-center"
                >
                  Ver Opções na Mooca ↓
                </button>
              </div>
            </div>
          </div>

          {/* 2. TATUAPÉ CARD */}
          <div className="border-b md:border-b-0 md:border-r border-stone-200 flex flex-col group transition-all">
            <div className="h-52 relative overflow-hidden bg-[#BCB8AD] flex items-center justify-center">
              <div className="w-24 h-24 border-2 border-white/60 rotate-45 flex items-center justify-center text-white text-3xl font-serif group-hover:scale-105 transition-transform">
                <span className="-rotate-45">T</span>
              </div>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 text-stone-900">
                A partir de R$ 279.000
              </div>
              <div className="absolute bottom-3 right-3 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                3 Empreendimentos
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-serif text-stone-900">Tatuapé</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  1 a 4 Dorms
                </span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed mb-6 flex-1">
                Opções acessíveis ao lado do metrô por R$ 279 mil, apartamentos familiares ao lado do CERET e unidades de alto padrão com rooftop lounge.
              </p>
              <div className="space-y-2">
                <a
                  href="https://forms.gle/389vEVUdHwJVn8WG9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-stone-900 text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Tenho Interesse no Tatuapé</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => onSelectProperty('tatuape')}
                  className="w-full py-2 text-[11px] font-bold uppercase tracking-wider text-stone-400 hover:text-stone-900 transition-colors cursor-pointer text-center"
                >
                  Ver Opções no Tatuapé ↓
                </button>
              </div>
            </div>
          </div>

          {/* 3. VILA EMA CARD */}
          <div className="flex flex-col group transition-all">
            <div className="h-52 relative overflow-hidden bg-[#A6A295] flex items-center justify-center">
              <div className="w-28 h-18 border-2 border-white/60 rounded-lg flex items-center justify-center text-white text-3xl font-serif group-hover:scale-105 transition-transform">
                VE
              </div>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 text-stone-900">
                A partir de R$ 199.000
              </div>
              <div className="absolute bottom-3 right-3 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                3 Empreendimentos
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-serif text-stone-900">Vila Ema</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Studios, 1 e 2 Dorms
                </span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed mb-6 flex-1">
                A maior economia de São Paulo: imóveis a 250m do monotrilho a partir de R$ 199 mil com subsídios Minha Casa Minha Vida de até R$ 55 mil.
              </p>
              <div className="space-y-2">
                <a
                  href="https://forms.gle/2RuE2BFtZuVAxUk26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-stone-900 text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Tenho Interesse na Vila Ema</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => onSelectProperty('vila-ema')}
                  className="w-full py-2 text-[11px] font-bold uppercase tracking-wider text-stone-400 hover:text-stone-900 transition-colors cursor-pointer text-center"
                >
                  Ver Opções na Vila Ema ↓
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Showcase Selector */}
        <div className="bg-white border border-stone-200 p-6 sm:p-10 shadow-xs">
          {/* Tab Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-6 mb-8">
            <div className="flex flex-wrap gap-3">
              {(['mooca', 'tatuape', 'vila-ema'] as const).map((slug) => {
                const isSelected = activeTab === slug;
                const label = slug === 'mooca' ? 'Mooca' : slug === 'tatuape' ? 'Tatuapé' : 'Vila Ema';
                const startingPrice = slug === 'mooca' ? 'R$ 245 mil' : slug === 'tatuape' ? 'R$ 279 mil' : 'R$ 199 mil';
                return (
                  <button
                    key={slug}
                    onClick={() => setActiveTab(slug)}
                    className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border flex items-center gap-2 ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100 hover:text-stone-900'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="text-[10px] font-normal opacity-70">({startingPrice})</span>
                  </button>
                );
              })}
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block">
                Preço Justo Inicial ({currentProperty.neighborhood})
              </span>
              <span className="text-2xl font-serif text-stone-900">
                {currentProperty.priceFrom}
              </span>
            </div>
          </div>

          {/* Tab Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Image */}
            <div className="lg:col-span-7 h-72 sm:h-96 relative border border-stone-200 overflow-hidden bg-stone-100">
              <img
                src={currentProperty.heroImage}
                alt={currentProperty.name}
                className="w-full h-full object-cover grayscale-20 hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs px-4 py-2 border border-stone-200">
                <span className="text-xs font-serif italic text-stone-900">
                  {currentProperty.tagline}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 block mb-1">
                  Destaque da Região
                </span>
                <h3 className="text-2xl font-serif text-stone-900 mb-3">
                  {currentProperty.name}
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed mb-6">
                  {currentProperty.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
                  <div className="p-3 bg-[#F8F7F4] border border-stone-200">
                    <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block">
                      Tipologia
                    </span>
                    <span className="font-semibold text-stone-900">{currentProperty.bedrooms}</span>
                  </div>
                  <div className="p-3 bg-[#F8F7F4] border border-stone-200">
                    <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block">
                      Metragens
                    </span>
                    <span className="font-semibold text-stone-900">{currentProperty.squareMeters}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {currentProperty.highlights.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-600">
                      <span className="w-1.5 h-1.5 bg-stone-900 rotate-45 shrink-0 mt-1.5"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={currentProperty.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-stone-900 text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
              >
                <span>Acessar Formulário Oficial de {currentProperty.neighborhood}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 4 Architectural Guarantees */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 border border-stone-200 bg-white">
          <div className="p-6 border-b md:border-b-0 border-r border-stone-200 text-center">
            <span className="text-2xl font-serif text-stone-900 block mb-1">01</span>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900">Preços Justos</h4>
            <p className="text-[11px] text-stone-400 mt-1">Valores direto na tabela zero</p>
          </div>
          <div className="p-6 border-b md:border-b-0 md:border-r border-stone-200 text-center">
            <span className="text-2xl font-serif text-stone-900 block mb-1">02</span>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900">ITBI & Registro</h4>
            <p className="text-[11px] text-stone-400 mt-1">100% Grátis na Campanha</p>
          </div>
          <div className="p-6 border-r border-stone-200 text-center">
            <span className="text-2xl font-serif text-stone-900 block mb-1">03</span>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900">Saldo FGTS</h4>
            <p className="text-[11px] text-stone-400 mt-1">Entrada em até 60x sem juros</p>
          </div>
          <div className="p-6 text-center">
            <span className="text-2xl font-serif text-stone-900 block mb-1">04</span>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900">Decorado VIP</h4>
            <p className="text-[11px] text-stone-400 mt-1">Visita agendada sem filas</p>
          </div>
        </div>
      </div>
    </section>
  );
};
