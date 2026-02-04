
export interface Phrase {
  id: number;
  english: string;
  reduced: string;
  egyptian: string;
  category: string;
  emoji?: string;
}

export interface PhraseCardProps {
  phrase: Phrase;
  index: number;
  isMarked?: boolean;
  onSetMarker?: (id: number | null) => void;
  onSpeak?: () => void;
  isSpeaking?: boolean;
  theme?: 'light' | 'dark';
}

export interface DialogueTurn {
  speaker: string;
  phrase: Phrase;
}

export interface Dialogue {
  title: string;
  titleArabic: string;
  turns: DialogueTurn[];
}

export interface QuizQuestion {
  id: number;
  type: string;
  question: string;
  questionAr?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  rank: string;
  feedback: string;
}
