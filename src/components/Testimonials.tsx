import React from 'react';
import { TESTIMONIALS } from '../data/properties';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Experiências Reais
            </span>
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-stone-900 leading-tight">
            Depoimentos de Compradores
          </h2>
          <p className="text-stone-500 text-sm sm:text-base mt-4 max-w-xl">
            Histórias de quem já garantiu a sua unidade através dos formulários da campanha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-200 bg-white shadow-xs">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className={`p-8 sm:p-10 flex flex-col justify-between ${
                idx !== TESTIMONIALS.length - 1 ? 'border-b md:border-b-0 md:border-r border-stone-200' : ''
              } hover:bg-[#F8F7F4] transition-colors`}
            >
              <div>
                <span className="text-4xl font-serif text-stone-300 block mb-4">“</span>
                <p className="text-stone-700 text-sm font-serif italic leading-relaxed mb-8">
                  {item.comment}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-stone-200">
                <img
                  src={item.photo}
                  alt={item.name}
                  className="w-12 h-12 grayscale object-cover border border-stone-300"
                />
                <div>
                  <div className="font-serif text-sm font-bold text-stone-900">{item.name}</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-stone-400">{item.location}</div>
                  <div className="text-[11px] text-stone-500">{item.unit}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
