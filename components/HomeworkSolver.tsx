
import React, { useState, useRef } from 'react';
import { geminiService } from '../services/gemini';

const HomeworkSolver: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const solve = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const b64Data = image.split(',')[1];
      const res = await geminiService.solveWithImage(b64Data);
      setResult(res || '');
    } catch (err) {
      alert("Error al analizar la imagen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-in zoom-in duration-500 space-y-8">
      <header className="text-center mb-10">
        <h2 className="text-4xl font-black text-slate-800">Vision Solver</h2>
        <p className="text-slate-500">Carga la foto de tu problema y deja que Water lo explique.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="glass-card p-8 rounded-[40px] space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`aspect-video rounded-[32px] border-4 border-dashed cursor-pointer flex flex-col items-center justify-center transition-all ${
              image ? 'border-sky-400 bg-sky-50' : 'border-slate-200 hover:border-sky-300 bg-slate-50'
            }`}
          >
            {image ? (
              <img src={image} className="w-full h-full object-contain p-4 rounded-[32px]" alt="Tarea" />
            ) : (
              <div className="text-center p-10">
                <i className="fas fa-cloud-upload-alt text-6xl text-sky-300 mb-4"></i>
                <p className="text-slate-400 font-bold">Haz clic para subir una foto</p>
                <p className="text-slate-300 text-xs mt-2">Formatos aceptados: JPG, PNG</p>
              </div>
            )}
          </div>
          <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
          
          <button 
            onClick={solve}
            disabled={!image || loading}
            className="w-full py-5 bg-sky-500 text-white rounded-2xl font-black text-lg hover:bg-sky-600 transition-all shadow-xl shadow-sky-500/30 disabled:opacity-50"
          >
            {loading ? <i className="fas fa-spinner animate-spin mr-2"></i> : 'ANALIZAR PROBLEMA'}
          </button>
        </div>

        <div className="glass-card p-10 rounded-[40px] bg-white min-h-[500px]">
          <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
            <i className="fas fa-lightbulb text-amber-400"></i> Explicación de Water
          </h3>
          {result ? (
            <div className="prose prose-sky max-w-none text-slate-600 whitespace-pre-wrap leading-relaxed">
              {result}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-60">
              <i className="fas fa-microchip text-6xl mb-4"></i>
              <p className="font-bold">Los resultados aparecerán aquí</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeworkSolver;
