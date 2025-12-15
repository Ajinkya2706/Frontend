import React from 'react';
import { Users, Star, TrendingUp, Trophy, Building2, Globe } from 'lucide-react';
import { stats } from '../../utils/constants';

const iconMap = {
  Users,
  Star,
  TrendingUp,
  Trophy,
  Building2,
  Globe,
};

export const StatsSection = ({ darkMode }) => {
  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Proven Results That <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">Speak Volumes</span>
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Our success is measured not just in numbers, but in the dreams we've helped realize and the futures we've helped shape across the globe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            const colorClasses = {
              blue: {
                icon: darkMode ? 'text-blue-400' : 'text-blue-600',
                bg: darkMode ? 'bg-blue-500/20' : 'bg-blue-500/10',
                value: darkMode ? 'text-blue-400' : 'text-blue-600',
              },
              orange: {
                icon: darkMode ? 'text-orange-400' : 'text-orange-600',
                bg: darkMode ? 'bg-orange-500/20' : 'bg-orange-500/10',
                value: darkMode ? 'text-orange-400' : 'text-orange-600',
              },
              green: {
                icon: darkMode ? 'text-green-400' : 'text-green-600',
                bg: darkMode ? 'bg-green-500/20' : 'bg-green-500/10',
                value: darkMode ? 'text-green-400' : 'text-green-600',
              },
            };

            const colors = colorClasses[stat.color] || colorClasses.blue;

            return (
              <div
                key={index}
                className={`p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-900' : 'bg-white'
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${colors.bg}`}>
                  <Icon className={`w-8 h-8 ${colors.icon}`} />
                </div>

                <div className={`text-4xl md:text-5xl font-bold mb-2 ${colors.value}`}>
                  {stat.value}
                </div>

                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {stat.label}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {stat.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
