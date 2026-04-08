import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalData } from '../../data/content';

export function Footer() {
  return (
    <footer className="relative py-12 px-6 bg-[#0a0a0b] border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center text-orange-500 font-mono text-xl font-black tracking-tighter">
            <span className="opacity-70">&lt;</span>
            <span className="text-2xl -mx-0.5">/</span>
            <div className="flex flex-col leading-none -ml-0.5 mt-0.5">
              <span className="text-lg leading-[0.8] uppercase">A</span>
              <span className="text-xs ml-1.5 leading-[0.8] lowercase">p</span>
            </div>
            <span className="opacity-70 ml-1">&gt;</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-orange-500 transition-colors"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 hover:text-orange-500 transition-colors"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-slate-600 text-sm font-mono">
            © {new Date().getFullYear()} Arthur Petroli. Todos os direitos reservados.
          </p>
        </div>

        {/* Bottom decoration */}
        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-700 text-xs font-mono">
            Desenvolvido com React, Three.js, Framer Motion & muito café ☕
          </p>
        </div>
      </div>
    </footer>
  );
}
