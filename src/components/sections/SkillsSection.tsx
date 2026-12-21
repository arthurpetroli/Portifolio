import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Database, Cloud, Brain, Wrench, Workflow, Award } from 'lucide-react';
import {
  skillsData,
  certificationsData,
  certificationsTotal,
  type SkillCategoryId,
} from '../../data/content';

const categories: {
  id: SkillCategoryId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}[] = [
  { id: 'backend', label: 'Backend', icon: Cpu, color: '#3b82f6' },
  { id: 'frontend', label: 'Frontend', icon: Layers, color: '#f97316' },
  { id: 'ai', label: 'IA & Agentes', icon: Brain, color: '#ec4899' },
  { id: 'database', label: 'Database', icon: Database, color: '#10b981' },
  { id: 'devops', label: 'DevOps', icon: Cloud, color: '#8b5cf6' },
  { id: 'data', label: 'Dados & Automação', icon: Workflow, color: '#06b6d4' },
  { id: 'other', label: 'Outros', icon: Wrench, color: '#f59e0b' },
];

const CERTS_PREVIEW = 4;

export function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('backend');
  const [showAllCerts, setShowAllCerts] = useState(false);

  const activeSkills = skillsData[activeCategory];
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
            Tecnologias que uso para construir soluções completas, escaláveis e com IA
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
                  <div className={`flex items-center justify-between gap-3 ${skill.level !== undefined ? 'mb-4' : 'mb-2'}`}>
                    <h3 className="text-lg font-semibold text-slate-200 group-hover:text-orange-500 transition-colors">
                      {skill.name}
                    </h3>
                    {skill.level !== undefined && (
                      <span
                        className="text-sm font-mono px-2 py-0.5 rounded-md shrink-0"
                        style={{
                          backgroundColor: `${activeCategoryData?.color}20`,
                          color: activeCategoryData?.color
                        }}
                      >
                        {skill.level}%
                      </span>
                    )}
                  </div>

                  {skill.level !== undefined ? (
                    /* Progress Bar */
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
                  ) : (
                    /* Qualitative note (no percentage) */
                    skill.note && (
                      <p
                        className="text-sm font-mono"
                        style={{ color: activeCategoryData?.color }}
                      >
                        {skill.note}
                      </p>
                    )
                  )}

                  {/* Glow Effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${activeCategoryData?.color}10, transparent 70%)`
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Certifications & Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Award className="w-4 h-4 text-orange-500" />
            <p className="text-slate-500 text-sm font-mono">
              Certificações & Cursos ({certificationsTotal})
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certificationsData.map((group) => {
              const visibleItems = showAllCerts ? group.items : group.items.slice(0, CERTS_PREVIEW);
              return (
                <div
                  key={group.id}
                  className="p-5 bg-[#1a1a1b] border border-slate-800 rounded-xl hover:border-orange-500/30 transition-colors"
                >
                  <h3 className="text-sm font-mono text-orange-500 mb-4">
                    {group.label} <span className="text-slate-600">({group.items.length})</span>
                  </h3>
                  <ul className="space-y-3">
                    {visibleItems.map((cert) => (
                      <li key={`${cert.name}-${cert.date}`} className="text-sm leading-snug">
                        <span className="text-slate-300">{cert.name}</span>
                        <span className="block text-xs font-mono text-slate-500 mt-0.5">
                          {cert.issuer} · {cert.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAllCerts((value) => !value)}
              aria-expanded={showAllCerts}
              className="px-5 py-2 bg-[#1a1a1b] border border-slate-800 rounded-lg text-sm font-mono text-slate-400 hover:text-orange-500 hover:border-orange-500/30 transition-colors"
            >
              {showAllCerts ? 'Mostrar menos' : `Ver todas (${certificationsTotal})`}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
