
import React from 'react';
import { AppView } from '../types';

interface DashboardProps {
  setView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  const mainCards: { title: string; desc: string; icon: string; color: string; view: AppView }[] = [
    { title: 'Tutor de IA Pro', desc: 'Consultas avanzadas en cualquier materia académica.', icon: 'fa-brain-circuit', color: 'from-blue-400 to-sky-600', view: 'tutor' },
    { title: 'Homework Solver', desc: 'Sube fotos de tus tareas y Water las resolverá por ti.', icon: 'fa-camera-retro', color: 'from-cyan-400 to-blue-500', view: 'solver' },
    { title: 'Water Code', desc: 'Mentor de programación para Python, JS, C++ y más.', icon: 'fa-code-branch', color: 'from-slate-700 to-slate-900', view: 'code' },
    { title: 'Estudio Visual', desc: 'Crea diagramas y arte conceptual para proyectos.', icon: 'fa-wand-magic-sparkles', color: 'from-indigo-400 to-sky-600', view: 'images' }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl font-black text-slate-800 tracking-tight mb-2">
            Fluye con <span className="water-gradient">Water</span>
          </h2>
          <p className="text-slate-500 text-xl font-medium">Tu conocimiento, sin límites ni fricción.</p>
        </div>
        <div className="flex gap-4">
            <div className="px-6 py-3 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
                <i className="fas fa-bolt text-amber-500"></i>
                <span className="font-bold text-slate-700">Gemini 3 Pro Active</span>
            </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {mainCards.map((card, i) => (
          <button
            key={i}
            onClick={() => setView(card.view)}
            className="group relative h-72 rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
            <div className="relative p-8 h-full flex flex-col justify-between text-white text-left">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <i className={`fas ${card.icon} text-2xl`}></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                <p className="text-sm text-white/80 font-medium leading-relaxed">{card.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-10 rounded-[48px] flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <span className="px-4 py-1 bg-sky-100 text-sky-600 rounded-full text-xs font-black uppercase tracking-widest">Novedad</span>
            <h3 className="text-3xl font-bold text-slate-800">Vision Solver IA</h3>
            <p className="text-slate-500 text-lg leading-relaxed">
              ¿Atascado con un problema de física o una ecuación? Toma una foto y Water analizará el contexto para guiarte.
            </p>
            <button onClick={() => setView('solver')} className="bg-sky-500 text-white px-8 py-4 rounded-2xl font-bold hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20">
              Probar Visión
            </button>
          </div>
          <div className="w-full md:w-64 aspect-square bg-sky-50 rounded-[40px] flex items-center justify-center border-4 border-white shadow-inner">
             <i className="fas fa-camera text-sky-300 text-8xl"></i>
          </div>
        </div>

        <div className="glass-card p-10 rounded-[48px] bg-gradient-to-b from-sky-500 to-blue-700 text-white flex flex-col justify-between">
            <div className="space-y-4">
                <h3 className="text-2xl font-bold">Repaso Rápido</h3>
                <p className="text-sky-100 text-sm opacity-90">Crea tarjetas de memoria inteligentes para tus exámenes.</p>
            </div>
            <button onClick={() => setView('flashcards')} className="w-full bg-white text-sky-600 py-4 rounded-2xl font-bold hover:bg-sky-50 transition-colors">
                Abrir Flashcards
            </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
