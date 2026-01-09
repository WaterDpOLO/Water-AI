
import React, { useState } from 'react';
import { geminiService } from '../services/gemini';

const ImageLab: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    try {
      const res = await geminiService.generateImage(prompt);
      setImageUrl(res);
    } catch (err) {
      alert("No se pudo generar la imagen. Verifica tu conexión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in zoom-in duration-500">
      <header className="text-center">
        <h2 className="text-3xl font-bold text-slate-800">Creador Visual Educativo</h2>
        <p className="text-slate-500 mt-2">Genera ilustraciones únicas para tus diapositivas y proyectos.</p>
      </header>

      <div className="glass-panel p-8 rounded-[40px] shadow-2xl bg-white border-2 border-indigo-50">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            className="flex-1 px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-lg"
            placeholder="Ej: 'El ciclo del agua', 'Estructura de un átomo', 'La revolución industrial'..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50"
          >
            {loading ? <i className="fas fa-spinner animate-spin"></i> : 'Generar'}
          </button>
        </div>

        <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
          {imageUrl ? (
            <img src={imageUrl} alt="IA Generated" className="w-full h-full object-cover" />
          ) : loading ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-500 font-medium">Dibujando tu idea...</p>
            </div>
          ) : (
            <div className="text-center text-slate-400 p-10">
              <i className="fas fa-image text-6xl mb-4 opacity-20"></i>
              <p className="text-lg">Describe algo arriba para visualizarlo</p>
            </div>
          )}
        </div>

        {imageUrl && (
          <div className="mt-6 flex justify-center gap-4">
            <a 
              href={imageUrl} 
              download="edumind-image.png"
              className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center gap-2"
            >
              <i className="fas fa-download"></i> Descargar
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageLab;
