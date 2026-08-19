import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CampaignPerks } from './components/CampaignPerks';
import { NeighborhoodCard } from './components/NeighborhoodCard';
import { LocationComparison } from './components/LocationComparison';
import { QuizProfile } from './components/QuizProfile';
import { FinancingSimulator } from './components/FinancingSimulator';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { StickyBottomCTA } from './components/StickyBottomCTA';
import { FormModal } from './components/FormModal';
import { PROPERTY_LOCATIONS } from './data/properties';
import { ExternalLink, Filter, SlidersHorizontal, ArrowUpDown, Check, Sparkles } from 'lucide-react';

export default function App() {
  const [modalSlug, setModalSlug] = useState<'mooca' | 'tatuape' | 'vila-ema' | null>(null);
  
  // Interactive Filter States
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [selectedBedrooms, setSelectedBedrooms] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'featured'>('price-asc');

  const filteredProperties = useMemo(() => {
    return PROPERTY_LOCATIONS.filter((prop) => {
      // Filter by Neighborhood
      if (selectedNeighborhood !== 'all' && prop.slug !== selectedNeighborhood) {
        return false;
      }
      // Filter by Bedrooms
      if (selectedBedrooms === '1' && prop.bedroomCount !== 1) {
        return false;
      }
      if (selectedBedrooms === '2' && prop.bedroomCount !== 2) {
        return false;
      }
      if (selectedBedrooms === '3' && prop.bedroomCount < 3) {
        return false;
      }
      // Filter by Price
      if (selectedPriceRange === 'under-250k' && prop.priceNumeric > 250000) {
        return false;
      }
      if (selectedPriceRange === '250k-350k' && (prop.priceNumeric < 250000 || prop.priceNumeric > 350000)) {
        return false;
      }
      if (selectedPriceRange === 'over-350k' && prop.priceNumeric <= 350000) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceNumeric - b.priceNumeric;
      if (sortBy === 'price-desc') return b.priceNumeric - a.priceNumeric;
      return 0;
    });
  }, [selectedNeighborhood, selectedBedrooms, selectedPriceRange, sortBy]);

  const handleSelectProperty = (slug: 'mooca' | 'tatuape' | 'vila-ema') => {
    setSelectedNeighborhood(slug);
    const el = document.getElementById('empreendimentos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resetFilters = () => {
    setSelectedNeighborhood('all');
    setSelectedBedrooms('all');
    setSelectedPriceRange('all');
    setSortBy('price-asc');
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1A1A1A] flex flex-col font-sans selection:bg-stone-900 selection:text-white">
      {/* Header Navigation */}
      <Navbar onOpenFormModal={(slug) => setModalSlug(slug)} />

      <main className="flex-1">
        {/* Hero Section with Geometric Balance Layout */}
        <Hero onSelectProperty={handleSelectProperty} />

        {/* Campaign Advantages / Perks */}
        <CampaignPerks />

        {/* Main Developments Showcase with Advanced Portfolio Filtering */}
        <section id="empreendimentos" className="scroll-mt-20 py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
                Portfólio Completo • 9 Opções de Preço Justo
              </span>
              <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-stone-900 leading-tight">
              Imóveis Selecionados na Zona Leste
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-4 max-w-2xl">
              Confira as opções com preços justos, entrada facilitada e localização estratégica em Mooca, Tatuapé e Vila Ema. Utilize os filtros abaixo para encontrar o seu imóvel ideal.
            </p>
          </div>

          {/* Interactive Filter Control Bar */}
          <div className="bg-white border border-stone-200 p-6 shadow-xs mb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-stone-200">
              {/* Neighborhood Tabs */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-2">
                  Filtrar por Bairro:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Todos os Bairros (9)' },
                    { id: 'mooca', label: 'Mooca (3)' },
                    { id: 'tatuape', label: 'Tatuapé (3)' },
                    { id: 'vila-ema', label: 'Vila Ema (3)' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedNeighborhood(tab.id)}
                      className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                        selectedNeighborhood === tab.id
                          ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                          : 'bg-[#F8F7F4] text-stone-600 border-stone-200 hover:bg-stone-100 hover:text-stone-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Order Selector */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 whitespace-nowrap">
                  Ordenar:
                </span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    aria-label="Ordenar por"
                    className="bg-[#F8F7F4] border border-stone-200 text-stone-900 text-xs py-2 px-3 pr-8 font-semibold uppercase tracking-wider appearance-none cursor-pointer focus:outline-none focus:border-stone-900"
                  >
                    <option value="price-asc">Menor Preço Primeiro</option>
                    <option value="price-desc">Maior Preço Primeiro</option>
                    <option value="featured">Destaques da Campanha</option>
                  </select>
                  <ArrowUpDown className="w-3.5 h-3.5 text-stone-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Sub-Filters: Typology & Price Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 items-center">
              {/* Bedrooms Filter */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-2">
                  Dormitórios:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Todos' },
                    { id: '1', label: 'Studio / 1 Dorm' },
                    { id: '2', label: '2 Dorms' },
                    { id: '3', label: '3+ Dorms' }
                  ].map((dorm) => (
                    <button
                      key={dorm.id}
                      onClick={() => setSelectedBedrooms(dorm.id)}
                      className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                        selectedBedrooms === dorm.id
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      {dorm.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 block mb-2">
                  Faixa de Preço Justo:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Todos' },
                    { id: 'under-250k', label: 'Até R$ 250 mil' },
                    { id: '250k-350k', label: 'R$ 250k - 350k' },
                    { id: 'over-350k', label: 'R$ 350k+' }
                  ].map((price) => (
                    <button
                      key={price.id}
                      onClick={() => setSelectedPriceRange(price.id)}
                      className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                        selectedPriceRange === price.id
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      {price.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Results & Clear */}
              <div className="flex items-center justify-between sm:justify-end gap-4 lg:pt-4">
                <span className="text-xs text-stone-500 font-medium">
                  Exibindo <strong className="text-stone-900">{filteredProperties.length}</strong> de {PROPERTY_LOCATIONS.length} opções
                </span>
                {(selectedNeighborhood !== 'all' || selectedBedrooms !== 'all' || selectedPriceRange !== 'all') && (
                  <button
                    onClick={resetFilters}
                    className="text-[11px] font-bold uppercase tracking-wider text-stone-400 hover:text-stone-900 underline cursor-pointer"
                  >
                    Limpar Filtros
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Cards for Matching Developments */}
          {filteredProperties.length > 0 ? (
            <div className="space-y-12">
              {filteredProperties.map((property, idx) => (
                <NeighborhoodCard
                  key={property.id}
                  property={property}
                  index={idx}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-stone-200 p-12 text-center my-12">
              <h3 className="text-2xl font-serif text-stone-900 mb-2">Nenhum imóvel encontrado com esses filtros</h3>
              <p className="text-stone-500 text-xs sm:text-sm mb-6">Tente selecionar outro bairro ou ampliar a faixa de preço.</p>
              <button
                onClick={resetFilters}
                className="px-6 py-3 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-colors"
              >
                Ver Todas as 9 Opções
              </button>
            </div>
          )}
        </section>

        {/* Comparative Guide */}
        <LocationComparison />

        {/* Interactive Lifestyle & Budget Quiz */}
        <QuizProfile />

        {/* Mortgage & Installment Simulator */}
        <FinancingSimulator />

        {/* Real Testimonials */}
        <Testimonials />

        {/* FAQ Accordion */}
        <FAQSection />

        {/* Final CTA Banner with Links to Official Google Forms */}
        <section className="py-20 bg-stone-950 text-white relative overflow-hidden border-t border-stone-800">
          <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 bg-amber-400 rotate-45"></span>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
                Atendimento Oficial & Tabela Zero
              </span>
              <span className="w-1.5 h-1.5 bg-amber-400 rotate-45"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-white leading-tight mb-6">
              Garanta sua Unidade na Campanha 2026
            </h2>

            <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Preencha o formulário oficial da sua região preferida para receber a tabela de preços justa, simulação de parcelas e agendamento de visita VIP ao decorado.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 border border-stone-800 bg-stone-900 shadow-2xl max-w-3xl mx-auto">
              <a
                href="https://forms.gle/2ztLz9TTB3Kpq7xC9"
                target="_blank"
                rel="noopener noreferrer"
                className="p-8 border-b sm:border-b-0 sm:border-r border-stone-800 hover:bg-stone-800 transition-colors flex flex-col items-center justify-center text-center group"
              >
                <div className="w-10 h-10 bg-[#D4D1CA] rounded-full flex items-center justify-center text-stone-900 text-sm font-serif font-bold mb-3">
                  M
                </div>
                <div className="font-serif text-lg text-white mb-1 group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>Mooca</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] text-stone-400">3 Opções • A partir de R$ 245 mil</span>
              </a>

              <a
                href="https://forms.gle/389vEVUdHwJVn8WG9"
                target="_blank"
                rel="noopener noreferrer"
                className="p-8 border-b sm:border-b-0 sm:border-r border-stone-800 hover:bg-stone-800 transition-colors flex flex-col items-center justify-center text-center group"
              >
                <div className="w-10 h-10 bg-[#BCB8AD] rotate-45 flex items-center justify-center text-stone-900 text-sm font-serif font-bold mb-3">
                  <span className="-rotate-45">T</span>
                </div>
                <div className="font-serif text-lg text-white mb-1 group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>Tatuapé</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] text-stone-400">3 Opções • A partir de R$ 279 mil</span>
              </a>

              <a
                href="https://forms.gle/2RuE2BFtZuVAxUk26"
                target="_blank"
                rel="noopener noreferrer"
                className="p-8 hover:bg-stone-800 transition-colors flex flex-col items-center justify-center text-center group"
              >
                <div className="w-12 h-10 bg-[#A6A295] rounded-md flex items-center justify-center text-white text-xs font-serif font-bold mb-3">
                  VE
                </div>
                <div className="font-serif text-lg text-white mb-1 group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>Vila Ema</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
                <span className="text-[11px] text-stone-400">3 Opções • A partir de R$ 199 mil</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Floating Bottom CTA Bar */}
      <StickyBottomCTA />

      {/* Form Confirmation Modal */}
      <FormModal selectedSlug={modalSlug} onClose={() => setModalSlug(null)} />
    </div>
  );
}
