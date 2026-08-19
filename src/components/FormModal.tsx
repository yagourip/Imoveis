import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { PROPERTY_LOCATIONS } from '../data/properties';

interface FormModalProps {
  selectedSlug: 'mooca' | 'tatuape' | 'vila-ema' | null;
  onClose: () => void;
}

export const FormModal: React.FC<FormModalProps> = ({ selectedSlug, onClose }) => {
  if (!selectedSlug) return null;

  const property = PROPERTY_LOCATIONS.find((p) => p.slug === selectedSlug);
  if (!property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-white w-full max-w-lg p-8 sm:p-10 border border-stone-200 relative shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-stone-400 hover:text-stone-900 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 bg-stone-900 rotate-45"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400">
              Formulário Oficial
            </span>
          </div>
          <h3 className="text-3xl font-serif text-stone-900">
            Residencial {property.name}
          </h3>
          <p className="text-xs text-stone-500 mt-2">
            Preencha seus dados no formulário para receber a tabela oficial de lançamento e agendar sua visita ao decorado.
          </p>
        </div>

        <div className="bg-[#F8F7F4] p-5 border border-stone-200 mb-6 space-y-2 text-xs text-stone-700">
          <div className="flex justify-between border-b border-stone-200 pb-1.5">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Tipologias:</span>
            <span className="font-semibold text-stone-900">{property.squareMeters} ({property.bedrooms})</span>
          </div>
          <div className="flex justify-between border-b border-stone-200 pb-1.5">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Valor Inicial:</span>
            <span className="font-semibold text-stone-900">{property.priceFrom}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-400 uppercase font-bold text-[10px]">Benefício:</span>
            <span className="font-semibold text-stone-900">ITBI e Registro Grátis</span>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href={property.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-800 text-white text-center text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <span>Abrir Formulário do Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="w-full py-2.5 text-[11px] font-bold uppercase tracking-wider text-stone-400 hover:text-stone-900 transition-colors"
          >
            Voltar para a página
          </button>
        </div>
      </div>
    </div>
  );
};
