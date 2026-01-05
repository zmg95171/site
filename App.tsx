import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyNow from './components/WhyNow';
import Philosophy from './components/Philosophy';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('cn'); // Default to Chinese as per likely user preference given the prompt language

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-grow">
        <Hero lang={lang} />
        <WhyNow lang={lang} />
        <Philosophy lang={lang} />
        <Features lang={lang} />
        <CTA lang={lang} />
      </main>
      <Footer />
    </div>
  );
};

export default App;