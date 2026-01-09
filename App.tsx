
import React, { useState } from 'react';
import { AppView } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TutorChat from './components/TutorChat';
import Summarizer from './components/Summarizer';
import ImageLab from './components/ImageLab';
import VoiceAssistant from './components/VoiceAssistant';
import Planner from './components/Planner';
import CodeHub from './components/CodeHub';
import HomeworkSolver from './components/HomeworkSolver';
import Flashcards from './components/Flashcards';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('dashboard');

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard setView={setView} />;
      case 'tutor': return <TutorChat />;
      case 'code': return <CodeHub />;
      case 'solver': return <HomeworkSolver />;
      case 'summarizer': return <Summarizer />;
      case 'images': return <ImageLab />;
      case 'voice': return <VoiceAssistant />;
      case 'flashcards': return <Flashcards />;
      default: return <Dashboard setView={setView} />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentView={view} setView={setView} />
      
      <main className="flex-1 ml-72 p-10 transition-all duration-500">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>

      <footer className="fixed bottom-6 right-8 text-[10px] font-bold text-sky-950/20 tracking-[0.2em] pointer-events-none uppercase">
        Engineered by Water Labs
      </footer>
    </div>
  );
};

export default App;
