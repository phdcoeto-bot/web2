import React, { useState } from 'react';
import { Language } from '../types';
import { IconChevronDown } from './Icons';

interface NavbarProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  ctaText: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentLanguage, onLanguageChange, ctaText }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const selectLanguage = (lang: Language) => {
    onLanguageChange(lang);
    setIsMenuOpen(false);
  };

  const getFlag = (lang: Language) => {
    switch (lang) {
      case Language.ES: return '🇪🇸';
      case Language.JP: return '🇯🇵';
      case Language.KR: return '🇰🇷';
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
            <span className="font-bold text-xl tracking-tight text-blue-900">TravelCard</span>
          </div>

          {/* Right Side: Language & CTA */}
          <div className="flex items-center space-x-4">
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={toggleLanguage}
                className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <span className="mr-2 text-lg">{getFlag(currentLanguage)}</span>
                <span className="hidden sm:inline">{currentLanguage}</span>
                <IconChevronDown />
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in slide-in-from-top-2">
                  {(Object.keys(Language) as Array<keyof typeof Language>).map((langKey) => (
                    <button
                      key={langKey}
                      onClick={() => selectLanguage(Language[langKey])}
                      className={`flex w-full items-center px-4 py-2 text-sm ${currentLanguage === Language[langKey] ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <span className="mr-3 text-lg">{getFlag(Language[langKey])}</span>
                      {Language[langKey]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button (Hidden on very small screens to save space) */}
            <a href="#pricing" className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-transform hover:scale-105">
              {ctaText}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;