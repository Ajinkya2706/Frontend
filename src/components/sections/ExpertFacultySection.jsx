import React from 'react';
import { Users, Clock, GraduationCap, Star } from 'lucide-react';
import { expertFacultyStats } from '../../utils/constants';

const iconMap = {
  Users,
  Clock,
  GraduationCap,
  Star,
};

export const ExpertFacultySection = ({ darkMode }) => {
  return (
    <section id="about" className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center space-x-2 mb-4 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`}>
            <Users className="w-5 h-5" />
            <span className="text-sm font-semibold">EXPERT FACULTY</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">World-Class</span> Experts
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Learn from certified IELTS professionals who combine academic excellence with innovative teaching methodologies to ensure your success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertFacultyStats.map((stat, index) => {
            const Icon = iconMap[stat.icon];

            return (
              <div
                key={index}
                className={`p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${darkMode ? 'bg-blue-500/20' : 'bg-blue-500/10'}`}>
                  <Icon className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>

                <div className={`text-4xl md:text-5xl font-bold mb-2 ${
                  stat.color === 'orange' 
                    ? darkMode ? 'text-orange-400' : 'text-orange-600'
                    : darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  {stat.value}
                </div>

                <h3 className={`text-lg font-bold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {stat.label}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
