import React, { useState } from 'react';
import { ExternalLink, RefreshCw, ArrowRight, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS, PROPERTY_LOCATIONS } from '../data/properties';
import { PropertyLocation } from '../types';

export const QuizProfile: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<('mooca' | 'tatuape' | 'vila-ema')[]>([]);
  const [matchedProperty, setMatchedProperty] = useState<PropertyLocation | null>(null);

  const handleSelectOption = (match: 'mooca' | 'tatuape' | 'vila-ema') => {
    const updatedAnswers = [...answers, match];
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const counts: Record<'mooca' | 'tatuape' | 'vila-ema', number> = {
        mooca: 0,
        tatuape: 0,
        'vila-ema': 0
      };

      updatedAnswers.forEach((ans) => {
        counts[ans] = (counts[ans] || 0) + 1;
      });

      let winner: 'mooca' | 'tatuape' | 'vila-ema' = 'tatuape';
      let maxScore = -1;

      (Object.keys(counts) as ('mooca' | 'tatuape' | 'vila-ema')[]).forEach((key) => {
        if (counts[key] > maxScore) {
          maxScore = counts[key];
          winner = key;
        }
      });

      const found = PROPERTY_LOCATIONS.find((p) => p.slug === winner) || PROPERTY_LOCATIONS[0];
      setMatchedProperty(found);

      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setMatchedProperty(null);
  };

  const currentQ = QUIZ_QUESTIONS[currentStep];

  return (
    <section id="quiz" className="scroll-mt-20 py-20 bg-stone-900 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 bg-amber-400 rotate-45"></span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">
              Diagnóstico de Perfil
            </span>
            <span className="w-1.5 h-1.5 bg-amber-400 rotate-45"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-white leading-tight">
            Descubra o Imóvel Ideal para Você
          </h2>
          <p className="text-stone-400 text-sm sm:text-base mt-4 max-w-lg">
            Em 3 perguntas rápidas, identificamos a melhor harmonia entre seu estilo de vida e o projeto arquitetônico perfeito.
          </p>
        </div>

        {!matchedProperty ? (
          <div className="bg-stone-950 border border-stone-800 p-8 sm:p-12 shadow-2xl">
            {/* Step indicator */}
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-stone-400 mb-6 border-b border-stone-800 pb-4">
              <span>Etapa 0{currentStep + 1} de 0{QUIZ_QUESTIONS.length}</span>
              <span>{Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
            </div>

            {/* Question Title */}
            <div className="mb-8">
              <h3 className="text-2xl sm:text-3xl font-serif text-white mb-2">
                {currentQ.question}
              </h3>
              <p className="text-xs sm:text-sm text-stone-400">
                {currentQ.description}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-4">
              {currentQ.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option.match)}
                  className="w-full text-left p-6 bg-stone-900 border border-stone-800 hover:border-white transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-sm font-serif text-stone-500 group-hover:text-white transition-colors">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="font-semibold text-white text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                        {option.text}
                      </div>
                      <div className="text-xs text-stone-400 mt-1">
                        {option.detail}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-4" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-stone-950 border border-stone-700 p-8 sm:p-12 shadow-2xl animate-in fade-in duration-300">
            <div className="text-center mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 block mb-2">
                Resultado Oficial
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif text-white">
                O Bairro Recomendado é {matchedProperty.name}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-stone-900 p-6 sm:p-8 border border-stone-800 mb-8">
              <div className="md:col-span-5 h-48 border border-stone-700 overflow-hidden">
                <img
                  src={matchedProperty.heroImage}
                  alt={matchedProperty.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
                  {matchedProperty.badge}
                </span>
                <h4 className="text-xl font-serif text-white">
                  {matchedProperty.tagline}
                </h4>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {matchedProperty.description}
                </p>
                <div className="text-xs font-bold text-white pt-2">
                  A partir de {matchedProperty.priceFrom} • {matchedProperty.squareMeters}
                </div>
              </div>
            </div>

            {/* Direct Form CTA for Matched Neighborhood */}
            <div className="space-y-4">
              <a
                href={matchedProperty.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-white text-stone-900 hover:bg-stone-100 text-center text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                <span>Acessar Formulário Oficial de {matchedProperty.name}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={resetQuiz}
                  className="text-xs text-stone-400 hover:text-white flex items-center gap-1.5 cursor-pointer uppercase font-bold tracking-wider"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Refazer teste
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById(matchedProperty.slug);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs text-stone-400 hover:text-white cursor-pointer uppercase font-bold tracking-wider"
                >
                  Ver Detalhes do Projeto ↓
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
