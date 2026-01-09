
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { Message } from '../types';

const CodeHub: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Bienvenido al Laboratorio Code de Water. Soy experto en Python, Java, C++, JavaScript y arquitectura de software. ¿Qué estamos construyendo hoy?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, loading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      const response = await geminiService.chat(history, input, true);
      setMessages(prev => [...prev, { role: 'model', text: response || '', timestamp: new Date() }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: 'Error en el compilador cuántico. Reintenta.', timestamp: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] rounded-[48px] overflow-hidden glass-card">
      <div className="bg-slate-900 p-6 flex items-center justify-between text-white border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center">
            <i className="fas fa-terminal"></i>
          </div>
          <div>
            <h3 className="font-bold">Water Code v3.0</h3>
            <p className="text-[10px] text-sky-400 font-mono tracking-widest uppercase">System Online // High Priority</p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-950 font-mono">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] p-6 rounded-3xl ${
              msg.role === 'user' 
                ? 'bg-sky-600 text-white' 
                : 'bg-slate-900 text-slate-300 border border-slate-800'
            }`}>
              <div className="whitespace-pre-wrap leading-relaxed text-sm">
                {msg.text}
              </div>
              <div className="mt-4 pt-2 border-t border-white/10 text-[10px] opacity-40">
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        {loading && <div className="text-sky-400 animate-pulse text-xs font-mono">COMPILANDO RESPUESTA...</div>}
      </div>

      <form onSubmit={handleSend} className="p-6 bg-slate-900 border-t border-slate-800 flex gap-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe tu error o el código que necesitas..."
          className="flex-1 px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-sky-400 font-mono focus:ring-2 focus:ring-sky-500 outline-none"
        />
        <button
          disabled={loading || !input.trim()}
          className="bg-sky-500 text-white px-8 py-4 rounded-2xl font-black hover:bg-sky-600 transition-all"
        >
          <i className="fas fa-bolt-lightning"></i>
        </button>
      </form>
    </div>
  );
};

export default CodeHub;
