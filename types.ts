
export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isCode?: boolean;
}

export interface Flashcard {
  question: string;
  answer: string;
}

// Added StudyPlan interface to support study planning features
export interface StudyPlan {
  topics: string[];
  schedule: { day: string; goal: string }[];
}

export type AppView = 'dashboard' | 'tutor' | 'code' | 'summarizer' | 'images' | 'voice' | 'solver' | 'flashcards';