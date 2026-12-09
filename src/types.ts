export type LevelId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type TierId = 'beginner' | 'intermediate' | 'advanced';
export type AccentId = 'en-US' | 'en-GB';
export type AppTab = 'path' | 'grammar' | 'vocab' | 'lab' | 'progress';

export interface NativeContrast {
  id: string;
  textbook: string;
  native: string;
  spokenForm: string;
  ipa: string;
  meaningTh: string;
  linkingTipTh: string;
}

export interface ListeningExercise {
  promptTh: string;
  audioText: string;
  contextTh: string;
  options: string[];
  correctIndex: number;
  explanationTh: string;
}

export interface ChunkBuildExercise {
  promptTh: string;
  situationTh: string;
  targetSentence: string;
  chunks: string[];
  hintTh: string;
}

export interface SpeakingDrill {
  id: string;
  text: string;
  spokenCue: string;
  ipa: string;
  meaningTh: string;
  tipTh: string;
}

export interface RoleplayOption {
  text: string;
  tone: 'native' | 'textbook' | 'unnatural';
  feedbackTh: string;
}

export interface RoleplayTurn {
  partnerName: string;
  partnerRole: string;
  partnerLine: string;
  partnerLineTh: string;
  promptTh: string;
  options: RoleplayOption[];
}

export interface Lesson {
  id: string;
  level: LevelId;
  tier: TierId;
  stepNumber: number;
  title: string;
  titleTh: string;
  subtitleTh: string;
  focusTag: string;
  durationMin: number;
  xp: number;
  isGate?: boolean;
  contrasts: NativeContrast[];
  listening: ListeningExercise;
  chunkBuild: ChunkBuildExercise;
  speakingDrills: SpeakingDrill[];
  roleplay: RoleplayTurn[];
}

export interface PlacementQuestion {
  id: string;
  targetLevel: LevelId;
  category: 'listening' | 'phrasing' | 'nuance' | 'connected-speech';
  categoryLabelTh: string;
  promptTh: string;
  audioText?: string;
  contextEn?: string;
  options: {
    label: string;
    detail?: string;
  }[];
  correctIndex: number;
  weight: number;
}

export interface ConnectedSpeechRule {
  id: string;
  title: string;
  titleTh: string;
  level: LevelId;
  summaryTh: string;
  examples: {
    written: string;
    spoken: string;
    ipa: string;
    meaningTh: string;
  }[];
}

export interface PhrasingLadder {
  id: string;
  topicTh: string;
  meaningTh: string;
  rungs: {
    level: 'A1-A2' | 'B1-B2' | 'C1-C2';
    labelTh: string;
    sentence: string;
    spokenCue: string;
    noteTh: string;
  }[];
}

export interface SavedPhrase {
  id: string;
  native: string;
  spokenForm: string;
  meaningTh: string;
  level: LevelId;
  tipTh: string;
  savedAt: string;
  nextReviewAt: string;
  intervalDays: number;
  reviewCount: number;
}

export type VocabCategory =
  | 'core'
  | 'phrasal'
  | 'collocation'
  | 'work'
  | 'advanced'
  | 'idiom';

export interface VocabEntry {
  id: string;
  word: string;
  pos: string;
  level: LevelId;
  category: VocabCategory;
  ipa: string;
  meaningTh: string;
  basicAlternative?: string;
  exampleEn: string;
  exampleTh: string;
  usageTipTh: string;
}

export interface GrammarRuleRow {
  form: string;
  meaningTh: string;
  whenToUseTh: string;
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  exampleEn: string;
  exampleTh: string;
  rightExample?: string;
  wrongExample?: string;
  nativeNoteTh?: string;
}

export interface GrammarQuizItem {
  id: string;
  promptTh: string;
  sentenceWithBlank: string;
  options: string[];
  correctIndex: number;
  explanationTh: string;
}

export interface GrammarModule {
  id: string;
  badge: string;
  shortTabLabel: string;
  title: string;
  titleTh: string;
  whyNeededTh: string;
  quickFormulaTh: string;
  rows: GrammarRuleRow[];
  quizzes: GrammarQuizItem[];
  speakingPractice: {
    text: string;
    spokenCue: string;
    meaningTh: string;
    tipTh: string;
  }[];
}

export interface LessonResult {
  lessonId: string;
  bestScore: number; // 0-100
  speakingScore: number; // 0-100
  completedAt: string;
  attempts: number;
}

export interface UserProgress {
  hasCompletedOnboarding: boolean;
  placedLevel: LevelId;
  currentLevel: LevelId;
  xp: number;
  streakDays: number;
  lastActiveDate: string | null;
  activeDates: string[]; // YYYY-MM-DD
  dailyGoalMinutes: number;
  todayMinutes: number;
  todayDate: string;
  accent: AccentId;
  speechRate: number;
  exploreMode: boolean;
  completedLessons: Record<string, LessonResult>;
  completedGrammarIds: string[];
  savedPhrases: SavedPhrase[];
  placementScorePercent: number | null;
}
