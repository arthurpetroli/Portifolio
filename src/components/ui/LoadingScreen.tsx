import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const bootSequence = [
  { text: 'Initializing NEXUS STATION...', delay: 0 },
  { text: 'Loading core modules...', delay: 400 },
  { text: 'Establishing neural links...', delay: 800 },
  { text: 'Calibrating visual systems...', delay: 1200 },
  { text: 'Activating particle engine...', delay: 1600 },
  { text: 'Synchronizing data streams...', delay: 2000 },
  { text: 'Running security protocols...', delay: 2400 },
  { text: 'System ready.', delay: 2800 },
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    bootSequence.forEach((item, index) => {
      setTimeout(() => {
        setCurrentLine(index + 1);
      }, item.delay);
    });

    const exitTimeout = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onComplete, 800);
    }, 3500);

    return () => clearTimeout(exitTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#0a0a0b] flex items-center justify-center"
        >
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-10">
            <div 
              className="w-full h-full"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(249,115,22,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(249,115,22,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}
            />
          </div>

          {/* Radial Glow */}
          <div className="absolute inset-0 bg-gradient-radial from-orange-500/5 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative z-10 w-full max-w-lg px-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center mb-12"
            >
              <div className="flex items-center text-orange-500 font-mono text-4xl font-black tracking-tighter">
                <span className="opacity-70">&lt;</span>
                <span className="text-5xl -mx-0.5">/</span>
                <div className="flex flex-col leading-none -ml-0.5 mt-1">
                  <span className="text-3xl leading-[0.8] uppercase">A</span>
                  <span className="text-xl ml-3 leading-[0.8] lowercase">p</span>
                </div>
                <span className="opacity-70 ml-1">&gt;</span>
              </div>
            </motion.div>

            {/* Terminal-style boot sequence */}
            <div className="font-mono text-sm space-y-1 mb-8">
              {bootSequence.slice(0, currentLine).map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex items-center gap-2 ${
                    index === bootSequence.length - 1 ? 'text-green-400' : 'text-slate-500'
                  }`}
                >
                  <span className="text-orange-500">&gt;</span>
                  <span>{item.text}</span>
                  {index === currentLine - 1 && index !== bootSequence.length - 1 && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="text-orange-500"
                    >
                      _
                    </motion.span>
                  )}
                  {index === bootSequence.length - 1 && (
                    <span className="text-green-400 ml-2">✓</span>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="relative h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-500 to-amber-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Progress Text */}
            <div className="mt-4 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-500">NEXUS STATION</span>
              <span className="text-orange-500">{progress}%</span>
            </div>
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-orange-500/30" />
          <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-orange-500/30" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-orange-500/30" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-orange-500/30" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
