export type ScreenId =
  | 'home'
  | 'zone1'
  | 'zone2'
  | 'zone3'
  | 'zone4'
  | 'zone5'
  | 'summary';

export type GuideMood =
  | 'happy'
  | 'thinking'
  | 'cheering'
  | 'encouraging'
  | 'celebrating';

export type TimeSlot = 'Sáng' | 'Trưa' | 'Chiều';

export interface CareTaskItem {
  id: string;
  label: string;
  timeSlots: TimeSlot[];
}

export interface CarePlan {
  id: string;
  type: 'plant' | 'animal';
  studentName: string;
  category: string;
  subjectName: string;
  livingConditions: string;
  foodOrNutrients?: string;
  waterNeeds?: string;
  weatherProtection?: string;
  hygieneMethod?: string;
  tasks: CareTaskItem[];
  safetyNotes: string;
  trackingMethod: string;
  careGoal: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  subjectName: string;
  doneToday: string;
  changesObserved: string;
  reflection: string;
  nextStep: string;
}

export interface LearningProgress {
  studentName: string;
  score: number;
  stars: number;
  completedTasks: string[];
  completedZones: number[];
  badges: string[];
  arenaBestScore: number;
  arenaPlays: number;
  carePlans: CarePlan[];
  journalEntries: JournalEntry[];
  soundEnabled: boolean;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  color: string;
  iconType: 'sprout' | 'hand' | 'animal' | 'scientist' | 'architect';
}

export interface PlantInfo {
  id: 'cactus' | 'waterlily' | 'bougainvillea' | 'orchid';
  name: string;
  tagline: string;
  sunlight: string;
  water: string;
  soil: string;
  conditions: string[];
  anatomy: {
    roots: string;
    leaves: string;
    flowers: string;
  };
  safetyTip: string;
}

export interface ClinicCase {
  id: string;
  subjectId: string;
  title: string;
  situation: string;
  observationPrompt: string;
  hint: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  takeaway: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
  explanation: string;
}

export interface AnimalInfo {
  id: 'poultry' | 'pig' | 'buffalo' | 'pet';
  name: string;
  subtitle: string;
  food: string;
  water: string;
  air: string;
  temperature: string;
  lightAndHabitat: string;
  keyTakeaway: string;
  safetyTip: string;
}

export interface ArenaQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}
