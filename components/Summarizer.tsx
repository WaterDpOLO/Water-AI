
import React, { useState } from 'react';
import { geminiService } from '../services/gemini';

const Summarizer: React.FC = () => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    try {
      const res = await geminiService.summarize(text);
      setSummary(res || '');
    } catch (err) {
      alert("Error al resumir el texto.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-3xl">
          <h3 className="text-xl font-bold mb-4 text-slate-800 flex items-center gap-2">
            <i className="fas fa-file-import text-indigo-500"></i> Texto Original
          </h3>
          <textarea
            className="w-full h-96 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
            placeholder="Pega aquí el contenido de tu libro, artículo o apuntes..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            onClick={handleSummarize}
            disabled={loading || !text.trim()}
            className="w-full mt-4 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <i className="fas fa-circle-notch animate-spin"></i> Procesando...
              </span>
            ) : 'Generar Resumen Estructurado'}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-3xl min-h-[500px] flex flex-col bg-white">
          <h3 className="text-xl font-bold mb-4 text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <i className="fas fa-bolt text-amber-500"></i> Resumen Inteligente
          </h3>
          {summary ? (
            <div className="flex-1 overflow-y-auto prose prose-indigo max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
              {summary}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-400 p-10">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-wand-sparkles text-3xl"></i>
              </div>
              <p className="text-lg font-medium">El resumen aparecerá aquí</p>
              <p className="text-sm">Analizaremos la estructura y extraeremos los conceptos clave.</p>
            </div>
          )}
          {summary && (
            <button 
              onClick={() => navigator.clipboard.writeText(summary)}
              className="mt-6 text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center justify-center gap-2 transition-colors"
            >
              <i className="fas fa-copy"></i> Copiar resumen
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Summarizer;
