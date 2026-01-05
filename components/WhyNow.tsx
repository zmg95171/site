import React from 'react';
import { Language } from '../types';
import { CONTENT } from '../constants';

const WhyNow: React.FC<{ lang: Language }> = ({ lang }) => {
  const { whyNow } = CONTENT;
  
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
         <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
         <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">{whyNow.headline[lang]}</h2>
        <div className="space-y-6 text-lg md:text-xl text-slate-300 leading-relaxed">
          <p>{whyNow.subtext[lang]}</p>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
          <p className="font-light">{whyNow.description[lang]}</p>
        </div>
      </div>
    </section>
  );
};

export default WhyNow;