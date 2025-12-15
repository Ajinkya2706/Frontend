import React from 'react';
import { GraduationCap, Moon, Sun, Calendar, BookOpen, ClipboardList, User, Users, Home } from 'lucide-react';
import { Button } from '../ui/Button';

const iconMap = {
  Home,
  Users,
  BookOpen,
  ClipboardList,
  User,
};

export const Header = ({ darkMode, toggleTheme, scrolled }) => {
  const navItems = [
    { href: '#home', label: 'Home', icon: 'Home' },
    { href: '#about', label: 'About', icon: 'Users' },
    { href: '#courses', label: 'Courses', icon: 'BookOpen' },
    { href: '#tests', label: 'Mock Tests', icon: 'ClipboardList' },
    { href: '#portal', label: 'Student Portal', icon: 'User' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? darkMode 
            ? 'bg-gray-900/95 backdrop-blur-lg shadow-lg' 
            : 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-2 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                IELTS Excellence
              </h1>
              <p className="text-sm text-orange-500">Academy</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium flex items-center space-x-1 ${
                    darkMode 
                      ? 'text-gray-300 hover:text-orange-400' 
                      : 'text-gray-600 hover:text-orange-600'
                  } transition-colors`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${
                darkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              } transition-all hover:scale-110`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center space-x-2 ${
                darkMode 
                  ? 'bg-gray-800 text-white hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              } transition-colors`}
            >
              <Calendar className="w-4 h-4" />
              <span>Free Assessment</span>
            </button>
            <Button variant="primary" size="sm">
              Book Consultation
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};
