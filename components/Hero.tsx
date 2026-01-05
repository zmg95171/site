import React from 'react';
import { Plane, Bus, Bed, Utensils, AlertTriangle, Users, ArrowRight } from 'lucide-react';
import { Language, ScenarioItem } from '../types';
import { CONTENT } from '../constants';

interface HeroProps {
  lang: Language;
}

const IconMap: Record<string, React.ElementType> = {
  plane: Plane,
  bus: Bus,
  bed: Bed,
  utensils: Utensils,
  alert: AlertTriangle,
  users: Users
};

const ScenarioCard: React.FC<{ item: ScenarioItem; lang: Language }> = ({ item, lang }) => {
  const Icon = IconMap[item.iconName];
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 group">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <Icon size={20} />
        </div>
        <h3 className="font-bold text-slate-800">{item.title[lang]}</h3>
      </div>
      <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wider">{item.logic[lang]}</p>
      <div className="text-sm text-slate-600 mb-2">
        <span className="font-semibold text-slate-400 mr-1">Key:</span>
        {item.keywords[lang]}
      </div>
      <div className="bg-slate-50 p-2 rounded text-sm text-slate-700 italic border-l-2 border-blue-400">
        "{item.sentence[lang]}"
      </div>
    </div>
  );
};

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const { hero } = CONTENT;

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              {hero.headline[lang]}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              {hero.subtext[lang]}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25">
                {hero.cta[lang]}
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Visual/Scenarios Content */}
          <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-3xl opacity-50 blur-2xl transform -rotate-2"></div>
             <div className="relative bg-white/40 backdrop-blur-sm border border-white/50 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hero.scenarios.map((item, idx) => (
                  <ScenarioCard key={idx} item={item} lang={lang} />
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;