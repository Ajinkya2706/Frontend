import React from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '../../utils/constants';

export const TestimonialsSection = ({ darkMode }) => {
  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Success Stories
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Hear from our students who transformed their dreams into reality with our expert guidance and innovative learning approach.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const gradientClasses = [
              'from-orange-500 to-orange-600',
              'from-yellow-500 to-orange-500',
              'from-orange-500 to-red-500',
            ];

            const scoreColors = [
              darkMode ? 'text-orange-400' : 'text-orange-600',
              darkMode ? 'text-yellow-400' : 'text-yellow-600',
              darkMode ? 'text-green-400' : 'text-green-600',
            ];

            return (
              <div
                key={index}
                className={`p-8 rounded-2xl transition-all hover:scale-105 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  "{testimonial.text}"
                </p>

                <div className={`flex items-center justify-between pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-br ${gradientClasses[index]}`}
                    >
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {testimonial.name}
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${scoreColors[index]}`}>
                      {testimonial.score}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      IELTS Score
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
