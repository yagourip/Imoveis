import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/properties';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="scroll-mt-20 py-20 bg-[#F8F7F4] border-b border-stone-200">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Esclarecimentos
            </span>
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-stone-900 leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-stone-500 text-sm sm:text-base mt-4 max-w-lg">
            Tire suas dúvidas sobre o processo de cadastro, documentação, uso de FGTS e visita aos decorados.
          </p>
        </div>

        <div className="border border-stone-200 bg-white shadow-xs divide-y divide-stone-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="transition-all">
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-6 sm:p-8 flex items-center justify-between gap-4 font-serif text-lg text-stone-900 hover:text-stone-600 transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <div className="shrink-0 p-1 border border-stone-200">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-stone-600" /> : <ChevronDown className="w-4 h-4 text-stone-600" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-8 text-xs sm:text-sm text-stone-500 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
