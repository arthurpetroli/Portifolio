import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, Minimize2, Maximize2 } from 'lucide-react';
import { terminalCommands } from '../../data/content';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
}

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InteractiveTerminal({ isOpen, onClose }: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', content: '╔══════════════════════════════════════════════════════════════╗' },
    { type: 'system', content: '║  NEXUS STATION TERMINAL v1.0                                 ║' },
    { type: 'system', content: '║  Sistema inicializado com sucesso.                           ║' },
    { type: 'system', content: '║  Digite "help" para ver comandos disponíveis.                ║' },
    { type: 'system', content: '╚══════════════════════════════════════════════════════════════╝' },
    { type: 'output', content: '' },
  ]);
  const [input, setInput] = useState('');
  const [isMaximized, setIsMaximized] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const executeCommand = useCallback((cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    if (trimmedCmd === '') return;
    
    setLines(prev => [...prev, { type: 'input', content: `visitor@nexus-station ~ $ ${cmd}` }]);
    setHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);

    if (trimmedCmd === 'clear') {
      setLines([{ type: 'system', content: 'Terminal limpo.' }]);
      return;
    }

    const command = terminalCommands[trimmedCmd];
    
    if (command) {
      const output = Array.isArray(command.output) ? command.output : [command.output];
      output.forEach(line => {
        setLines(prev => [...prev, { type: 'output', content: line }]);
      });
    } else {
      setLines(prev => [
        ...prev,
        { type: 'error', content: `Comando não reconhecido: "${cmd}"` },
        { type: 'output', content: 'Digite "help" para ver comandos disponíveis.' }
      ]);
    }
    
    setLines(prev => [...prev, { type: 'output', content: '' }]);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0 && historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const commands = Object.keys(terminalCommands);
      const matches = commands.filter(c => c.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  };

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className={`fixed z-50 ${
            isMaximized 
              ? 'inset-4' 
              : 'bottom-4 right-4 w-[600px] h-[400px] max-w-[calc(100vw-2rem)]'
          }`}
        >
          <div className="relative w-full h-full bg-[#0a0a0b]/95 backdrop-blur-xl rounded-xl border border-orange-500/20 shadow-2xl shadow-orange-500/10 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#1a1a1b] border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <button
                    onClick={onClose}
                    className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
                  />
                  <button
                    onClick={() => setIsMaximized(false)}
                    className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors"
                  />
                  <button
                    onClick={() => setIsMaximized(!isMaximized)}
                    className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"
                  />
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm font-mono">
                  <Terminal className="w-4 h-4 text-orange-500" />
                  <span>visitor@nexus-station</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Output */}
            <div 
              ref={terminalRef}
              className="flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed"
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={`whitespace-pre-wrap ${
                    line.type === 'input' 
                      ? 'text-green-400' 
                      : line.type === 'error' 
                        ? 'text-red-400' 
                        : line.type === 'system'
                          ? 'text-orange-500'
                          : 'text-slate-300'
                  }`}
                >
                  {line.content}
                </div>
              ))}
              
              {/* Input Line */}
              <div className="flex items-center text-green-400">
                <span className="mr-2">visitor@nexus-station ~ $</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent outline-none text-slate-100 caret-orange-500"
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 bg-[#1a1a1b] border-t border-slate-800 text-xs text-slate-500 font-mono flex items-center justify-between">
              <span>Tab: autocomplete | ↑↓: histórico</span>
              <span className="text-orange-500/50">NEXUS TERMINAL</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
