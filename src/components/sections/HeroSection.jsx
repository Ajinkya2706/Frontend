import React from 'react';
import { CheckCircle2, Play, TrendingUp, Globe } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export const HeroSection = ({ darkMode }) => {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 px-6 overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900"
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge variant="success" icon={CheckCircle2} className="bg-white/90 text-green-700">
              Official IELTS Preparation Center
            </Badge>

            <div>
              <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-white'}`}>
                Excellence in<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                  IELTS Mastery
                </span>
              </h1>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-200'}`}>
                Where academic rigor meets innovative learning technology. We transform uncertainty into confidence, preparation into success, and dreams into global opportunities.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="lg" className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900">
                Meet Our Experts
              </Button>
              <Button variant="secondary" size="lg" icon={Play}>
                Watch Our Story
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>15+</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-300'}`}>Years Experience</div>
              </div>
              <div>
                <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>50K+</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-300'}`}>Success Stories</div>
              </div>
              <div>
                <div className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>8.5</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-300'}`}>Avg Band Score</div>
              </div>
            </div>
          </div>

          {/* Right Image with Overlays */}
          <div className="relative">
            {/* Top Right Badge */}
            <div className="absolute top-8 right-8 bg-white rounded-2xl shadow-2xl p-4 z-10 animate-pulse">
              <div className="flex items-center space-x-3">
                <div className="bg-green-500 p-3 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Band Score</div>
                  <div className="text-2xl font-bold text-green-600">8.5 Average</div>
                </div>
              </div>
            </div>

            {/* Main Image */}
            <div className={`rounded-3xl overflow-hidden shadow-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop"
                alt="Students learning"
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Bottom Left Badge */}
            <div
              className="absolute bottom-8 left-8 bg-white rounded-2xl shadow-2xl p-4 animate-pulse"
              style={{ animationDelay: '1s' }}
            >
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500 p-3 rounded-xl">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-600">Global Reach</div>
                  <div className="text-2xl font-bold text-blue-600">85+ Countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
