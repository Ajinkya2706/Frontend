import React from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { WhyTrustSection } from './components/sections/WhyTrustSection';
import { CorePrinciplesSection } from './components/sections/CorePrinciplesSection';
import { ExpertFacultySection } from './components/sections/ExpertFacultySection';
import { OurJourneySection } from './components/sections/OurJourneySection';
import { AccreditationsSection } from './components/sections/AccreditationsSection';
import { LearningJourneySection } from './components/sections/LearningJourneySection';
import { StatsSection } from './components/sections/StatsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { CTASection } from './components/sections/CTASection';
import { useTheme } from './hooks/useTheme';
import { useScrollPosition } from './hooks/useScrollPosition';
import './styles/index.css';

function App() {
  const [darkMode, toggleTheme] = useTheme();
  const scrolled = useScrollPosition();

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
      <Header darkMode={darkMode} toggleTheme={toggleTheme} scrolled={scrolled} />
      
      <HeroSection darkMode={darkMode} />
      <WhyTrustSection darkMode={darkMode} />
      <CorePrinciplesSection darkMode={darkMode} />
      <ExpertFacultySection darkMode={darkMode} />
      <OurJourneySection darkMode={darkMode} />
      <AccreditationsSection darkMode={darkMode} />
      <LearningJourneySection darkMode={darkMode} />
      <StatsSection darkMode={darkMode} />
      <TestimonialsSection darkMode={darkMode} />
      <CTASection />
      
      <Footer />
    </div>
  );
}

export default App;
