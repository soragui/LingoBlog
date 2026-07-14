export type Category = "Tech" | "Business" | "Healthcare" | "Art" | "Law";

export type Level = "Beginner" | "Intermediate" | "Advanced" | "Native/Business";

export type LevelCode = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface PodcastEpisode {
  id: string;
  title: string;
  category: Category;
  level: Level;
  levelCode: LevelCode;
  duration: number; // seconds
  progress?: number; // 0-100
  gradient: string; // CSS gradient for artwork placeholder
  episode: number;
}

export interface ActiveWord {
  word: string;
  chinese: string;
  definition: string;
}

export interface TranscriptSegment {
  id: string;
  english: string;
  chinese: string;
  activeWords?: ActiveWord[];
}

export interface UserProfile {
  name: string;
  level: Level;
  levelCode: LevelCode;
  tags: string[];
  dailyGoalMinutes: number;
  dailyProgressMinutes: number;
  streak: number;
  wordsLearned: number;
  listeningHours: number;
  wordbankNewCount: number;
}
