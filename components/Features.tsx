import React from 'react';
import { Content } from '../types';
import { IconSupport, IconSecurity, IconEsim } from './Icons';

interface FeaturesProps {
  content: Content['features'];
}

const Features: React.FC<FeaturesProps> = ({ content }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'support': return <IconSupport />;
      case 'security': return <IconSecurity />;
      case 'esim': return <IconEsim />;
      default: return null;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {content.title}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {content.items.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="flex items-center justify-center h-24 w-24 rounded-full bg-blue-50 text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-md">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;