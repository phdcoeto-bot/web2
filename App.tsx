import React, { useState } from 'react';
import { Language } from './types';
import { CONTENT } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Default language set to Spanish as per context, but user can switch
  const [language, setLanguage] = useState<Language>(Language.ES);
  
  const content = CONTENT[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        currentLanguage={language} 
        onLanguageChange={setLanguage} 
        ctaText={content.hero.cta}
      />
      
      <main className="flex-grow">
        <Hero content={content.hero} />
        <Features content={content.features} />
        <HowItWorks content={content.howItWorks} />
        <Pricing content={content.pricing} />
        <FAQ content={content.faq} />
      </main>
      
      <Footer content={content.footer} />
    </div>
  );
};

export default App;