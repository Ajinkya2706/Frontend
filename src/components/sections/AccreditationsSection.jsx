import React from 'react';
import { Award, GraduationCap, Shield, Trophy, Zap } from 'lucide-react';
import { accreditations } from '../../utils/constants';

const iconMap = {
  Award,
  GraduationCap,
  Shield,
  Trophy,
  Zap,
};

export const AccreditationsSection = ({ darkMode }) => {
  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Official Accreditations & Certifications
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accreditations.map((accreditation, index) => {
            const Icon = iconMap[accreditation.icon];

            return (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all hover:scale-105 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10">
                    <Icon className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                  </div>
                  <span className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {accreditation.year}
                  </span>
                </div>

                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {accreditation.title}
                </h3>
                <p className={`text-sm font-semibold mb-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  {accreditation.issuer}
                </p>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {accreditation.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
