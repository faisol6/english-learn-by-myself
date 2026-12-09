import type { LevelId, SavedPhrase, UserProgress } from '../types';

const STORAGE_KEY = 'nativa_pwa_progress_v1';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultProgress(): UserProgress {
  const today = getTodayKey();
  return {
    hasCompletedOnboarding: false,
    placedLevel: 'A1',
    currentLevel: 'A1',
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    activeDates: [],
    dailyGoalMinutes: 15,
    todayMinutes: 0,
    todayDate: today,
    accent: 'en-US',
    speechRate: 0.96,
    exploreMode: false,
    completedLessons: {},
    completedGrammarIds: [],
    savedPhrases: [],
    placementScorePercent: null,
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = getDefaultProgress();
    const today = getTodayKey();

    const merged: UserProgress = {
      ...defaults,
      ...parsed,
      completedLessons: parsed.completedLessons ?? {},
      completedGrammarIds: Array.isArray(parsed.completedGrammarIds) ? parsed.completedGrammarIds : [],
      savedPhrases: Array.isArray(parsed.savedPhrases) ? parsed.savedPhrases : [],
      activeDates: Array.isArray(parsed.activeDates) ? parsed.activeDates : [],
    };

    if (merged.todayDate !== today) {
      merged.todayDate = today;
      merged.todayMinutes = 0;
    }

    return merged;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function computeUpdatedStreak(progress: UserProgress): {
  streakDays: number;
  lastActiveDate: string;
  activeDates: string[];
} {
  const today = getTodayKey();
  const activeSet = new Set(progress.activeDates);
  activeSet.add(today);
  const activeDates = Array.from(activeSet).sort().slice(-30);

  if (progress.lastActiveDate === today) {
    return {
      streakDays: Math.max(1, progress.streakDays),
      lastActiveDate: today,
      activeDates,
    };
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayKey = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

  if (progress.lastActiveDate === yesterdayKey) {
    return {
      streakDays: progress.streakDays + 1,
      lastActiveDate: today,
      activeDates,
    };
  }

  return {
    streakDays: 1,
    lastActiveDate: today,
    activeDates,
  };
}

export function createSavedPhrase(input: {
  id: string;
  native: string;
  spokenForm: string;
  meaningTh: string;
  level: LevelId;
  tipTh: string;
}): SavedPhrase {
  const now = new Date().toISOString();
  return {
    ...input,
    savedAt: now,
    nextReviewAt: now,
    intervalDays: 1,
    reviewCount: 0,
  };
}

export function reviewPhraseSRS(phrase: SavedPhrase, quality: 'again' | 'good' | 'easy'): SavedPhrase {
  let nextInterval = 1;
  if (quality === 'again') {
    nextInterval = 0.25; // review again in ~6 hours
  } else if (quality === 'good') {
    nextInterval = phrase.reviewCount === 0 ? 1 : Math.min(30, Math.round(phrase.intervalDays * 2.1));
  } else {
    nextInterval = phrase.reviewCount === 0 ? 3 : Math.min(60, Math.round(phrase.intervalDays * 3));
  }

  const nextDate = new Date(Date.now() + nextInterval * 24 * 60 * 60 * 1000);
  return {
    ...phrase,
    intervalDays: Math.max(1, Math.round(nextInterval)),
    reviewCount: phrase.reviewCount + 1,
    nextReviewAt: nextDate.toISOString(),
  };
}
