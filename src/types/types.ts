export type QuizChar = 'practicality' | 'style' | 'solo';

export type QuizOption = {
  text: string;
  score: QuizChar;
};

export type QuizQuestion = {
  id: number;
  question: string;
  options: QuizOption[];
};

export type QuizResults = Record<QuizChar, string>;

export type Quiz = {
  questions: QuizQuestion[];
  results: QuizResults;
};

export type ItemInfo = {
  title: string;
  position: { x: number; y: number };
  description: string;
};

export type SectionInfo = {
  title: string;
  subtitle: string;
  background: string;
  description: string;
  items: ItemInfo[];
};

export type NavDirection = 'next' | 'prev';

export type ParallaxState = {
  x: number;
  y: number;
  rotX: number;
  rotY: number;
};
