
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems: { id: AppView; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-house-user' },
    { id: 'tutor', label: 'Tutor Sabio', icon: 'fa-user-graduate' },
    { id: 'code', label: 'Laboratorio Code', icon: 'fa-code' },
    { id: 'solver', label: 'Vision Solver', icon: 'fa-camera' },
    { id: 'summarizer', label: 'Destilador', icon: 'fa-droplet' },
    { id: 'flashcards', label: 'Tarjetas Flash', icon: 'fa-layer-group' },
    { id: 'images', label: 'Estudio Visual', icon: 'fa-wand-magic-sparkles' },
    { id: 'voice', label: 'Voz Water', icon: 'fa-microphone-lines' },
  ];

  return (
    <div className="w-72 bg-sky-950 text-white flex flex-col h-screen fixed left-0 top-0 shadow-2xl z-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,30 50,50 T100,50 V100 H0 Z" fill="white" />
        </svg>
      </div>
      
      <div className="p-8 flex items-center gap-4 relative z-10">
        <div className="w-12 h-12 bg-sky-400 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/30">
          <i className="fas fa-droplet text-2xl text-white animate-pulse"></i>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tighter">WATER</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 relative z-10">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              currentView === item.id
                ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20 translate-x-2'
                : 'text-sky-200/70 hover:bg-white/5 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-6 text-lg`}></i>
            <span className="font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-8 border-t border-sky-900 relative z-10">
        <div className="flex items-center gap-4 bg-sky-900/40 p-4 rounded-2xl border border-sky-800">
          <div className="w-10 h-10 rounded-full bg-sky-400 flex items-center justify-center text-sm font-bold">W</div>
          <div>
            <p className="text-sm font-bold">Modo Premium</p>
            <p className="text-[10px] text-sky-400 tracking-widest uppercase">Activado</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
