import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '../../data/content';

export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section 
      id="experience" 
      ref={ref}
      className="relative py-32 px-6 bg-[#0a0a0b]"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-4">
            <Briefcase className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Experiência</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Minha <span className="text-orange-500">Jornada</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Experiências que moldaram minha carreira como desenvolvedor
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/50 via-orange-500/20 to-transparent" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 mt-8 md:mt-0 md:top-1/2 md:-translate-y-1/2">
                  <div className={`w-full h-full rounded-full ${exp.current ? 'bg-green-500' : 'bg-orange-500'} shadow-lg ${exp.current ? 'shadow-green-500/50' : 'shadow-orange-500/50'}`}>
                    {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-50" />
                    )}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-colors">
                    {/* Header */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      {exp.current && (
                        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs font-mono rounded">
                          ATUAL
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                        <MapPin className="w-3 h-3" />
                        {exp.type}
                      </span>
                    </div>

                    {/* Company & Role */}
                    <h3 className="text-xl font-bold text-slate-100 mb-1">{exp.company}</h3>
                    {exp.org && (
                      <p className="text-xs text-slate-500 font-mono mb-1">{exp.org}</p>
                    )}
                    <p className="text-orange-500 font-mono text-sm mb-4">{exp.role}</p>

                    {/* Description */}
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="text-orange-500 mt-1">▸</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    {exp.stack.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-[#0d0d0e] rounded text-xs font-mono text-slate-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
