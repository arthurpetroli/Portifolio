import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Rocket, ExternalLink, Star, Users, Zap, ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../../data/content';

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const featuredProject = projectsData.find(p => p.featured);
  const otherProjects = projectsData.filter(p => !p.featured);

  return (
    <section 
      id="projects" 
      ref={ref}
      className="relative py-32 px-6 bg-gradient-to-b from-[#0d0d0e] to-[#0a0a0b]"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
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
            <Rocket className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Projetos</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Missões <span className="text-orange-500">Concluídas</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Soluções que construí para resolver problemas reais
          </p>
        </motion.div>

        {/* Featured Project */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="group relative p-1 rounded-2xl bg-gradient-to-r from-orange-500/50 via-amber-500/50 to-orange-500/50">
              <div className="relative p-8 md:p-12 bg-[#0d0d0e] rounded-xl overflow-hidden">
                {/* Featured Badge */}
                <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-full">
                  <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                  <span className="text-xs font-mono text-orange-500">Destaque</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Content */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">
                        {featuredProject.title}
                      </h3>
                      <p className="text-orange-500 font-mono">{featuredProject.subtitle}</p>
                    </div>

                    <p className="text-slate-300 text-lg leading-relaxed">
                      {featuredProject.description}
                    </p>

                    {/* Problem/Solution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <p className="text-xs font-mono text-red-400 mb-1">PROBLEMA</p>
                        <p className="text-sm text-slate-300">{featuredProject.problem}</p>
                      </div>
                      <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <p className="text-xs font-mono text-green-400 mb-1">SOLUÇÃO</p>
                        <p className="text-sm text-slate-300">{featuredProject.solution}</p>
                      </div>
                    </div>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.stack.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1.5 bg-[#1a1a1b] border border-slate-800 rounded-lg text-sm font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4">
                      {featuredProject.demo && (
                        <motion.a
                          href={featuredProject.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-black font-bold rounded-xl hover:bg-orange-400 transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <ExternalLink className="w-4 h-4" />
                          Ver Demo
                        </motion.a>
                      )}
                      {featuredProject.github && (
                        <motion.a
                          href={featuredProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1b] text-slate-300 font-bold rounded-xl border border-slate-800 hover:border-orange-500/30 transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <FaGithub className="w-4 h-4" />
                          Código
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Preview/Metrics */}
                  <div className="space-y-6">
                    {/* Fake Terminal Preview */}
                    <div className="bg-[#1a1a1b] rounded-xl border border-slate-800 overflow-hidden">
                      <div className="flex items-center gap-2 px-4 py-3 bg-[#141415] border-b border-slate-800">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-red-500/80" />
                          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                          <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <span className="text-xs font-mono text-slate-500 ml-2">{featuredProject.title.toLowerCase()}.py</span>
                      </div>
                      <div className="p-4 font-mono text-sm space-y-2">
                        <p className="text-slate-500"># API Response Example</p>
                        <p><span className="text-purple-400">from</span> <span className="text-blue-400">fastapi</span> <span className="text-purple-400">import</span> FastAPI</p>
                        <p><span className="text-purple-400">from</span> <span className="text-blue-400">openai</span> <span className="text-purple-400">import</span> OpenAI</p>
                        <p></p>
                        <p><span className="text-blue-400">app</span> = FastAPI()</p>
                        <p></p>
                        <p><span className="text-yellow-400">@app.post</span>(<span className="text-green-400">"/generate"</span>)</p>
                        <p><span className="text-purple-400">async def</span> <span className="text-blue-400">generate_content</span>():</p>
                        <p className="text-slate-500">    # AI-powered content...</p>
                      </div>
                    </div>

                    {/* Metrics */}
                    {featuredProject.metrics && (
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-[#1a1a1b] rounded-xl border border-slate-800">
                          <Zap className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                          <div className="text-xl font-bold text-slate-100">{featuredProject.metrics.requests}</div>
                          <div className="text-xs text-slate-500">Requests</div>
                        </div>
                        <div className="text-center p-4 bg-[#1a1a1b] rounded-xl border border-slate-800">
                          <div className="w-5 h-5 rounded-full bg-green-500 mx-auto mb-2 flex items-center justify-center text-xs">✓</div>
                          <div className="text-xl font-bold text-slate-100">{featuredProject.metrics.uptime}</div>
                          <div className="text-xs text-slate-500">Uptime</div>
                        </div>
                        <div className="text-center p-4 bg-[#1a1a1b] rounded-xl border border-slate-800">
                          <Users className="w-5 h-5 text-blue-500 mx-auto mb-2" />
                          <div className="text-xl font-bold text-slate-100">{featuredProject.metrics.users}</div>
                          <div className="text-xs text-slate-500">Usuários</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              className="group"
            >
              <div 
                className="h-full p-6 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-all cursor-pointer"
                onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-500 font-mono">{project.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 text-slate-400 hover:text-orange-500 transition-colors"
                      >
                        <FaGithub className="w-5 h-5" />
                      </a>
                    )}
                    {project.demo && (
                      <a 
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 text-slate-400 hover:text-orange-500 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Expanded Content */}
                <AnimatePresence>
                  {selectedProject === project.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-slate-800 space-y-3">
                        <div className="flex items-start gap-2">
                          <span className="text-xs font-mono text-red-400 shrink-0">PROBLEMA:</span>
                          <span className="text-xs text-slate-400">{project.problem}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-xs font-mono text-green-400 shrink-0">SOLUÇÃO:</span>
                          <span className="text-xs text-slate-400">{project.solution}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-xs font-mono text-orange-400 shrink-0">IMPACTO:</span>
                          <span className="text-xs text-slate-400">{project.impact}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Stack & Expand */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span 
                        key={tech}
                        className="px-2 py-1 bg-[#0d0d0e] rounded text-xs font-mono text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="px-2 py-1 text-xs font-mono text-slate-500">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                  <motion.div
                    animate={{ rotate: selectedProject === project.id ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
