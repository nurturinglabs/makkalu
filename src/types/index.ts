// Genre types
export type Genre =
  | 'karnataka-history'
  | 'historical-personalities'
  | 'moral-stories'
  | 'world-stories'
  | 'food-we-eat';

export const GENRE_LABELS: Record<Genre, { kannada: string; english: string; color: string; emoji: string }> = {
  'karnataka-history': {
    kannada: 'ಕರ್ನಾಟಕದ ಇತಿಹಾಸ',
    english: 'Karnataka History',
    color: '#ff6b35', // Saffron
    emoji: '🏛️',
  },
  'historical-personalities': {
    kannada: 'ಐತಿಹಾಸಿಕ ವ್ಯಕ್ತಿಗಳು',
    english: 'Historical Personalities',
    color: '#3b82f6', // Blue
    emoji: '👑',
  },
  'moral-stories': {
    kannada: 'ನೀತಿ ಕಥೆಗಳು',
    english: 'Moral Stories',
    color: '#10b981', // Green
    emoji: '📖',
  },
  'world-stories': {
    kannada: 'ಪ್ರಪಂಚದ ಕಥೆಗಳು',
    english: 'World Stories',
    color: '#8b5cf6', // Purple
    emoji: '🌍',
  },
  'food-we-eat': {
    kannada: 'ನಾವು ತಿನ್ನುವ ಆಹಾರ',
    english: 'Food We Eat',
    color: '#f59e0b', // Amber
    emoji: '🍌',
  },
};

// Reading level types
export type Level = 1 | 2 | 3;

export const LEVEL_LABELS: Record<Level, { kannada: string; english: string; color: string; bgColor: string }> = {
  1: {
    kannada: 'ಮಟ್ಟ ೧',
    english: 'Level 1 - Beginner',
    color: '#16a34a', // Green
    bgColor: '#dcfce7',
  },
  2: {
    kannada: 'ಮಟ್ಟ ೨',
    english: 'Level 2 - Intermediate',
    color: '#ea580c', // Orange
    bgColor: '#ffedd5',
  },
  3: {
    kannada: 'ಮಟ್ಟ ೩',
    english: 'Level 3 - Advanced',
    color: '#9333ea', // Purple
    bgColor: '#f3e8ff',
  },
};

// Question types
export type QuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank';

export interface Question {
  id: string;
  storyId: string;
  type: QuestionType;
  questionText: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  order: number;
}

// Story types
export interface Story {
  id: string;
  title: string;
  titleEnglish: string;
  genre: Genre;
  level: Level;
  content: string; // Story content in paragraphs separated by \n\n
  wordCount: number;
  readTimeMinutes: number;
  thumbnailUrl: string;
  thumbnailEmoji: string; // Fallback emoji for thumbnail
  summary: string; // Brief summary in Kannada
  moral?: string; // Moral of the story (for moral stories)
  questions: Question[];
}

// User progress types
export interface ReadingProgress {
  storyId: string;
  completed: boolean;
  quizScore?: number;
  quizAttempted: boolean;
  lastReadAt: string;
  timeSpentSeconds: number;
}

// Reader settings types
export type Theme = 'light' | 'sepia' | 'dark';
export type FontSize = 'small' | 'medium' | 'large' | 'xlarge';
export type LineSpacing = 'normal' | 'relaxed' | 'loose';
export type LineFocus = 0 | 1 | 3 | 5;

export interface ReaderSettings {
  theme: Theme;
  fontSize: FontSize;
  lineSpacing: LineSpacing;
  lineFocus: LineFocus;
}

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  theme: 'light',
  fontSize: 'medium',
  lineSpacing: 'relaxed',
  lineFocus: 0,
};

export const THEME_STYLES: Record<Theme, { bg: string; text: string; name: string }> = {
  light: {
    bg: 'bg-white',
    text: 'text-gray-900',
    name: 'ಬೆಳಕು',
  },
  sepia: {
    bg: 'bg-[#f5e6d3]',
    text: 'text-[#5c4033]',
    name: 'ಸೆಪಿಯಾ',
  },
  dark: {
    bg: 'bg-[#1a1a2e]',
    text: 'text-gray-100',
    name: 'ಕತ್ತಲೆ',
  },
};

export const FONT_SIZE_STYLES: Record<FontSize, { size: string; name: string }> = {
  small: { size: 'text-lg', name: 'ಚಿಕ್ಕ' },
  medium: { size: 'text-xl', name: 'ಮಧ್ಯಮ' },
  large: { size: 'text-2xl', name: 'ದೊಡ್ಡ' },
  xlarge: { size: 'text-3xl', name: 'ಅತಿ ದೊಡ್ಡ' },
};

export const LINE_SPACING_STYLES: Record<LineSpacing, { spacing: string; name: string }> = {
  normal: { spacing: 'leading-normal', name: 'ಸಾಮಾನ್ಯ' },
  relaxed: { spacing: 'leading-relaxed', name: 'ಸಡಿಲ' },
  loose: { spacing: 'leading-loose', name: 'ವಿಶಾಲ' },
};
