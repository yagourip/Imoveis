import React, { useState, useMemo } from 'react';
import { ExternalLink, PiggyBank } from 'lucide-react';
import { PROPERTY_LOCATIONS } from '../data/properties';

export const FinancingSimulator: React.FC = () => {
  const [propertyPrice, setPropertyPrice] = useState<number>(350000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [termYears, setTermYears] = useState<number>(30);
  const [useFgts, setUseFgts] = useState<boolean>(true);
  const [fgtsValue, setFgtsValue] = useState<number>(25000);

  const simulationResult = useMemo(() => {
    const rawDownPayment = (propertyPrice * downPaymentPercent) / 100;
    const effectiveDownPayment = useFgts ? rawDownPayment + fgtsValue : rawDownPayment;
    const loanAmount = Math.max(0, propertyPrice - effectiveDownPayment);

    const annualRate = propertyPrice < 350000 ? 0.082 : 0.102;
    const monthlyRate = annualRate / 12;
    const totalMonths = termYears * 12;

    let estimatedMonthly = 0;
    if (loanAmount > 0) {
      estimatedMonthly =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    let recommendedSlug: 'mooca' | 'tatuape' | 'vila-ema' = 'mooca';
    if (propertyPrice <= 300000) {
      recommendedSlug = 'vila-ema';
    } else if (propertyPrice >= 480000) {
      recommendedSlug = 'tatuape';
    }

    const recommendedProperty =
      PROPERTY_LOCATIONS.find((p) => p.slug === recommendedSlug) || PROPERTY_LOCATIONS[0];

    return {
      loanAmount,
      rawDownPayment,
      effectiveDownPayment,
      estimatedMonthly: Math.round(estimatedMonthly),
      recommendedProperty
    };
  }, [propertyPrice, downPaymentPercent, termYears, useFgts, fgtsValue]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <section id="simulador" className="scroll-mt-20 py-20 bg-[#F8F7F4] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Planejamento Financeiro
            </span>
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-stone-900 leading-tight">
            Simulador de Entrada e Parcelas
          </h2>
          <p className="text-stone-500 text-sm sm:text-base mt-4 max-w-xl">
            Simule os valores de investimento para encontrar a melhor composição de crédito bancário e uso de FGTS.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 border border-stone-200 shadow-xs space-y-8">
            {/* Property Price Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-900">
                  Valor Estimado do Imóvel:
                </label>
                <span className="text-2xl font-serif text-stone-900">
                  {formatCurrency(propertyPrice)}
                </span>
              </div>
              <input
                type="range"
                min={220000}
                max={900000}
                step={10000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-stone-200 appearance-none cursor-pointer accent-stone-900"
              />
              <div className="flex justify-between text-[10px] uppercase tracking-wider text-stone-400 mt-2 font-semibold">
                <span>R$ 220k (Vila Ema)</span>
                <span>R$ 350k (Mooca)</span>
                <span>R$ 900k (Tatuapé)</span>
              </div>
            </div>

            {/* Down payment % */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-900">
                  Entrada Proposta ({downPaymentPercent}%):
                </label>
                <span className="text-base font-serif text-stone-900">
                  {formatCurrency(simulationResult.rawDownPayment)}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full h-1.5 bg-stone-200 appearance-none cursor-pointer accent-stone-900"
              />
              <p className="text-xs text-stone-400 mt-2">
                A construtora permite parcelamento da entrada em até 60x durante a obra.
              </p>
            </div>

            {/* FGTS Integration Toggle */}
            <div className="p-6 bg-[#F8F7F4] border border-stone-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <PiggyBank className="w-5 h-5 text-stone-700" />
                  <span className="text-xs font-bold uppercase tracking-widest text-stone-900">
                    Utilizar Saldo de FGTS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setUseFgts(!useFgts)}
                  className={`w-12 h-6 flex items-center p-1 transition-colors cursor-pointer ${
                    useFgts ? 'bg-stone-900' : 'bg-stone-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 shadow-md transform transition-transform ${
                      useFgts ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

              {useFgts && (
                <div>
                  <div className="flex justify-between items-center text-xs text-stone-600 mb-2 font-medium">
                    <span>Saldo estimado de FGTS:</span>
                    <span className="font-bold text-stone-900">{formatCurrency(fgtsValue)}</span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={120000}
                    step={5000}
                    value={fgtsValue}
                    onChange={(e) => setFgtsValue(Number(e.target.value))}
                    className="w-full h-1.5 bg-stone-300 appearance-none cursor-pointer accent-stone-900"
                  />
                </div>
              )}
            </div>

            {/* Term in Years */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold uppercase tracking-widest text-stone-900">
                  Prazo de Financiamento:
                </label>
                <span className="text-xs font-bold uppercase tracking-widest text-stone-900">
                  {termYears} anos ({termYears * 12} meses)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[15, 20, 25, 30, 35].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setTermYears(yr)}
                    className={`py-3 text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                      termYears === yr
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                    }`}
                  >
                    {yr} anos
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Simulation Output Card */}
          <div className="lg:col-span-5 bg-white p-8 sm:p-12 border border-stone-200 shadow-xs flex flex-col justify-between space-y-8">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400 block mb-1">
                Estimativa Comercial
              </span>
              <h3 className="text-2xl font-serif text-stone-900">
                Parcela Mensal Estimada
              </h3>

              {/* Big Monthly Number */}
              <div className="my-6 p-6 bg-[#F8F7F4] border border-stone-200 text-center">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">
                  Valor Aproximado por Mês
                </span>
                <div className="text-3xl sm:text-4xl font-serif text-stone-900 mt-2">
                  {formatCurrency(simulationResult.estimatedMonthly)}
                  <span className="text-xs font-sans text-stone-500 font-normal"> /mês</span>
                </div>
              </div>

              {/* Financial Breakdown Items */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-stone-100 text-stone-500">
                  <span>Valor do Imóvel:</span>
                  <span className="font-semibold text-stone-900">{formatCurrency(propertyPrice)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-stone-100 text-stone-500">
                  <span>Entrada Total c/ FGTS:</span>
                  <span className="font-semibold text-stone-900">
                    {formatCurrency(simulationResult.effectiveDownPayment)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-stone-100 text-stone-500">
                  <span>Financiamento Bancário:</span>
                  <span className="font-semibold text-stone-900">
                    {formatCurrency(simulationResult.loanAmount)}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-stone-100 text-stone-500">
                  <span>ITBI e Registro:</span>
                  <span className="font-bold text-stone-900">100% Isento (Campanha)</span>
                </div>
              </div>

              {/* Recommendation */}
              <div className="mt-6 p-4 border border-stone-200 bg-white">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                  Projeto Recomendado:
                </span>
                <div className="flex items-center justify-between mt-2">
                  <div>
                    <span className="font-serif text-lg text-stone-900 font-bold block">
                      {simulationResult.recommendedProperty.name}
                    </span>
                    <span className="text-xs text-stone-500">
                      A partir de {simulationResult.recommendedProperty.priceFrom}
                    </span>
                  </div>
                  <span className="text-[10px] px-3 py-1 bg-stone-900 text-white font-bold uppercase tracking-widest">
                    {simulationResult.recommendedProperty.slug}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Form CTA Button */}
            <div className="space-y-2 pt-2">
              <a
                href={simulationResult.recommendedProperty.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-800 text-white text-center text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <span>Enviar Simulação ({simulationResult.recommendedProperty.name})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
