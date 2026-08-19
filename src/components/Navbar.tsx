import React, { useState } from 'react';
import { Menu, X, ExternalLink, Sparkles } from 'lucide-react';
import { PROPERTY_LOCATIONS } from '../data/properties';

interface NavbarProps {
  onOpenFormModal: (slug: 'mooca' | 'tatuape' | 'vila-ema') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenFormModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-stone-200 transition-all">
      {/* Top Geometric Announcement Bar */}
      <div className="bg-stone-900 text-stone-300 text-[11px] py-2 px-4 text-center font-medium flex items-center justify-center gap-3 tracking-widest uppercase">
        <span className="inline-block w-1.5 h-1.5 bg-amber-400 rotate-45"></span>
        <span>Campanha Exclusiva 2026</span>
        <span className="text-stone-500">•</span>
        <span className="hidden sm:inline">Condições Especiais: Entrada Facilitada & ITBI Grátis</span>
        <span className="hidden md:inline text-stone-500">•</span>
        <span className="hidden md:inline text-stone-400">Mooca • Tatuapé • Vila Ema</span>
      </div>

      <nav className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand with Geometric Balance Diamond Emblem */}
        <a href="#" className="flex items-center gap-3.5 group">
          <div className="w-7 h-7 bg-stone-900 rotate-45 group-hover:rotate-90 transition-transform duration-300 flex items-center justify-center shrink-0">
            <div className="w-2.5 h-2.5 bg-white -rotate-45 group-hover:-rotate-90 transition-transform duration-300"></div>
          </div>
          <div>
            <span className="block font-bold text-lg text-stone-900 tracking-tighter uppercase font-sans leading-none">
              Legacy <span className="font-light text-stone-600">Imóveis</span>
            </span>
            <span className="text-[10px] text-stone-400 tracking-[0.25em] font-semibold uppercase">
              Zona Leste • SP
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links - Geometric Balance Minimal Uppercase */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-stone-600">
          <button
            onClick={() => scrollToSection('empreendimentos')}
            className="hover:text-stone-900 transition-colors cursor-pointer py-1"
          >
            Lançamentos
          </button>
          <button
            onClick={() => scrollToSection('mooca')}
            className="hover:text-stone-900 transition-colors flex items-center gap-1.5 cursor-pointer py-1"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4D1CA] border border-stone-400"></span> Mooca
          </button>
          <button
            onClick={() => scrollToSection('tatuape')}
            className="hover:text-stone-900 transition-colors flex items-center gap-1.5 cursor-pointer py-1"
          >
            <span className="w-2 h-2 bg-[#BCB8AD] rotate-45 border border-stone-400"></span> Tatuapé
          </button>
          <button
            onClick={() => scrollToSection('vila-ema')}
            className="hover:text-stone-900 transition-colors flex items-center gap-1.5 cursor-pointer py-1"
          >
            <span className="w-2.5 h-1.5 rounded-xs bg-[#A6A295] border border-stone-400"></span> Vila Ema
          </button>
          <button
            onClick={() => scrollToSection('simulador')}
            className="hover:text-stone-900 transition-colors cursor-pointer py-1"
          >
            Simulador
          </button>
          <button
            onClick={() => scrollToSection('quiz')}
            className="hover:text-stone-900 transition-colors cursor-pointer py-1"
          >
            Quiz de Perfil
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="hover:text-stone-900 transition-colors cursor-pointer py-1"
          >
            Dúvidas
          </button>
        </div>

        {/* CTA Button with Direct Dropdown */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setActiveDropdown(!activeDropdown)}
              onBlur={() => setTimeout(() => setActiveDropdown(false), 250)}
              className="bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 border border-stone-900 hover:border-stone-800 transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Tenho Interesse</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            {/* Quick Dropdown to Google Forms */}
            {activeDropdown && (
              <div className="absolute right-0 mt-2 w-72 bg-white shadow-2xl border border-stone-200 py-2 z-50 animate-in fade-in duration-150">
                <div className="px-5 py-2.5 border-b border-stone-100 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                  Formulários Oficiais por Região
                </div>
                {PROPERTY_LOCATIONS.map((prop) => (
                  <a
                    key={prop.slug}
                    href={prop.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-5 py-3 hover:bg-[#F8F7F4] transition-colors text-xs text-stone-900 font-semibold group"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2.5 h-2.5 ${
                          prop.slug === 'mooca'
                            ? 'rounded-full bg-[#D4D1CA] border border-stone-500'
                            : prop.slug === 'tatuape'
                            ? 'rotate-45 bg-[#BCB8AD] border border-stone-500'
                            : 'rounded-xs bg-[#A6A295] border border-stone-500'
                        }`}
                      ></span>
                      <span className="tracking-wide">{prop.name}</span>
                    </div>
                    <span className="text-[10px] text-stone-400 group-hover:text-stone-900 flex items-center gap-1 font-bold uppercase tracking-wider">
                      Form <ExternalLink className="w-3 h-3" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile hamburger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-700 hover:text-stone-900"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-6 pt-4 pb-8 space-y-3">
          <div className="grid grid-cols-1 gap-2 text-xs font-bold uppercase tracking-widest text-stone-700">
            <button
              onClick={() => scrollToSection('empreendimentos')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4] border-b border-stone-100"
            >
              Todos os Lançamentos
            </button>
            <button
              onClick={() => scrollToSection('mooca')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4] border-b border-stone-100 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4D1CA] border border-stone-400"></span>
              Mooca (A partir de R$ 349 mil)
            </button>
            <button
              onClick={() => scrollToSection('tatuape')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4] border-b border-stone-100 flex items-center gap-2"
            >
              <span className="w-2 h-2 bg-[#BCB8AD] rotate-45 border border-stone-400"></span>
              Tatuapé (A partir de R$ 489 mil)
            </button>
            <button
              onClick={() => scrollToSection('vila-ema')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4] border-b border-stone-100 flex items-center gap-2"
            >
              <span className="w-2 h-1.5 rounded-xs bg-[#A6A295] border border-stone-400"></span>
              Vila Ema (A partir de R$ 229 mil)
            </button>
            <button
              onClick={() => scrollToSection('simulador')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4] border-b border-stone-100"
            >
              Simulador de Financiamento
            </button>
            <button
              onClick={() => scrollToSection('quiz')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4] border-b border-stone-100"
            >
              Quiz de Perfil
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-left px-3 py-2.5 hover:bg-[#F8F7F4]"
            >
              Perguntas Frequentes
            </button>
          </div>

          <div className="pt-4 border-t border-stone-200 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 block">
              Acessar Formulário Oficial:
            </span>
            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold uppercase tracking-wider">
              <a
                href="https://forms.gle/2ztLz9TTB3Kpq7xC9"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-stone-900 text-white"
              >
                Mooca
              </a>
              <a
                href="https://forms.gle/389vEVUdHwJVn8WG9"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-stone-900 text-white"
              >
                Tatuapé
              </a>
              <a
                href="https://forms.gle/2RuE2BFtZuVAxUk26"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-stone-900 text-white"
              >
                Vila Ema
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
