import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { User, MapPin, Briefcase, GraduationCap, Bot, Award, Languages } from 'lucide-react';
import {
  personalData,
  aboutStats,
  educationData,
  experienceData,
  languagesData,
} from '../../data/content';

const statIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  bot: Bot,
  briefcase: Briefcase,
  award: Award,
};

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = aboutStats.map((stat) => ({ ...stat, Icon: statIcons[stat.icon] ?? Briefcase }));
  const currentRole = experienceData[0];

  return (
    <section 
      id="about" 
      ref={ref}
      className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0b] to-[#0d0d0e]"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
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
            <User className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Quem sou eu</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Olá, eu sou <span className="text-orange-500">Arthur</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Um desenvolvedor apaixonado por criar soluções que fazem diferença
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left - Image/Avatar Area */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative group max-w-sm mx-auto">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500" />
              
              {/* Image Container */}
              <div className="relative bg-gradient-to-br from-[#1a1a1b] to-[#0d0d0e] p-1 rounded-2xl">
                <img 
                  src="/foto.jpeg" 
                  alt="Arthur Petroli"
                  className="w-full aspect-square object-cover rounded-xl"
                />
                
                {/* Overlay Badge */}
                <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-[#1a1a1b] border border-orange-500/30 rounded-lg shadow-xl">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    <span className="text-sm font-mono text-slate-300">Brasil</span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-6 px-3 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-lg backdrop-blur-sm"
              >
                <span className="text-xs font-mono text-orange-400">Full Stack</span>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 -left-4 px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-lg backdrop-blur-sm"
              >
                <span className="text-xs font-mono text-blue-400">Back-end & IA</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Bio */}
            <div className="space-y-4">
              {personalData.bio.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="text-slate-300 text-lg leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-3 gap-4 pt-6"
            >
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="text-center px-2 py-4 sm:p-4 bg-[#1a1a1b]/50 rounded-xl border border-slate-800 hover:border-orange-500/30 transition-colors"
                >
                  <stat.Icon className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                  <div className="text-2xl md:text-3xl font-bold text-slate-100">{stat.value}</div>
                  <div className="text-[11px] sm:text-xs leading-tight text-slate-500 font-mono">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Education & Current */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <div className="flex items-center gap-3 px-4 py-3 bg-[#1a1a1b] rounded-xl border border-slate-800">
                <GraduationCap className="w-5 h-5 text-orange-500" />
                <div>
                  <div className="text-sm text-slate-300 font-medium">{educationData.course}</div>
                  <div className="text-xs text-slate-500">{educationData.institution} · {educationData.detail}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-[#1a1a1b] rounded-xl border border-slate-800">
                <Briefcase className="w-5 h-5 text-green-500" />
                <div>
                  <div className="text-sm text-slate-300 font-medium">{currentRole.role}</div>
                  <div className="text-xs text-slate-500">{currentRole.company} · {currentRole.period}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-[#1a1a1b] rounded-xl border border-slate-800">
                <Languages className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="text-sm text-slate-300 font-medium">Idiomas</div>
                  <div className="text-xs text-slate-500">
                    {languagesData.map((language) => `${language.name} (${language.level})`).join(' · ')}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
