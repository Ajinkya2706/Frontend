import React from 'react';
import { Compass, Cpu, Lightbulb, Heart } from 'lucide-react';
import { corePrinciples } from '../../utils/constants';

const iconMap = {
  Compass,
  Cpu,
  Lightbulb,
  Heart,
};

export const CorePrinciplesSection = ({ darkMode }) => {
  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-800' : 'bg-blue-50'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Our Core Principles
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {corePrinciples.map((principle, index) => {
            const Icon = iconMap[principle.icon];

            return (
              <div
                key={index}
                className={`p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-xl ${
                  darkMode ? 'bg-gray-900' : 'bg-white'
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                  darkMode ? 'bg-blue-500/20' : 'bg-blue-50'
                }`}>
                  <Icon className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-900'}`} />
                </div>

                <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {principle.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
