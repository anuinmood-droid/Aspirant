
export enum Priority {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  REVISION = 'REVISION'
}

export enum SyllabusStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  REVISED = 'REVISED'
}

export interface StudyBlock {
  id: string;
  time: string;
  subject: string;
  topic: string;
  priority: Priority;
  isDone: boolean;
}

export interface SyllabusItem {
  id: string;
  category: string; // Prelims, Mains, Optional, Ethics, Essay
  subject: string;
  topic: string;
  status: SyllabusStatus;
}

export interface MockTest {
  id: string;
  date: string;
  title: string;
  score: number;
  totalMarks: number;
  accuracy: number;
  weakAreas: string[];
}

export interface CurrentAffairsNote {
  id: string;
  date: string;
  title: string;
  category: string;
  content: string;
}

export interface DailyStats {
  date: string;
  sleepHours: number;
  waterIntake: number; // in liters
  exercise: boolean;
  mood: string;
  studyHours: number;
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  lastCompleted: string;
}
