import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PROPERTY_LOCATIONS } from '../data/properties';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-stone-900 pt-16 pb-12 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-200">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-stone-900 rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-white -rotate-45"></div>
              </div>
              <span className="font-bold text-lg text-stone-900 tracking-tighter uppercase">
                Legacy <span className="font-light text-stone-600">Imóveis</span>
              </span>
            </div>
            <p className="text-stone-500 text-xs leading-relaxed">
              Campanha oficial de oportunidades imobiliárias em localizações nobres da Zona Leste de São Paulo.
            </p>
            <div className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
              CRECI Jurídico Credenciado • SP
            </div>
          </div>

          {/* Form Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-4">
              Formulários Oficiais
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="https://forms.gle/2ztLz9TTB3Kpq7xC9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-500 hover:text-stone-900 transition-colors flex items-center justify-between group"
                >
                  <span>Formulário Mooca</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="https://forms.gle/389vEVUdHwJVn8WG9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-500 hover:text-stone-900 transition-colors flex items-center justify-between group"
                >
                  <span>Formulário Tatuapé</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href="https://forms.gle/2RuE2BFtZuVAxUk26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-500 hover:text-stone-900 transition-colors flex items-center justify-between group"
                >
                  <span>Formulário Vila Ema</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-4">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-stone-500">
              <li>
                <a href="#mooca" className="hover:text-stone-900 transition-colors">
                  Mooca (A partir de R$ 349 mil)
                </a>
              </li>
              <li>
                <a href="#tatuape" className="hover:text-stone-900 transition-colors">
                  Tatuapé (A partir de R$ 489 mil)
                </a>
              </li>
              <li>
                <a href="#vila-ema" className="hover:text-stone-900 transition-colors">
                  Vila Ema (A partir de R$ 229 mil)
                </a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-stone-900 transition-colors">
                  Simulador de Financiamento
                </a>
              </li>
              <li>
                <a href="#quiz" className="hover:text-stone-900 transition-colors">
                  Diagnóstico de Perfil
                </a>
              </li>
            </ul>
          </div>

          {/* Plantão */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-4">
              Atendimento VIP
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed mb-3">
              Visitas com hora marcada e consultoria especializada de crédito Caixa.
            </p>
            <div className="p-4 bg-[#F8F7F4] border border-stone-200 text-xs text-stone-600">
              <span className="font-bold text-stone-900 block mb-0.5">Plantão de Atendimento:</span>
              <span>Segunda a Domingo, das 08h às 20h</span>
            </div>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-stone-400 font-bold uppercase tracking-widest gap-4">
          <span>&copy; {new Date().getFullYear()} Legacy Imóveis Brasil • Campanha Zona Leste</span>
          <div className="flex gap-6">
            <span>Privacidade</span>
            <span>Termos</span>
            <span>CRECI SP</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
