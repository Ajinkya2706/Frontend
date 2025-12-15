import React from 'react';
import { BookOpen } from 'lucide-react';

export const OurJourneySection = ({ darkMode }) => {
  return (
    <section className={`py-20 px-6 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center space-x-2 mb-4 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`}>
            <BookOpen className="w-5 h-5" />
            <span className="text-sm font-semibold">OUR JOURNEY</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            From Vision to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Global Excellence</span>
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            What started as a small dream has grown into a global movement, transforming lives and unlocking opportunities for thousands of students worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              The Story Behind Our Success
            </h3>
            <div className="space-y-4">
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Founded in 2009 by a team of passionate educators who witnessed countless talented individuals struggle with traditional IELTS preparation methods, IELTS Excellence Academy was born from a simple yet powerful belief: every student deserves personalized, effective, and inspiring education.
              </p>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Our founders, Dr. Sarah Mitchell and Prof. James Chen, combined their decades of experience in linguistics and educational psychology to create a methodology that doesn't just teach test techniques—it builds genuine English proficiency and confidence.
              </p>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Today, we're proud to be recognized as a leading IELTS preparation institute, with our innovative approach being adopted by educational institutions worldwide. Our success is measured not just in band scores, but in the dreams we've helped realize and the futures we've helped shape.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-green-500/20' : 'bg-green-50'}`}>
                <div className="flex items-center space-x-4">
                  <div className="bg-green-500 p-3 rounded-xl">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className={`text-3xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>50,000+</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Students Trained</div>
                  </div>
                </div>
              </div>
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-yellow-500/20' : 'bg-yellow-50'}`}>
                <div className="flex items-center space-x-4">
                  <div className="bg-yellow-500 p-3 rounded-xl">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className={`text-3xl font-bold ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>95%</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image with Quote */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop"
                alt="Team working together"
                className="w-full h-96 object-cover"
              />
            </div>
            {/* Quote Overlay */}
            <div className={`absolute bottom-8 right-8 rounded-2xl shadow-2xl p-6 max-w-sm ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <p className={`mb-4 italic ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                "Education is not preparation for life; education is life itself. We don't just prepare students for IELTS—we prepare them for global success."
              </p>
              <div className="flex items-center space-x-2">
                <span className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>"</span>
                <div>
                  <div className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Dr. Sarah Mitchell</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Co-Founder & Academic Director</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
