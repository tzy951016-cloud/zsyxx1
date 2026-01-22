
export interface HomeworkItem {
  task: string;
  minutes: number;
  requirements?: string; // 单项作业的具体要求
}

export interface HomeworkAssignment {
  id: string;
  timestamp: number;
  dateStr: string;
  description: string;
  items: HomeworkItem[];
  totalEstimatedTime: number;
  subject: string;
  teacherName: string;
  classes: string[];
  status: 'published';
  sourceType: 'voice' | 'image' | 'text';
}

export interface DigitizedOutput {
  description: string;
  items: HomeworkItem[];
  totalEstimatedTime: number;
  subject: string;
  isMismatch?: boolean;
  detectedSubject?: string;
}

export type AppView = 'history' | 'capture' | 'preview' | 'setup';
export type MainTab = 'publish' | 'analysis' | 'profile';
