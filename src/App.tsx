import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Terminal,
  Server,
  ExternalLink,
  ChevronDown,
  Cpu,
  Mail
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { 
  SiPython, SiJavascript, SiReact, SiTailwindcss, 
  SiDjango, SiFastapi, SiPostgresql, SiGit, 
  SiDocker, SiLinux, SiCplusplus, SiTypescript 
} from 'react-icons/si';

export default function App() {
  const skills = [
    { name: 'Python', icon: SiPython },
    { name: 'JavaScript', icon: SiJavascript },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'React', icon: SiReact },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'Django', icon: SiDjango },
    { name: 'FastAPI', icon: SiFastapi },
    { name: 'PostgreSQL', icon: SiPostgresql },
    { name: 'Git', icon: SiGit },
    { name: 'Docker', icon: SiDocker },
    { name: 'Linux', icon: SiLinux },
    { name: 'C/C++', icon: SiCplusplus },
  ];

  return (
    <div className="min-h-screen bg-[#141416] text-slate-300 selection:bg-orange-500/30 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#141416]/90 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo like </Ap> */}
          <div className="flex items-center text-orange-500 font-mono text-2xl font-black tracking-tighter">
            <span className="opacity-70">&lt;</span>
            <span className="text-3xl -mx-0.5">/</span>
            <div className="flex flex-col leading-none -ml-0.5 mt-1">
              <span className="text-xl leading-[0.8] uppercase">A</span>
              <span className="text-sm ml-2 leading-[0.8] lowercase">p</span>
            </div>
            <span className="opacity-70 ml-1">&gt;</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400 font-mono">
            <a href="#about" className="hover:text-orange-500 transition-colors">/sobre</a>
            <a href="#experience" className="hover:text-orange-500 transition-colors">/experiência</a>
            <a href="#projects" className="hover:text-orange-500 transition-colors">/projetos</a>
            <a href="#skills" className="hover:text-orange-500 transition-colors">/habilidades</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/arthurpetroli" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-orange-500 transition-colors">
              <FaGithub className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/arthur-petroli-351013144" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-orange-500 transition-colors">
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-orange-500 font-mono mb-4 text-lg">Olá, meu nome é</p>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-4 text-slate-100">
              Arthur Petroli.
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-500 mb-8 tracking-tight">
              Eu construo soluções para a web.
            </h2>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
              Sou um desenvolvedor de software apaixonado por criar experiências digitais fluidas e resolver problemas complexos com código limpo. Meu foco atual é construir aplicações robustas, eficientes e centradas no usuário.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 font-mono">
              <a href="#projects" className="w-full sm:w-auto px-8 py-3.5 bg-orange-500 text-black font-bold rounded-lg hover:bg-orange-400 transition-colors flex items-center justify-center gap-2">
                Ver Projetos
                <ChevronDown className="w-4 h-4" />
              </a>
              <a href="#connect" className="w-full sm:w-auto px-8 py-3.5 bg-transparent text-orange-500 font-bold rounded-lg border border-orange-500/50 hover:bg-orange-500/10 transition-colors flex items-center justify-center gap-2">
                Entrar em contato
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content (About, Exp) */}
      <section className="py-24 px-6 bg-[#1a1a1d]" id="about">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="md:col-span-1">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-slate-200 font-mono">
                <Terminal className="text-orange-500 w-6 h-6" />
                /sobre
              </h2>

              <div className="mb-8 relative group max-w-sm mx-auto md:mx-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <img src="/foto.jpeg" alt="Arthur Petroli" className="relative w-full aspect-square object-cover rounded-2xl border border-slate-700/50 shadow-xl" />
              </div>

              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  Sou estudante de Engenharia de Computação na <strong>UTFPR</strong>, movido pela curiosidade de entender como as coisas funcionam por baixo dos panos e criar ferramentas que facilitem o dia a dia.
                </p>
                <p>
                  Minha trajetória passa pelo desenvolvimento <strong>Back-end e Full Stack</strong> (com Python, React e APIs REST), criando arquiteturas sólidas, escaláveis e interfaces responsivas em equipes ágeis.
                </p>
              </div>
            </div>

            <div className="md:col-span-2" id="experience">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-slate-200 font-mono">
                <Server className="text-orange-500 w-6 h-6" />
                /experiência
              </h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-slate-800">
                
                {/* Exp 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-orange-500/30 bg-[#1a1a1d] text-orange-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-[#222226] border border-slate-800 hover:border-orange-500/50 transition-colors shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h3 className="font-bold text-slate-200 text-lg">NEES</h3>
                      <time className="text-sm text-orange-500 font-mono mt-1 md:mt-0">Jan 2026 - Atual</time>
                    </div>
                    <div className="text-sm text-slate-400 mb-4 font-medium">Desenvolvedor Back-end (Remoto)</div>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                      <li>Desenvolvimento back-end de sistema de gestão escolar com Django e FastAPI.</li>
                      <li>Implementação de regras de negócio consistentes e modelagem de endpoints REST.</li>
                      <li>Gerenciamento de tarefas assíncronas e filas complexas utilizando Celery.</li>
                    </ul>
                  </div>
                </div>

                {/* Exp 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-[#1a1a1d] text-slate-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:text-orange-500 group-hover:border-orange-500/30 transition-colors">
                    <Database className="w-5 h-5" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-[#222226] border border-slate-800 hover:border-orange-500/50 transition-colors shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h3 className="font-bold text-slate-200 text-lg">Therion (Empresa Júnior)</h3>
                      <time className="text-sm text-slate-500 font-mono mt-1 md:mt-0">2025 - Atual</time>
                    </div>
                    <div className="text-sm text-slate-400 mb-4 font-medium">Membro de Projetos</div>
                    <ul className="text-sm text-slate-400 space-y-2 list-disc list-inside">
                      <li>Desenvolvimento de integrações e APIs para projetos de software inovadores.</li>
                      <li>Cultura de metodologias ágeis (Scrum/Kanban) e versionamento colaborativo.</li>
                      <li>Criação de esteiras CI/CD via GitHub Actions e revisão de código.</li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 px-6 relative bg-[#141416]" id="projects">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-4 text-slate-200 font-mono">/projetos</h2>
            <div className="w-20 h-1 bg-orange-500 mb-6 rounded-full"></div>
            <p className="text-slate-400 max-w-xl">
              Algumas das soluções que construí unindo engenharia de software e análise de dados para resolver problemas reais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Main Project */}
            <div className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-[#1a1a1d] md:col-span-2 hover:border-orange-500/30 transition-colors">
              <div className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center relative z-10">
                <div className="flex-1 space-y-6">
                  <div className="inline-flex items-center font-mono text-orange-500 text-sm">
                    Projeto em Destaque
                  </div>
                  <h3 className="text-3xl font-bold text-slate-200 hover:text-orange-500 transition-colors">
                    <a href="https://edu-ai-drab.vercel.app/" target="_blank" rel="noreferrer">EduAI</a>
                  </h3>
                  <p className="text-slate-400 text-lg">
                    API REST desenvolvida em FastAPI com arquitetura robusta organizada em camadas (models, schemas, crud). Integra exportação de conteúdo dinâmico (DOCX/PDF) garantindo confiabilidade e performance.
                  </p>
                  <div className="flex flex-wrap gap-3 font-mono text-sm text-slate-300">
                    <span className="bg-[#222226] px-3 py-1 rounded-md border border-slate-800">FastAPI</span>
                    <span className="bg-[#222226] px-3 py-1 rounded-md border border-slate-800">Python</span>
                    <span className="bg-[#222226] px-3 py-1 rounded-md border border-slate-800">CI/CD</span>
                  </div>
                  <div className="pt-4 flex gap-4 font-mono">
                    <a href="https://edu-ai-drab.vercel.app/" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-orange-500 transition-colors flex items-center gap-2 font-medium">
                      <ExternalLink className="w-5 h-5" /> Demo Live
                    </a>
                  </div>
                </div>
                <div className="w-full md:w-[45%] aspect-video rounded-xl bg-[#222226] flex items-center justify-center border border-slate-800 relative overflow-hidden group-hover:border-orange-500/20 transition-colors">
                   <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-transparent"></div>
                   {/* Abstract Terminal Representation */}
                   <div className="w-3/4 h-3/4 bg-[#141416] rounded-lg border border-slate-800 p-4 flex flex-col shadow-2xl relative z-10">
                    <div className="flex gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="w-1/3 h-2 bg-orange-500/40 rounded" />
                      <div className="w-3/4 h-2 bg-slate-700 rounded" />
                      <div className="w-2/3 h-2 bg-slate-700 rounded" />
                      <div className="w-5/6 h-2 bg-slate-700 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Projects */}
            <div className="rounded-2xl p-8 border border-slate-800 bg-[#1a1a1d] hover:border-orange-500/30 transition-colors flex flex-col h-full group">
              <div className="flex justify-between items-center mb-6">
                <Database className="w-8 h-8 text-orange-500" />
                <a href="https://github.com/arthurpetroli/IABolsa" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-orange-500 transition-colors">
                  <FaGithub className="w-6 h-6" />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-slate-200 mb-3 group-hover:text-orange-500 transition-colors">
                Previsão de Ações (LSTM)
              </h3>
              <p className="text-slate-400 mb-6 flex-1">
                Modelo focado em séries temporais para a bolsa de valores. Construí um pipeline reprodutível incluindo limpeza de dados, normalização e avaliação de métricas precisas.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-xs text-slate-400">
                <span>Python</span>
                <span>•</span>
                <span>TensorFlow</span>
                <span>•</span>
                <span>Pandas</span>
              </div>
            </div>

            <div className="rounded-2xl p-8 border border-slate-800 bg-[#1a1a1d] hover:border-orange-500/30 transition-colors flex flex-col h-full group">
              <div className="flex justify-between items-center mb-6">
                <Cpu className="w-8 h-8 text-orange-500" />
                <a href="https://github.com/arthurpetroli/Processador" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-orange-500 transition-colors">
                  <FaGithub className="w-6 h-6" />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-slate-200 mb-3 group-hover:text-orange-500 transition-colors">
                Processador VHDL 10-bit
              </h3>
              <p className="text-slate-400 mb-6 flex-1">
                Implementação de arquitetura digital modular com validação estrita via simulação (testbench) e síntese utilizando o Intel Quartus Prime para hardware.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-xs text-slate-400">
                <span>VHDL</span>
                <span>•</span>
                <span>FPGA</span>
                <span>•</span>
                <span>Quartus</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 px-6 bg-[#1a1a1d]" id="skills">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-slate-200 font-mono">/habilidades</h2>
          <p className="text-slate-400 mb-16 max-w-2xl mx-auto">
            Essas são as tecnologias com as quais trabalho diariamente para entregar soluções robustas e performáticas.
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map(skill => (
              <div key={skill.name} className="group p-6 rounded-2xl bg-[#222226] border border-slate-800 hover:border-orange-500/50 hover:-translate-y-1 transition-all cursor-default flex flex-col items-center gap-4">
                <skill.icon className="w-10 h-10 text-slate-400 group-hover:text-orange-500 transition-colors" />
                <span className="font-mono text-sm text-slate-300 group-hover:text-orange-500 transition-colors">{skill.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap justify-center gap-4 text-sm text-slate-500 font-mono">
            <span className="bg-[#141416] px-4 py-2 rounded-full border border-slate-800">Cisco CCNA / Cybersecurity</span>
            <span className="bg-[#141416] px-4 py-2 rounded-full border border-slate-800">Scrum / Metodologias Ágeis</span>
            <span className="bg-[#141416] px-4 py-2 rounded-full border border-slate-800">Docker & React (OneBitCode)</span>
          </div>
        </div>
      </section>

      {/* Connect / Contact Section */}
      <section className="py-32 px-6 bg-[#141416]" id="connect">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
          
          {/* Header styled like screenshot */}
          <div className="flex items-center gap-6 mb-4 w-full">
            <div className="h-px bg-slate-800 flex-1"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-200 tracking-tight">
              Conecte-se <span className="text-orange-500">comigo</span>
            </h2>
            <div className="h-px bg-slate-800 flex-1"></div>
          </div>
          
          <p className="text-slate-400 font-mono mb-16 text-sm md:text-base">
            Para quem deseja entrar em contato comigo
          </p>
          
          <a 
            href="mailto:arthurpetroli@gmail.com" 
            className="text-2xl md:text-4xl font-mono text-orange-500 hover:text-orange-400 transition-colors mb-24 font-semibold"
          >
            arthurpetroli@gmail.com
          </a>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a href="https://github.com/arthurpetroli" target="_blank" rel="noreferrer" className="w-20 h-20 bg-[#1a1a1d] rounded-[2rem] flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-[#1a1a1d] hover:-translate-y-2 transition-all duration-300 shadow-xl border border-slate-800">
              <FaGithub className="w-8 h-8" />
            </a>
            <a href="https://linkedin.com/in/arthur-petroli-351013144" target="_blank" rel="noreferrer" className="w-20 h-20 bg-[#1a1a1d] rounded-[2rem] flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-[#1a1a1d] hover:-translate-y-2 transition-all duration-300 shadow-xl border border-slate-800">
              <FaLinkedin className="w-8 h-8" />
            </a>
            <a href="mailto:arthurpetroli@gmail.com" className="w-20 h-20 bg-[#1a1a1d] rounded-[2rem] flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-[#1a1a1d] hover:-translate-y-2 transition-all duration-300 shadow-xl border border-slate-800">
              <Mail className="w-8 h-8" />
            </a>
            <a href="#" className="w-20 h-20 bg-[#1a1a1d] rounded-[2rem] flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-[#1a1a1d] hover:-translate-y-2 transition-all duration-300 shadow-xl border border-slate-800 opacity-50 cursor-not-allowed" title="Em breve">
               <FaInstagram className="w-8 h-8" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#141416] text-center text-slate-600 font-mono text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} Desenvolvido por Arthur Petroli.</p>
      </footer>
    </div>
  );
}