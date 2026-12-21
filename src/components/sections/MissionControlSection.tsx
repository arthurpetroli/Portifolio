import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, HardDrive, Wifi, Clock, BarChart3, TrendingUp, GitBranch, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { fetchGitHubStats, type FormattedActivity, type GitHubStats } from '../../utils/github';
import { projectsData } from '../../data/content';

interface MetricCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
  color: string;
  animate?: boolean;
  loading?: boolean;
}

function MetricCard({ label, value, icon, trend, color, animate, loading }: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState('0');
  
  useEffect(() => {
    if (loading) {
      setDisplayValue('...');
      return;
    }
    
    if (!animate) {
      setDisplayValue(value);
      return;
    }
    
    const numericValue = parseInt(value.replace(/\D/g, ''));
    if (isNaN(numericValue)) {
      setDisplayValue(value);
      return;
    }
    
    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current).toString() + (value.includes('%') ? '%' : value.includes('k') ? 'k' : ''));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [value, animate, loading]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-4 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg`} style={{ backgroundColor: `${color}20` }}>
          {icon}
        </div>
        {trend && (
          <span className="flex items-center gap-1 text-xs text-green-400">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
      <p className={`text-2xl font-bold text-slate-100 ${loading ? 'animate-pulse' : ''}`}>{displayValue}</p>
      <p className="text-xs text-slate-500 font-mono mt-1">{label}</p>
    </motion.div>
  );
}

function ActivityBar({ percentage, color }: { percentage: number; color: string }) {
  return (
    <div className="h-8 flex items-end gap-px">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${Math.random() * percentage}%` }}
          transition={{ 
            duration: 0.5, 
            delay: i * 0.02,
            repeat: Infinity,
            repeatType: 'reverse',
            repeatDelay: Math.random() * 2
          }}
          className="flex-1 rounded-t"
          style={{ backgroundColor: i / 20 < percentage / 100 ? color : '#1e293b', minHeight: '4px' }}
        />
      ))}
    </div>
  );
}

function getActivityIcon(type: FormattedActivity['type']) {
  switch (type) {
    case 'push':
      return <GitBranch className="w-3 h-3 text-green-400" />;
    case 'create':
      return <div className="w-3 h-3 rounded-full bg-blue-400" />;
    case 'pr':
      return <div className="w-3 h-3 rounded-full bg-purple-400" />;
    default:
      return <div className="w-3 h-3 rounded-full bg-orange-500" />;
  }
}

export function MissionControlSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [githubStats, setGithubStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadGitHubData() {
      try {
        const stats = await fetchGitHubStats();
        setGithubStats(stats);
      } catch (error) {
        console.error('Failed to fetch GitHub stats:', error);
      } finally {
        setLoading(false);
      }
    }

    if (isInView) {
      loadGitHubData();
    }
  }, [isInView]);

  const metrics = [
    { 
      label: 'Repositórios', 
      value: githubStats?.totalRepos?.toString() || '0', 
      icon: <FaGithub className="w-5 h-5 text-orange-500" />, 
      color: '#f97316',
      loading 
    },
    { 
      label: 'Commits recentes', 
      value: githubStats?.totalCommits?.toString() || '0', 
      icon: <Activity className="w-5 h-5 text-blue-500" />, 
      color: '#3b82f6',
      loading 
    },
    { 
      label: 'Projetos no portfólio',
      value: projectsData.length.toString(),
      icon: <HardDrive className="w-5 h-5 text-green-500" />, 
      color: '#10b981' 
    },
    { 
      label: 'Stars', 
      value: githubStats?.totalStars?.toString() || '0', 
      icon: <Wifi className="w-5 h-5 text-purple-500" />, 
      color: '#8b5cf6',
      loading 
    },
  ];

  const skills = [
    { name: 'Python', level: 90, color: '#3b82f6' },
    { name: 'React', level: 85, color: '#06b6d4' },
    { name: 'FastAPI', level: 85, color: '#10b981' },
    { name: 'TypeScript', level: 80, color: '#3178c6' },
  ];

  return (
    <section 
      ref={ref}
      className="relative py-32 px-6 bg-gradient-to-b from-[#0d0d0e] to-[#0a0a0b]"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249,115,22,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249,115,22,0.3) 1px, transparent 1px)
            `,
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
            <BarChart3 className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Mission Control</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Painel de <span className="text-orange-500">Controle</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Métricas em tempo real das minhas atividades no GitHub
          </p>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <MetricCard {...metric} animate={isInView} />
                </motion.div>
              ))}
            </div>

            {/* Activity Graph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-slate-200 font-semibold">Atividade de Código</h3>
                <span className="text-xs text-slate-500 font-mono">Simulação visual</span>
              </div>
              <ActivityBar percentage={75} color="#f97316" />
              <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">
                <span>Início do mês</span>
                <span>Hoje</span>
              </div>
            </motion.div>

            {/* Tech Proficiency */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800"
            >
              <h3 className="text-slate-200 font-semibold mb-4">Proficiência Técnica</h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-slate-300">{skill.name}</span>
                      <span className="text-sm text-slate-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Languages from GitHub */}
            {githubStats?.topLanguages && githubStats.topLanguages.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800"
              >
                <h3 className="text-slate-200 font-semibold mb-4">Linguagens no GitHub</h3>
                <div className="flex flex-wrap gap-3">
                  {githubStats.topLanguages.map((lang) => (
                    <div 
                      key={lang.name}
                      className="flex items-center gap-2 px-3 py-2 bg-[#0d0d0e] rounded-lg border border-slate-800"
                    >
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <span className="text-sm text-slate-300">{lang.name}</span>
                      <span className="text-xs text-slate-500">({lang.count})</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column - Status */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* System Status */}
            <div className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-mono text-green-400">Sistema Online</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-slate-500" />
                <span className="text-2xl font-mono text-slate-200">
                  {currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {currentTime.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="p-6 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-xl border border-orange-500/20">
              <h3 className="text-slate-200 font-semibold mb-4">Status do Dev</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Café consumido</span>
                  <span className="text-sm text-orange-400">☕ 3 xícaras</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Modo atual</span>
                  <span className="text-sm text-green-400">Codando 💻</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm text-slate-400 shrink-0">Estudando</span>
                  <span className="text-sm text-purple-400 text-right">IA, Claude, ChatGPT & agentes 🤖</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Humor</span>
                  <span className="text-sm text-blue-400">Produtivo 🚀</span>
                </div>
              </div>
            </div>

            {/* GitHub Activity - Real Data */}
            <div className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-slate-200 font-semibold flex items-center gap-2">
                  <FaGithub className="w-4 h-4" />
                  Atividade GitHub
                </h3>
                <a 
                  href="https://github.com/arthurpetroli" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-xs text-orange-500 hover:text-orange-400 flex items-center gap-1"
                >
                  Ver perfil <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3 animate-pulse">
                      <div className="w-2 h-2 rounded-full bg-slate-700" />
                      <div className="flex-1 h-4 bg-slate-800 rounded" />
                      <div className="w-16 h-3 bg-slate-800 rounded" />
                    </div>
                  ))}
                </div>
              ) : githubStats?.recentActivity && githubStats.recentActivity.length > 0 ? (
                <div className="space-y-3">
                  {githubStats.recentActivity.slice(0, 5).map((activity, i) => (
                    <a 
                      key={i} 
                      href={activity.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-sm group hover:bg-slate-800/50 -mx-2 px-2 py-1 rounded transition-colors"
                    >
                      {getActivityIcon(activity.type)}
                      <div className="flex-1 min-w-0">
                        <span className="text-slate-300 group-hover:text-orange-400 transition-colors">
                          {activity.action}
                        </span>
                        <span className="text-slate-500"> • {activity.repo}</span>
                      </div>
                      <span className="text-xs text-slate-600 shrink-0">{activity.time}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">Nenhuma atividade recente</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
