import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Code, Zap, Lightbulb, Layers, Rocket, Puzzle } from 'lucide-react';
import { differentialsData } from '../../data/content';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code,
  zap: Zap,
  lightbulb: Lightbulb,
  layers: Layers,
  rocket: Rocket,
  puzzle: Puzzle,
};

export function DifferentialsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section 
      ref={ref}
      className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0b] to-[#0d0d0e]"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(249,115,22,0.5) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Diferenciais</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Por que <span className="text-orange-500">me escolher?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            O que me diferencia de outros desenvolvedores
          </p>
        </motion.div>

        {/* Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentialsData.map((item, index) => {
            const Icon = iconMap[item.icon] || Code;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="group"
              >
                <div className="h-full p-6 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-all hover:-translate-y-1">
                  {/* Icon */}
                  <div className="w-12 h-12 flex items-center justify-center bg-orange-500/10 rounded-xl mb-4 group-hover:bg-orange-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-orange-500" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500 mb-6">
            Interessado em trabalhar comigo?
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 text-black font-bold rounded-xl hover:bg-orange-400 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Vamos conversar
            <Rocket className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
