import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

// Sections
import HeroSection from './sections/HeroSection';
import AIWindowSection from './sections/AIWindowSection';
import WhoWeAreSection from './sections/WhoWeAreSection';
import OperationsAgentSection from './sections/OperationsAgentSection';
import ProcurementAgentSection from './sections/ProcurementAgentSection';
import RetainerSection from './sections/RetainerSection';
import PhasedRolloutSection from './sections/PhasedRolloutSection';
import WhyNowSection from './sections/WhyNowSection';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      // Determine active section
      const sections = [
        'hero', 'ai-window', 'who-we-are',
        'operations-agent', 'procurement-agent',
        'retainer', 'phased-rollout', 'why-now'
      ];

      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'The Problem' },
    { id: 'ai-window', label: 'Opportunity' },
    { id: 'who-we-are', label: 'About Us' },
    { id: 'operations-agent', label: 'Operations' },
    { id: 'procurement-agent', label: 'Procurement' },
    { id: 'retainer', label: 'Support' },
    { id: 'phased-rollout', label: 'Rollout' },
    { id: 'why-now', label: 'Why Now' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress progress={scrollProgress} />
      <Navigation items={navItems} activeSection={activeSection} />

      <main>
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection />
            <AIWindowSection />
            <WhoWeAreSection />
            <OperationsAgentSection />
            <ProcurementAgentSection />
            <RetainerSection />
            <PhasedRolloutSection />
            <WhyNowSection />
          </motion.div>
        </AnimatePresence>
      </main>

      <BackToTop />

      {/* Footer */}
      <footer className="bg-brown-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Pedicel Marketing</h3>
              <p className="text-neutral-400">
                Your partners in digital transformation and AI automation.
              </p>
            </div>
            <div className="text-right">
              <p className="text-neutral-400 mb-2">Prepared exclusively for</p>
              <div className="flex items-center justify-end gap-3">
                <img src="/logo.png" alt="Leo Foods" className="h-16 w-auto bg-white rounded-lg p-1" />
              </div>
              <p className="text-neutral-500 text-sm mt-2">December 2025</p>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-500 text-sm">
            <p>Confidential Document - For internal use by LEO FOODS only</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
