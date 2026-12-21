import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Bot,
  BrainCircuit,
  Sparkles,
  MessagesSquare,
  Workflow,
  GraduationCap,
  Cuboid,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { aiFocusData, aiCertifications } from '../../data/content';

type IconComponent = React.ComponentType<{ className?: string }>;

const iconMap: Record<string, IconComponent> = {
  sparkles: Sparkles,
  brain: BrainCircuit,
  chat: MessagesSquare,
  bot: Bot,
  workflow: Workflow,
  graduation: GraduationCap,
  cube: Cuboid,
};

export function AiFocusSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="ia"
      ref={ref}
      className="relative py-32 px-6 bg-gradient-to-b from-[#0d0d0e] to-[#0a0a0b]"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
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
            <Bot className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">IA & Agentes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Laboratório de <span className="text-orange-500">IA</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Onde aplico e estudo IA generativa: de agentes em projetos reais às ferramentas que estou explorando agora
          </p>
        </motion.div>

        {/* Studying now */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
            </span>
            <h3 className="text-sm font-mono text-orange-500 uppercase tracking-wider">Em estudo agora</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiFocusData.studying.map((item, index) => {
              const Icon = iconMap[item.icon] ?? Sparkles;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="group"
                >
                  <div className="h-full p-6 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-all hover:-translate-y-1">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 flex items-center justify-center bg-orange-500/10 rounded-xl group-hover:bg-orange-500/20 transition-colors">
                        <Icon className="w-6 h-6 text-orange-500" />
                      </div>
                      <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono rounded">
                        EM ESTUDO
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-orange-500 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>

                    {item.topics && item.topics.length > 0 && (
                      <div className="mt-4">
                        <p className="text-xs font-mono text-slate-500 mb-2">Estudando agora:</p>
                        <div className="flex flex-wrap gap-2">
                          {item.topics.map((topic) => (
                            <span
                              key={topic}
                              className="px-2 py-1 bg-[#0d0d0e] rounded text-xs font-mono text-slate-400"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* In practice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex h-2 w-2 rounded-full bg-green-500" />
            <h3 className="text-sm font-mono text-green-400 uppercase tracking-wider">Na prática</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiFocusData.practice.map((item, index) => {
              const Icon = iconMap[item.icon] ?? Sparkles;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                >
                  <div className="h-full flex flex-col p-6 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-colors">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-orange-500/10 rounded-xl">
                        <Icon className="w-6 h-6 text-orange-500" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-lg font-bold text-slate-100 leading-snug">{item.title}</h4>
                        <p className="text-xs font-mono text-orange-500">{item.context}</p>
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.description}</p>

                    <div className="mt-auto flex flex-wrap items-center gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-[#0d0d0e] rounded text-xs font-mono text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.link && (
                        <a
                          href={item.link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-auto inline-flex items-center gap-1 text-xs font-mono text-orange-500 hover:text-orange-400 transition-colors"
                        >
                          {item.link.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* AI certifications */}
        {aiCertifications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-12 p-6 bg-[#1a1a1b]/60 border border-slate-800 rounded-xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 text-orange-500" />
              <h3 className="text-sm font-mono text-slate-400">Certificações em IA</h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {aiCertifications.map((cert) => (
                <li key={`${cert.name}-${cert.date}`} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-orange-500" />
                  <span>
                    <span className="text-slate-200">{cert.name}</span>
                    <span className="block text-xs font-mono text-slate-500">
                      {cert.issuer} · {cert.date}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}
