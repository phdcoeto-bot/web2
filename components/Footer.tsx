import React from 'react';
import { Content } from '../types';

interface FooterProps {
  content: Content['footer'];
}

const Footer: React.FC<FooterProps> = ({ content }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
             <span className="font-bold text-xl text-white">TravelCard</span>
          </div>
          <div className="flex space-x-6">
             {/* Social Placeholders */}
             <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">X</div>
             <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors cursor-pointer">IG</div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center md:text-left">
          <p className="text-sm mb-2">{content.copyright}</p>
          <p className="text-xs text-slate-500">{content.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;