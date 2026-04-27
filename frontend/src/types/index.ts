// Message types
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  section?: 'notes' | 'study-plan' | 'time-management' | 'revision';
  metadata?: Record<string, any>;
}

export interface ConversationState {
  currentSection: 'notes' | 'study-plan' | 'time-management' | 'revision';
  messages: Message[];
}

// Notes Generation
export interface NotesGenerationRequest {
  subject: string;
  chapter?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  includeExamples: boolean;
  includePYQ: boolean;
}

// Study Plan
export interface StudyPlan {
  subject: string;
  examDate: Date;
  hoursPerDay: number;
  chapters: StudyPlanChapter[];
}

export interface StudyPlanChapter {
  name: string;
  estimatedHours: number;
  priority: 'high' | 'medium' | 'low';
  revisionCount: number;
}

// Time Management
export interface TimeManagementPlan {
  totalHours: number;
  examDate: Date;
  dailySchedule: DailySchedule[];
  subjects: string[];
}

export interface DailySchedule {
  date: Date;
  sessions: StudySession[];
}

export interface StudySession {
  time: string;
  subject: string;
  topic: string;
  duration: number; // in minutes
  type: 'learning' | 'practice' | 'revision';
}

// Revision Plan
export interface RevisionPlan {
  subject: string;
  chapters: RevisionChapter[];
  strategy: 'spaced-repetition' | 'interleaving' | 'mixed';
}

export interface RevisionChapter {
  name: string;
  revisedAt: Date[];
  nextRevisionDate: Date;
  confidence: number; // 0-100
}
