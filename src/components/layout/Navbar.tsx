import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Menu, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useStore } from '../../store/useStore';
import { useScrollProgress } from '../../hooks/useAnimations';

const navItems = [
  { id: 'about', label: '/sobre' },
  { id: 'skills', label: '/skills' },
  { id: 'ia', label: '/ia' },
  { id: 'projects', label: '/projetos' },
  { id: 'experience', label: '/exp' },
  { id: 'contact', label: '/contato' },
];

export function Navbar() {
  const { toggleTerminal } = useStore();
  const scrollProgress = useScrollProgress();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 z-[60] origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 3.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0a0a0b]/90 backdrop-blur-xl border-b border-slate-800/50' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
            className="flex items-center text-orange-500 font-mono text-2xl font-black tracking-tighter hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="opacity-70">&lt;</span>
            <span className="text-3xl -mx-0.5">/</span>
            <div className="flex flex-col leading-none -ml-0.5 mt-1">
              <span className="text-xl leading-[0.8] uppercase">A</span>
              <span className="text-sm ml-2 leading-[0.8] lowercase">p</span>
            </div>
            <span className="opacity-70 ml-1">&gt;</span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-4 py-2 text-sm font-mono text-slate-400 hover:text-orange-500 hover:bg-orange-500/5 rounded-lg transition-all"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Terminal Button */}
            <motion.button
              onClick={toggleTerminal}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-orange-500/10 text-orange-500 rounded-lg font-mono text-sm hover:bg-orange-500/20 transition-colors border border-orange-500/20"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Terminal className="w-4 h-4" />
              <span className="hidden lg:inline">Terminal</span>
            </motion.button>

            {/* Social Icons */}
            <div className="hidden sm:flex items-center gap-2">
              <a
                href="https://github.com/arthurpetroli"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-400 hover:text-orange-500 transition-colors"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/arthur-petroli-351013144/"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-400 hover:text-orange-500 transition-colors"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-orange-500 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ 
            height: mobileMenuOpen ? 'auto' : 0,
            opacity: mobileMenuOpen ? 1 : 0
          }}
          className="md:hidden overflow-hidden bg-[#0a0a0b]/95 backdrop-blur-xl border-b border-slate-800"
        >
          <div className="px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-4 py-3 text-slate-400 hover:text-orange-500 hover:bg-orange-500/5 rounded-lg font-mono transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-4">
              <button
                onClick={() => { toggleTerminal(); setMobileMenuOpen(false); }}
                className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 text-orange-500 rounded-lg font-mono text-sm"
              >
                <Terminal className="w-4 h-4" />
                Terminal
              </button>
              <a
                href="https://github.com/arthurpetroli"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-400"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/arthur-petroli-351013144/"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-400"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.nav>
    </>
  );
}
