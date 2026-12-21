import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { personalData, aiFocusData } from '../../data/content';
import { useReducedMotion } from '../../hooks/useAnimations';

const HeroScene = lazy(() => import('../3d/HeroScene').then(m => ({ default: m.HeroScene })));

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Suspense fallback={null}>
        <HeroScene reducedMotion={reducedMotion} />
      </Suspense>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0b]/50 to-[#0a0a0b] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[#0a0a0b] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-sm font-mono text-slate-300">Aberto a oportunidades</span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3.8 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
            <span className="text-slate-100">{personalData.name.split(' ')[0]}</span>
            <span className="text-orange-500"> {personalData.name.split(' ')[1]}</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 4 }}
          className="text-xl md:text-2xl lg:text-3xl text-slate-400 mb-4 font-light text-balance"
        >
          {personalData.role}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 4.2 }}
          className="text-lg text-slate-500 mb-6 max-w-2xl mx-auto text-balance"
        >
          {personalData.tagline}
        </motion.p>

        {/* Currently studying */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 4.3 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          <span className="text-xs font-mono text-slate-500">Estudando agora:</span>
          {aiFocusData.studying.map((item) => (
            <span
              key={item.title}
              className="px-3 py-1 text-xs font-mono text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-full"
            >
              {item.title}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 4.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={scrollToAbout}
            className="group flex items-center gap-2 px-8 py-4 bg-orange-500 text-black font-bold rounded-xl hover:bg-orange-400 transition-all shadow-lg shadow-orange-500/25"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles className="w-5 h-5" />
            Explorar Estação
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </motion.button>

          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-8 py-4 bg-transparent text-orange-500 font-bold rounded-xl border border-orange-500/30 hover:bg-orange-500/10 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Ver Projetos
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-xs font-mono tracking-wider">SCROLL</span>
          <div className="w-5 h-8 border-2 border-slate-600 rounded-full flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2 bg-orange-500 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-24 left-6 w-20 h-20 border-l border-t border-orange-500/20 hidden lg:block" />
      <div className="absolute top-24 right-6 w-20 h-20 border-r border-t border-orange-500/20 hidden lg:block" />
    </section>
  );
}
