import React, { useState, useEffect } from 'react';
import { ExternalLink, X, ChevronUp } from 'lucide-react';

export const StickyBottomCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 right-4 z-40 bg-stone-900 text-white p-3 shadow-2xl border border-stone-800 flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-all cursor-pointer"
        aria-label="Abrir formulários rápidos"
      >
        <span className="w-1.5 h-1.5 bg-amber-400 rotate-45"></span>
        <span>Formulários</span>
        <ChevronUp className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 py-3 px-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="hidden lg:flex items-center gap-3 text-stone-900">
          <div className="w-2 h-2 bg-stone-900 rotate-45"></div>
          <span className="text-xs font-bold uppercase tracking-widest">
            Plantão Ativo: Cadastre-se nos formulários oficiais da campanha
          </span>
        </div>

        <div className="w-full sm:w-auto flex items-center gap-2 justify-center">
          <a
            href="https://forms.gle/2ztLz9TTB3Kpq7xC9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>Mooca</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href="https://forms.gle/389vEVUdHwJVn8WG9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>Tatuapé</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <a
            href="https://forms.gle/2RuE2BFtZuVAxUk26"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>Vila Ema</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            onClick={() => setMinimized(true)}
            className="p-2 text-stone-400 hover:text-stone-900 transition-colors cursor-pointer"
            aria-label="Minimizar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
