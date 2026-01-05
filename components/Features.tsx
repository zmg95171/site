import React from 'react';
import { Language } from '../types';
import { CONTENT } from '../constants';
import { Headphones, Mic2, Activity, Languages, Smile, Clock, TrendingUp } from 'lucide-react';

const Features: React.FC<{ lang: Language }> = ({ lang }) => {
  const { features } = CONTENT;

  const icons = [Headphones, Mic2, Activity, Languages, Smile, Clock, TrendingUp];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Product Features</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2">{features.sectionTitle[lang]}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.items.map((item, idx) => {
            const Icon = icons[idx] || Activity;
            // Feature 1 spans 2 cols on large screens for emphasis if it's the first one, or just standard grid
            const isWide = idx === 0; 
            
            return (
              <div 
                key={idx} 
                className={`bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col ${isWide ? 'lg:col-span-2 lg:flex-row lg:items-center gap-8' : ''}`}
              >
                <div className={`flex-shrink-0 ${isWide ? 'lg:w-1/3' : ''}`}>
                   <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                      <Icon size={28} strokeWidth={2} />
                   </div>
                   {isWide && <img src="https://picsum.photos/seed/audio/400/300" alt="Audio Learning" className="hidden lg:block rounded-xl object-cover w-full h-40 shadow-md" />}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title[lang]}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">{item.description[lang]}</p>
                  {item.subtext && (
                    <div className="text-sm font-medium text-indigo-600 bg-indigo-50 inline-block px-3 py-1 rounded-full">
                      {item.subtext[lang]}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;