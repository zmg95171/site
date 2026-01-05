import React from 'react';
import { Languages, Menu, X } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'cn' : 'en');
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">LinguaConnect</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#philosophy" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              {lang === 'en' ? 'Philosophy' : '理念'}
            </a>
            <a href="#features" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              {lang === 'en' ? 'Features' : '功能'}
            </a>
            <button 
              onClick={toggleLang}
              className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition-colors border border-slate-200 px-3 py-1 rounded-full text-sm"
            >
              <Languages size={16} />
              {lang === 'en' ? '中文' : 'English'}
            </button>
            <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl">
              {lang === 'en' ? 'Start Trial' : '开始体验'}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={toggleLang}
              className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition-colors"
            >
              <Languages size={20} />
              <span className="text-sm font-semibold">{lang.toUpperCase()}</span>
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-xl p-4 flex flex-col space-y-4">
          <a href="#philosophy" className="text-slate-700 font-medium block p-2" onClick={() => setIsOpen(false)}>
             {lang === 'en' ? 'Philosophy' : '理念'}
          </a>
          <a href="#features" className="text-slate-700 font-medium block p-2" onClick={() => setIsOpen(false)}>
             {lang === 'en' ? 'Features' : '功能'}
          </a>
           <button className="w-full bg-slate-900 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors">
              {lang === 'en' ? 'Start Free Trial' : '立即开始体验'}
            </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;