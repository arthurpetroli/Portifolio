import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Database, Cloud, Brain, Wrench } from 'lucide-react';
import { skillsData } from '../../data/content';

const categories = [
  { id: 'frontend', label: 'Frontend', icon: Layers, color: '#f97316' },
  { id: 'backend', label: 'Backend', icon: Cpu, color: '#3b82f6' },
  { id: 'database', label: 'Database', icon: Database, color: '#10b981' },
  { id: 'devops', label: 'DevOps', icon: Cloud, color: '#8b5cf6' },
  { id: 'ai', label: 'AI/ML', icon: Brain, color: '#ec4899' },
  { id: 'other', label: 'Outros', icon: Wrench, color: '#f59e0b' },
];

export function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('frontend');

  const activeSkills = skillsData[activeCategory as keyof typeof skillsData] || [];
  const activeCategoryData = categories.find(c => c.id === activeCategory);

  return (
    <section 
      id="skills" 
      ref={ref}
      className="relative py-32 px-6 bg-[#0d0d0e]"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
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
            <Cpu className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Tech Stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Minhas <span className="text-orange-500">Habilidades</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Tecnologias que domino para construir soluções completas e escaláveis
          </p>
        </motion.div>

        {/* Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-sm transition-all
                  ${isActive 
                    ? 'bg-orange-500 text-black' 
                    : 'bg-[#1a1a1b] text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-orange-500/30'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-4 h-4" />
                {category.label}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative min-h-[300px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {activeSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group relative p-6 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-all"
                >
                  {/* Skill Name */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-slate-200 group-hover:text-orange-500 transition-colors">
                      {skill.name}
                    </h3>
                    <span 
                      className="text-sm font-mono px-2 py-0.5 rounded-md"
                      style={{ 
                        backgroundColor: `${activeCategoryData?.color}20`,
                        color: activeCategoryData?.color
                      }}
                    >
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ 
                        background: `linear-gradient(90deg, ${activeCategoryData?.color}, ${activeCategoryData?.color}80)` 
                      }}
                    />
                  </div>

                  {/* Glow Effect */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${activeCategoryData?.color}10, transparent 70%)`
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Additional Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500 text-sm font-mono mb-4">Certificações & Cursos</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Cisco CCNA', 'Cybersecurity', 'Docker', 'Scrum Master'].map((cert) => (
              <span 
                key={cert}
                className="px-4 py-2 bg-[#1a1a1b] border border-slate-800 rounded-lg text-slate-400 text-sm font-mono hover:border-orange-500/30 transition-colors"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
