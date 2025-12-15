import React from 'react';
import { Shield, TrendingUp, Globe, Zap } from 'lucide-react';
import { whyTrustItems } from '../../utils/constants';

const iconMap = {
  Shield,
  TrendingUp,
  Globe,
  Zap,
};

export const WhyTrustSection = ({ darkMode }) => {
  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Why Trust IELTS Excellence Academy?
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Our credibility is built on transparency, proven results, and continuous validation from industry leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyTrustItems.map((item, index) => {
            const Icon = iconMap[item.icon];
            const colorClasses = {
              blue: darkMode ? 'text-blue-400' : 'text-blue-600',
              green: darkMode ? 'text-green-400' : 'text-green-600',
              orange: darkMode ? 'text-orange-400' : 'text-orange-600',
            };
            
            const bgClasses = {
              blue: darkMode ? 'bg-blue-500/20' : 'bg-blue-50',
              green: darkMode ? 'bg-green-500/20' : 'bg-green-50',
              orange: darkMode ? 'bg-orange-500/20' : 'bg-orange-50',
            };

            return (
              <div
                key={index}
                className={`p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-xl ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                } border`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${bgClasses[item.color]}`}>
                  <Icon className={`w-8 h-8 ${colorClasses[item.color]}`} />
                </div>

                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
