import React from 'react';
import { Content, Plan } from '../types';
import { IconCheck, IconX } from './Icons';

interface PricingProps {
  content: Content['pricing'];
}

const Pricing: React.FC<PricingProps> = ({ content }) => {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {content.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {content.plans.map((plan: Plan) => (
            <div 
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border ${
                plan.isRecommended 
                  ? 'border-blue-500 shadow-2xl scale-105 z-10 ring-4 ring-blue-50' 
                  : 'border-slate-200 shadow-lg'
              } p-8 bg-white transition-all duration-300 hover:shadow-xl`}
            >
              {plan.isRecommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide shadow-sm">
                    Recommended
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <p className="text-slate-500 text-sm mt-2 min-h-[40px]">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                {plan.id !== 'basic' && <span className="text-slate-500">/mo</span>}
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="flex-shrink-0 mt-0.5">
                      {feature.included ? <IconCheck /> : <IconX />}
                    </div>
                    <span className={`ml-3 text-sm ${feature.included ? 'text-slate-700' : 'text-slate-400 line-through'}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-3 px-4 rounded-xl font-bold transition-colors ${
                  plan.isRecommended 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;