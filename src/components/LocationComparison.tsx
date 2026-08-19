import React from 'react';
import { ExternalLink } from 'lucide-react';

export const LocationComparison: React.FC = () => {
  const regions = [
    {
      name: 'Mooca',
      slug: 'mooca',
      bgClass: 'bg-[#D4D1CA]',
      formUrl: 'https://forms.gle/2ztLz9TTB3Kpq7xC9',
      priceRange: 'De R$ 245.000 a R$ 349.000',
      installment: 'Parcelas a partir de R$ 890/mês',
      optionsCount: '3 Empreendimentos',
      typology: 'Studios, 1, 2 e 3 Dormitórios (26 a 84 m²)',
      access: 'CPTM Juventus-Mooca, Linha 2-Verde & Av. Paes de Barros',
      lifestyle: 'Tradição italiana, ruas arborizadas e alta gastronomia',
      bestFor: 'Quem busca viver em bairro tradicional com preço justo',
      financing: 'SBPE e Crédito Caixa com Taxas Reduzidas'
    },
    {
      name: 'Tatuapé',
      slug: 'tatuape',
      bgClass: 'bg-[#BCB8AD]',
      formUrl: 'https://forms.gle/389vEVUdHwJVn8WG9',
      priceRange: 'De R$ 279.000 a R$ 489.000',
      installment: 'Parcelas a partir de R$ 980/mês',
      optionsCount: '3 Empreendimentos',
      typology: '1, 2, 3 e 4 Dorms / Suítes (32 a 128 m²)',
      access: 'Metrô Carrão e Tatuapé (Linha 3-Vermelha) & Radial Leste',
      lifestyle: 'Vida noturna, Shopping Anália Franco, CERET e alta valorização',
      bestFor: 'Quem busca infraestrutura cosmopolita, shoppings e metrô',
      financing: 'SBPE, SFH e Financiamentos Flexíveis'
    },
    {
      name: 'Vila Ema',
      slug: 'vila-ema',
      bgClass: 'bg-[#A6A295]',
      formUrl: 'https://forms.gle/2RuE2BFtZuVAxUk26',
      priceRange: 'De R$ 199.000 a R$ 259.000',
      installment: 'Parcelas a partir de R$ 680/mês',
      optionsCount: '3 Empreendimentos',
      typology: 'Studios, 1 e 2 Dormitórios (28 a 56 m²)',
      access: 'A 250m a 350m do Monotrilho Linha 15-Prata / Linha 2-Verde',
      lifestyle: 'Praticidade, áreas verdes, comércio local e condomínio barato',
      bestFor: 'Quem quer o menor preço de SP, subsídio MCMV e entrada zero',
      financing: 'Minha Casa Minha Vida (Subsídio até R$ 55k) e FGTS'
    }
  ];

  return (
    <section className="py-20 bg-[#F8F7F4] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Análise Comparativa de Preços e Regiões
            </span>
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-stone-900 leading-tight">
            Mooca vs Tatuapé vs Vila Ema
          </h2>
          <p className="text-stone-500 text-sm sm:text-base mt-4 max-w-xl">
            Compare lado a lado as características, perfil construtivo e faixa de preços justos para fazer a melhor escolha.
          </p>
        </div>

        {/* Comparison Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-stone-200 bg-white shadow-xs">
          {regions.map((reg, idx) => (
            <div
              key={reg.slug}
              className={`p-8 flex flex-col justify-between ${
                idx !== regions.length - 1 ? 'border-b md:border-b-0 md:border-r border-stone-200' : ''
              }`}
            >
              <div>
                {/* Geometric Header Block */}
                <div
                  className={`h-24 ${reg.bgClass} flex flex-col items-center justify-center mb-6 border border-stone-200`}
                >
                  <div className="text-stone-900 text-2xl font-serif font-bold">
                    {reg.name}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-stone-700">
                    {reg.optionsCount}
                  </span>
                </div>

                <div className="text-xl font-serif text-stone-900 mb-1">
                  {reg.priceRange}
                </div>
                <span className="text-xs text-stone-500 block mb-6 font-medium">
                  {reg.installment}
                </span>

                {/* Matrix Features */}
                <div className="space-y-4 pt-4 border-t border-stone-200 text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5">
                      Tipologias Disponíveis:
                    </span>
                    <span className="font-semibold text-stone-900">
                      {reg.typology}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5">
                      Mobilidade e Acesso:
                    </span>
                    <span className="text-stone-600">
                      {reg.access}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5">
                      Perfil & Estilo de Vida:
                    </span>
                    <span className="text-stone-600">
                      {reg.lifestyle}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5">
                      Para quem é indicado:
                    </span>
                    <span className="text-stone-800 font-medium">
                      {reg.bestFor}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-0.5">
                      Enquadramento Financeiro:
                    </span>
                    <span className="font-semibold text-stone-900">
                      {reg.financing}
                    </span>
                  </div>
                </div>
              </div>

              {/* Form Button */}
              <div className="pt-8 mt-6 border-t border-stone-200">
                <a
                  href={reg.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white text-center text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <span>Formulário {reg.name}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
