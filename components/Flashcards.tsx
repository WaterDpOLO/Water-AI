
import React, { useState } from 'react';
import { geminiService } from '../services/gemini';
import { Flashcard } from '../types';

const Flashcards: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const res = await geminiService.generateFlashcards(topic);
      setCards(res);
      setCurrentIndex(0);
      setShowAnswer(false);
    } catch (err) {
      alert("Error al generar tarjetas.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <header className="text-center">
        <h2 className="text-4xl font-black text-slate-800">Flashcards Inteligentes</h2>
        <p className="text-slate-500 mt-2">Memoriza conceptos clave con repetición activa.</p>
      </header>

      <div className="glass-card p-10 rounded-[48px] bg-white">
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <input 
            type="text"
            className="flex-1 px-8 py-5 bg-sky-50 border border-sky-100 rounded-3xl outline-none focus:ring-4 focus:ring-sky-500/10 text-lg font-bold"
            placeholder="Introduce un tema (Ej: Fotosíntesis, Guerras Napoleónicas...)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button 
            onClick={generate}
            disabled={loading || !topic}
            className="bg-sky-500 text-white px-10 py-5 rounded-3xl font-black hover:bg-sky-600 transition-all shadow-xl shadow-sky-500/20"
          >
            {loading ? <i className="fas fa-sync animate-spin"></i> : 'GENERAR'}
          </button>
        </div>

        {cards.length > 0 && (
          <div className="space-y-10">
            <div 
              onClick={() => setShowAnswer(!showAnswer)}
              className="relative aspect-[16/9] perspective-1000 cursor-pointer group"
            >
              <div className={`w-full h-full transition-all duration-700 preserve-3d relative ${showAnswer ? 'rotate-y-180' : ''}`}>
                {/* Front */}
                <div className="absolute inset-0 backface-hidden flex items-center justify-center p-12 text-center bg-gradient-to-br from-sky-400 to-blue-600 text-white rounded-[40px] shadow-2xl">
                  <p className="text-3xl font-bold leading-tight">{cards[currentIndex].question}</p>
                  <p className="absolute bottom-6 text-[10px] uppercase tracking-widest font-black opacity-50 underline">Haz clic para ver respuesta</p>
                </div>
                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center p-12 text-center bg-white border-4 border-sky-500 text-slate-700 rounded-[40px] shadow-2xl">
                  <p className="text-2xl font-medium leading-relaxed">{cards[currentIndex].answer}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button 
                disabled={currentIndex === 0}
                onClick={() => { setCurrentIndex(v => v - 1); setShowAnswer(false); }}
                className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 hover:bg-sky-500 hover:text-white transition-all disabled:opacity-30"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <span className="font-black text-slate-400 text-xl tracking-widest">
                {currentIndex + 1} / {cards.length}
              </span>
              <button 
                disabled={currentIndex === cards.length - 1}
                onClick={() => { setCurrentIndex(v => v + 1); setShowAnswer(false); }}
                className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 hover:bg-sky-500 hover:text-white transition-all disabled:opacity-30"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default Flashcards;
