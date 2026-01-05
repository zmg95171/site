import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { CONTENT } from '../constants';

const CTA: React.FC<{ lang: Language }> = ({ lang }) => {
  const { cta } = CONTENT;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
          {cta.headline[lang]}
        </h2>
        <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
          {cta.subtext[lang]}
        </p>
        
        <div className="flex flex-col items-center gap-8">
          <button className="group relative inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-slate-800 transition-all hover:scale-105 shadow-2xl">
            {cta.button[lang]}
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-400">
             {cta.badges[lang].split('｜').map((badge, idx) => (
                <span key={idx} className="flex items-center gap-2">
                   <CheckCircle2 size={16} className="text-green-500" />
                   {badge.trim()}
                </span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;