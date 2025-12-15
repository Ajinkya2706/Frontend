import React, { useState } from 'react';
import { Search, Link, Users, Target, Trophy, CheckCircle2 } from 'lucide-react';
import { learningJourney } from '../../utils/constants';

const iconMap = {
  Search,
  Link,
  Users,
  Target,
  Trophy,
};

export const LearningJourneySection = ({ darkMode }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Our Learning Journey
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            A comprehensive 5-step approach designed to transform your IELTS preparation into a journey of excellence and achievement.
          </p>
        </div>

        {/* Step Navigation */}
        <div className="flex justify-center mb-12 overflow-x-auto">
          <div className="flex space-x-2">
            {learningJourney.map((step, index) => {
              const Icon = iconMap[step.icon];
              const isActive = index === activeStep;

              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    isActive
                      ? step.color === 'blue'
                        ? 'bg-blue-600 text-white'
                        : step.color === 'orange'
                        ? 'bg-orange-500 text-white'
                        : 'bg-green-500 text-white'
                      : darkMode
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>Step {step.step}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Content */}
        {learningJourney.map((step, index) => {
          if (index !== activeStep) return null;
          const Icon = iconMap[step.icon];

          return (
            <div
              key={index}
              className={`max-w-4xl mx-auto p-8 rounded-2xl ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Left Content */}
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        step.color === 'blue'
                          ? darkMode ? 'bg-blue-500/20' : 'bg-blue-500/10'
                          : step.color === 'orange'
                          ? darkMode ? 'bg-orange-500/20' : 'bg-orange-500/10'
                          : darkMode ? 'bg-green-500/20' : 'bg-green-500/10'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          step.color === 'blue'
                            ? darkMode ? 'text-blue-400' : 'text-blue-600'
                            : step.color === 'orange'
                            ? darkMode ? 'text-orange-400' : 'text-orange-600'
                            : darkMode ? 'text-green-400' : 'text-green-600'
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {step.title}
                      </h3>
                      <p
                        className={`text-sm font-semibold ${
                          step.color === 'blue'
                            ? darkMode ? 'text-blue-400' : 'text-blue-600'
                            : step.color === 'orange'
                            ? darkMode ? 'text-orange-400' : 'text-orange-600'
                            : darkMode ? 'text-green-400' : 'text-green-600'
                        }`}
                      >
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {step.description}
                  </p>

                  <ul className="space-y-3">
                    {step.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle2
                          className={`w-5 h-5 ${
                            step.color === 'blue'
                              ? darkMode ? 'text-blue-400' : 'text-blue-600'
                              : step.color === 'orange'
                              ? darkMode ? 'text-orange-400' : 'text-orange-600'
                              : darkMode ? 'text-green-400' : 'text-green-600'
                          }`}
                        />
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Icon */}
                <div className="flex justify-center">
                  <div
                    className={`w-48 h-48 rounded-full flex items-center justify-center border-2 border-dashed ${
                      step.color === 'blue'
                        ? darkMode ? 'border-blue-400/30 bg-blue-500/10' : 'border-blue-300 bg-blue-50'
                        : step.color === 'orange'
                        ? darkMode ? 'border-orange-400/30 bg-orange-500/10' : 'border-orange-300 bg-orange-50'
                        : darkMode ? 'border-green-400/30 bg-green-500/10' : 'border-green-300 bg-green-50'
                    }`}
                  >
                    <Icon
                      className={`w-24 h-24 ${
                        step.color === 'blue'
                          ? darkMode ? 'text-blue-400' : 'text-blue-600'
                          : step.color === 'orange'
                          ? darkMode ? 'text-orange-400' : 'text-orange-600'
                          : darkMode ? 'text-green-400' : 'text-green-600'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-8">
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Progress
                  </span>
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {step.progress}%
                  </span>
                </div>
                <div className={`w-full rounded-full h-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      step.color === 'blue'
                        ? 'bg-blue-500'
                        : step.color === 'orange'
                        ? 'bg-orange-500'
                        : 'bg-green-500'
                    }`}
                    style={{ width: `${step.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
