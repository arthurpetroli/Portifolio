import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Send, MapPin, Clock, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalData } from '../../data/content';

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In production, you would send to an API
    const subject = encodeURIComponent(`Contato do Portfolio - ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n${formData.name} (${formData.email})`);
    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
    
    setFormStatus('sent');
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  return (
    <section 
      id="contact" 
      ref={ref}
      className="relative py-32 px-6 bg-[#0d0d0e]"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-t from-orange-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full mb-4">
            <Mail className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-mono text-orange-500">Contato</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
            Vamos <span className="text-orange-500">Conversar?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Estou sempre aberto a novos projetos, colaborações e oportunidades interessantes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Email Card */}
            <div className="p-6 bg-[#1a1a1b] rounded-xl border border-slate-800">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-orange-500/10 rounded-xl">
                  <Mail className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-mono">Email</p>
                  <a 
                    href={`mailto:${personalData.email}`}
                    className="text-lg text-slate-100 hover:text-orange-500 transition-colors"
                  >
                    {personalData.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Availability */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#1a1a1b] rounded-xl border border-slate-800">
                <MapPin className="w-5 h-5 text-orange-500 mb-2" />
                <p className="text-xs text-slate-500 font-mono mb-1">Localização</p>
                <p className="text-slate-200">Brasil</p>
              </div>
              <div className="p-4 bg-[#1a1a1b] rounded-xl border border-slate-800">
                <Clock className="w-5 h-5 text-green-500 mb-2" />
                <p className="text-xs text-slate-500 font-mono mb-1">Disponibilidade</p>
                <p className="text-green-400">Disponível</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <motion.a
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-3 p-4 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-all group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaGithub className="w-6 h-6 text-slate-400 group-hover:text-orange-500 transition-colors" />
                <span className="text-slate-300 group-hover:text-orange-500 transition-colors">GitHub</span>
              </motion.a>
              <motion.a
                href={personalData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-3 p-4 bg-[#1a1a1b] rounded-xl border border-slate-800 hover:border-orange-500/30 transition-all group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaLinkedin className="w-6 h-6 text-slate-400 group-hover:text-orange-500 transition-colors" />
                <span className="text-slate-300 group-hover:text-orange-500 transition-colors">LinkedIn</span>
              </motion.a>
            </div>

            {/* Quick Message */}
            <div className="p-6 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-xl border border-orange-500/20">
              <p className="text-slate-300 leading-relaxed">
                "Estou em busca de oportunidades em desenvolvimento de software com IA generativa e agentes.
                Se você tem um projeto ou uma vaga em que back-end sólido e IA se encontram, vamos conversar!"
              </p>
              <p className="text-orange-500 font-mono text-sm mt-4">— Arthur Petroli</p>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-slate-400 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#1a1a1b] border border-slate-800 rounded-xl text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-orange-500/50 transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-mono text-slate-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#1a1a1b] border border-slate-800 rounded-xl text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-orange-500/50 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-mono text-slate-400 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-[#1a1a1b] border border-slate-800 rounded-xl text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-orange-500/50 transition-colors resize-none"
                  placeholder="Conte-me sobre seu projeto..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={formStatus !== 'idle'}
                className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold transition-all ${
                  formStatus === 'sent'
                    ? 'bg-green-500 text-black'
                    : 'bg-orange-500 text-black hover:bg-orange-400'
                } disabled:opacity-70`}
                whileHover={formStatus === 'idle' ? { scale: 1.01 } : {}}
                whileTap={formStatus === 'idle' ? { scale: 0.99 } : {}}
              >
                {formStatus === 'idle' && (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Mensagem
                  </>
                )}
                {formStatus === 'sending' && (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                    />
                    Enviando...
                  </>
                )}
                {formStatus === 'sent' && (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Mensagem Enviada!
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
