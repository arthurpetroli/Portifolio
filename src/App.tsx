import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar, Footer } from './components/layout';
import { LoadingScreen, InteractiveTerminal } from './components/ui';
import {
  HeroSection,
  AboutSection,
  SkillsSection,
  AiFocusSection,
  ProjectsSection,
  ExperienceSection,
  MissionControlSection,
  DifferentialsSection,
  ContactSection
} from './components/sections';
import { useStore } from './store/useStore';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { terminalOpen, toggleTerminal } = useStore();

  // Keyboard shortcut for terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K to toggle terminal
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggleTerminal();
      }
      // Escape to close terminal
      if (e.key === 'Escape' && terminalOpen) {
        toggleTerminal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [terminalOpen, toggleTerminal]);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="relative min-h-screen bg-[#0a0a0b] text-slate-300"
      >
        {/* Navigation */}
        <Navbar />

        {/* Main Sections */}
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <AiFocusSection />
          <ProjectsSection />
          <MissionControlSection />
          <ExperienceSection />
          <DifferentialsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Terminal */}
        <InteractiveTerminal 
          isOpen={terminalOpen} 
          onClose={toggleTerminal} 
        />

        {/* Terminal Hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 20 : 0 }}
          transition={{ delay: 5, duration: 0.5 }}
          className="fixed bottom-4 left-4 hidden md:flex items-center gap-2 px-3 py-2 bg-[#1a1a1b]/80 backdrop-blur-sm rounded-lg border border-slate-800 text-xs font-mono text-slate-500 z-40"
        >
          <span className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-400">Ctrl</span>
          <span>+</span>
          <span className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-400">K</span>
          <span className="text-slate-600">Terminal</span>
        </motion.div>
      </motion.div>
    </>
  );
}
