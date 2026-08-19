import React from 'react';
import { CAMPAIGN_ADVANTAGES } from '../data/properties';

export const CampaignPerks: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Diferenciais de Campanha
            </span>
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-stone-900 leading-tight">
            Vantagens Comerciais Exclusivas
          </h2>
          <p className="text-stone-500 text-sm sm:text-base mt-4 max-w-xl">
            Estruturadas para garantir a melhor condição de entrada, financiamento bancário seguro e isenção total de custos cartorários.
          </p>
        </div>

        {/* 4-Grid with Crisp Geometric Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-stone-200 bg-white">
          {CAMPAIGN_ADVANTAGES.map((adv, idx) => (
            <div
              key={idx}
              className={`p-8 flex flex-col justify-between ${
                idx !== CAMPAIGN_ADVANTAGES.length - 1 ? 'border-b lg:border-b-0 lg:border-r border-stone-200' : ''
              } hover:bg-[#F8F7F4] transition-colors`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-serif text-stone-400">
                    0{idx + 1}
                  </span>
                  <div className="w-6 h-6 border border-stone-300 rotate-45 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-stone-900"></div>
                  </div>
                </div>
                <h3 className="font-serif text-xl text-stone-900 mb-3">
                  {adv.title}
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {adv.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
