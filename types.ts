
export enum AppView {
  CHAT = 'chat',
  HISTORY = 'history',
  MOOD = 'mood',
  JOURNAL = 'journal',
  ZEN = 'zen',
  DAILY = 'daily',
  HELP = 'help',
  WISDOM = 'wisdom', // New
  FOCUS = 'focus'    // New
}

export interface MoodEntry {
  id: string;
  timestamp: number;
  mood: number; // 1-5
  note: string;
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  content: string;
  title: string;
  category: 'reflexion' | 'gratitud' | 'sueño';
}

export type WidgetType = 'mood-check' | 'breath-guide' | 'quick-reply';

export interface ChatWidgetData {
  type: WidgetType;
  interacted?: boolean;
  data?: any;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'aura';
  text: string;
  timestamp: number;
  widget?: ChatWidgetData;
}

export interface ChatSession {
  id: string;
  timestamp: number;
  preview: string;
  messages: ChatMessage[];
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  icon: string;
}
