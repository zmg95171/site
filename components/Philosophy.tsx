import React from 'react';
import { Ear, MessageCircle, Calendar, BarChart3, Globe2, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { CONTENT } from '../constants';

const Philosophy: React.FC<{ lang: Language }> = ({ lang }) => {
  const { philosophy, whatWeDo } = CONTENT;

  const philoIcons = [Ear, MessageCircle, Calendar];
  const whatWeDoIcons = [BarChart3, Globe2, ShieldCheck, MessageCircle]; // Using some generic icons for the list

  return (
    <section id="philosophy" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Philosophy Part */}
        <div className="mb-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
               <img 
                src="https://picsum.photos/seed/learn/800/1000" 
                alt="Philosophy of Learning" 
                className="rounded-2xl shadow-2xl object-cover h-[500px] w-full"
               />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
                {philosophy.headline[lang]}
              </h2>
              <div className="space-y-8">
                {philosophy.points.map((point, idx) => {
                  const Icon = philoIcons[idx];
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-800 mb-1">{point.title[lang]}</h3>
                        <p className="text-slate-600">{point.description[lang]}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-8 text-lg font-medium text-slate-500 italic border-l-4 border-slate-900 pl-4">
                {philosophy.conclusion[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* What We Do Part */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-16 text-center">
           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">
              {whatWeDo.headline[lang]}
           </h2>
           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {whatWeDo.points.map((point, idx) => (
               <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="font-bold text-lg text-slate-800 mb-2">{point.title[lang]}</h3>
                  <p className="text-slate-500 text-sm">{point.description[lang]}</p>
               </div>
             ))}
           </div>
           <p className="mt-12 text-slate-600 text-lg max-w-2xl mx-auto">
             {whatWeDo.conclusion[lang]}
           </p>
        </div>

      </div>
    </section>
  );
};

export default Philosophy;