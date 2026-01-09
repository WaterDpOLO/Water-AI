
import React, { useState } from 'react';
import { geminiService } from '../services/gemini';
import { StudyPlan } from '../types';

const Planner: React.FC = () => {
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState('Secundaria');
  const [days, setDays] = useState(7);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!subject.trim()) return;
    setLoading(true);
    try {
      const res = await geminiService.createStudyPlan(subject, level, days);
      setPlan(res);
    } catch (err) {
      alert("Error al generar el plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="glass-panel p-8 rounded-[32px] bg-white">
        <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
          <i className="fas fa-calendar-check text-orange-500"></i> Planificador de Estudios
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Materia o Tema</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Ej: Cálculo, Biología Celular..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Nivel Educativo</label>
            <select 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option>Primaria</option>
              <option>Secundaria</option>
              <option>Universidad</option>
              <option>Postgrado</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Días Disponibles</label>
            <input 
              type="number" 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
              min="1"
              max="30"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            />
          </div>
        </div>

        <button 
          onClick={generatePlan}
          disabled={loading || !subject}
          className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2"
        >
          {loading ? <i className="fas fa-circle-notch animate-spin"></i> : 'Diseñar mi Plan de Estudio'}
        </button>
      </div>

      {plan && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel p-6 rounded-[28px] bg-white border-l-4 border-orange-500">
              <h4 className="font-bold text-slate-800 mb-4 uppercase tracking-wider text-xs">Temas Clave</h4>
              <ul className="space-y-3">
                {plan.topics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <i className="fas fa-check-circle mt-1 text-orange-400"></i>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-2 glass-panel p-6 rounded-[28px] bg-white">
            <h4 className="font-bold text-slate-800 mb-6">Cronograma Diario</h4>
            <div className="space-y-4">
              {plan.schedule.map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-200 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex flex-col items-center justify-center font-bold text-xs shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    <span>DIA</span>
                    <span>{item.day.replace(/\D/g, '') || i+1}</span>
                  </div>
                  <p className="text-slate-700 font-medium">{item.goal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Planner;
