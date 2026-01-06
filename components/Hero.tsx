import React from 'react';
import { Content } from '../types';
import { LogoWallester } from './Icons';

interface HeroProps {
  content: Content['hero'];
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <div className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-400 opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-400 opacity-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text */}
          <div className="text-center lg:text-left space-y-8">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {content.title}
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
              {content.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#pricing" 
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl shadow-lg text-white bg-blue-600 hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-200"
              >
                {content.cta}
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 text-sm text-slate-500 font-medium">
              <LogoWallester />
              <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
              <span>{content.trust}</span>
            </div>
            
            <div className="flex justify-center lg:justify-start gap-4 mt-4 opacity-75 grayscale hover:grayscale-0 transition-all">
                {/* Simulated flags/badges */}
                <span className="text-2xl" role="img" aria-label="Japan">🇯🇵</span>
                <span className="text-2xl" role="img" aria-label="Korea">🇰🇷</span>
                <span className="text-2xl" role="img" aria-label="Spain">🇪🇸</span>
            </div>
          </div>

          {/* Right Column: Visuals */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="relative rounded-2xl shadow-2xl bg-white p-4 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <img 
                    src="https://picsum.photos/800/600?random=1" 
                    alt="Travel App Interface" 
                    className="rounded-xl w-full h-auto object-cover"
                />
                
                {/* Floating Card Element */}
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-xl shadow-xl w-64 text-white transform -rotate-3 hover:rotate-0 transition-all duration-300">
                    <div className="flex justify-between items-start mb-8">
                        <div className="w-8 h-5 bg-yellow-400 rounded-md opacity-80"></div>
                        <span className="font-mono text-xs opacity-70">WORLD CUP PREPAID</span>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 bg-white/30 rounded w-full"></div>
                        <div className="h-2 bg-white/30 rounded w-2/3"></div>
                    </div>
                    <div className="mt-4 flex justify-between items-center">
                        <span className="font-mono text-sm tracking-widest">**** 4242</span>
                        <div className="w-6 h-6 rounded-full bg-red-500/80"></div>
                    </div>
                </div>

                {/* Floating Icon Badge */}
                <div className="absolute -top-6 -right-6 bg-amber-400 p-4 rounded-full shadow-lg text-white animate-bounce-slow">
                     <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 10a5 5 0 1110 0 5 5 0 01-10 0z" /></svg>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;