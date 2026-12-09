import { useEffect, useMemo, useState } from 'react';
import {
  AudioWaveform,
  BarChart3,
  BookOpen,
  Bookmark,
  Compass,
  Download,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { GrammarBlueprintView } from './components/GrammarBlueprintView';
import { LessonPlayer } from './components/LessonPlayer';
import { NativeLabView } from './components/NativeLabView';
import { OnboardingHero } from './components/OnboardingHero';
import { PhraseVaultView } from './components/PhraseVaultView';
import { PlacementModal } from './components/PlacementModal';
import { ProgressView } from './components/ProgressView';
import { RoadmapView } from './components/RoadmapView';
import { getLevelIndex, LESSONS, LEVEL_ORDER } from './data/curriculum';
import { MASTER_VOCABULARY } from './data/vocabulary';
import type {
  AccentId,
  AppTab,
  Lesson,
  LevelId,
  NativeContrast,
  UserProgress,
  VocabEntry,
} from './types';
import {
  computeUpdatedStreak,
  createSavedPhrase,
  getDefaultProgress,
  loadProgress,
  reviewPhraseSRS,
  saveProgress,
} from './utils/storage';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const NAV_ITEMS: { id: AppTab; labelTh: string; shortTh: string; icon: typeof Compass }[] = [
  { id: 'path', labelTh: 'เส้นทาง', shortTh: 'เส้นทาง', icon: Compass },
  { id: 'grammar', labelTh: 'เบสิค & แก่น', shortTh: 'เบสิค', icon: BookOpen },
  { id: 'vocab', labelTh: 'คลังศัพท์', shortTh: 'คลังศัพท์', icon: Bookmark },
  { id: 'lab', labelTh: 'ฝึกพูด Lab', shortTh: 'ฝึกพูด', icon: AudioWaveform },
  { id: 'progress', labelTh: 'ความคืบหน้า', shortTh: 'สถิติ', icon: BarChart3 },
];

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<AppTab>('path');
  const [showPlacement, setShowPlacement] = useState(false);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [toastTh, setToastTh] = useState<string | null>(null);

  const isStandalone = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone)
    );
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastTh(msg);
    window.setTimeout(() => {
      setToastTh((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('ติดตั้ง Nativa ลงเครื่องเรียบร้อยแล้ว!');
    }
    setDeferredPrompt(null);
  };

  const handleSelectDirectLevel = (level: LevelId) => {
    setProgress((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      placedLevel: level,
      currentLevel: level,
    }));
    showToast(`พร้อมเริ่มต้นเส้นทางระดับ ${level} แล้วครับ`);
  };

  const handleCompletePlacement = (level: LevelId, scorePercent: number) => {
    setProgress((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      placedLevel: level,
      currentLevel: level,
      placementScorePercent: scorePercent,
    }));
    setShowPlacement(false);
    setActiveTab('path');
    showToast(`จัดระดับของคุณที่ ${level} เรียบร้อยแล้ว!`);
  };

  const handleSaveContrast = (contrast: NativeContrast, level: LevelId) => {
    setProgress((prev) => {
      const exists = prev.savedPhrases.some((p) => p.id === contrast.id);
      if (exists) {
        return {
          ...prev,
          savedPhrases: prev.savedPhrases.filter((p) => p.id !== contrast.id),
        };
      }
      const nextPhrase = createSavedPhrase({
        id: contrast.id,
        native: contrast.native,
        spokenForm: contrast.spokenForm,
        meaningTh: contrast.meaningTh,
        level,
        tipTh: contrast.linkingTipTh,
      });
      return {
        ...prev,
        savedPhrases: [nextPhrase, ...prev.savedPhrases],
      };
    });
  };

  const handleSaveVocab = (entry: VocabEntry) => {
    let added = false;
    setProgress((prev) => {
      const exists = prev.savedPhrases.some((p) => p.id === entry.id);
      if (exists) {
        return {
          ...prev,
          savedPhrases: prev.savedPhrases.filter((p) => p.id !== entry.id),
        };
      }
      added = true;
      const nextPhrase = createSavedPhrase({
        id: entry.id,
        native: `${entry.word} — “${entry.exampleEn}”`,
        spokenForm: `${entry.ipa}${entry.basicAlternative ? ` · แทน: ${entry.basicAlternative}` : ''}`,
        meaningTh: `${entry.meaningTh} (${entry.exampleTh})`,
        level: entry.level,
        tipTh: entry.usageTipTh,
      });
      return {
        ...prev,
        savedPhrases: [nextPhrase, ...prev.savedPhrases],
      };
    });
    if (added) {
      showToast(`บันทึก “${entry.word}” เข้าชุดทบทวน SRS แล้ว`);
    }
  };

  const handleAddVocabPack = (levels: LevelId[], packNameTh: string) => {
    const candidates = MASTER_VOCABULARY.filter((v) => levels.includes(v.level));
    setProgress((prev) => {
      const existingIds = new Set(prev.savedPhrases.map((p) => p.id));
      const newOnes = candidates
        .filter((v) => !existingIds.has(v.id))
        .map((entry) =>
          createSavedPhrase({
            id: entry.id,
            native: `${entry.word} — “${entry.exampleEn}”`,
            spokenForm: `${entry.ipa}${entry.basicAlternative ? ` · แทน: ${entry.basicAlternative}` : ''}`,
            meaningTh: `${entry.meaningTh} (${entry.exampleTh})`,
            level: entry.level,
            tipTh: entry.usageTipTh,
          })
        );
      return {
        ...prev,
        savedPhrases: [...newOnes, ...prev.savedPhrases],
      };
    });
    showToast(`เพิ่ม ${packNameTh} (${candidates.length} คำ) เข้าชุดทบทวน SRS แล้ว!`);
  };

  const handleCompleteGrammarModule = (moduleId: string, xp: number) => {
    setProgress((prev) => {
      if (prev.completedGrammarIds.includes(moduleId)) return prev;
      const streak = computeUpdatedStreak(prev);
      return {
        ...prev,
        ...streak,
        xp: prev.xp + xp,
        todayMinutes: prev.todayMinutes + 5,
        completedGrammarIds: [...prev.completedGrammarIds, moduleId],
      };
    });
    showToast(`ผ่านแก่นภาษาพูดแล้ว! +${xp} XP`);
  };

  const handleFinishLesson = (res: {
    lessonId: string;
    score: number;
    speakingScore: number;
    xp: number;
    durationMin: number;
  }) => {
    const finishedLesson = LESSONS.find((l) => l.id === res.lessonId);
    setProgress((prev) => {
      const existing = prev.completedLessons[res.lessonId];
      const streak = computeUpdatedStreak(prev);
      const updatedCompleted = {
        ...prev.completedLessons,
        [res.lessonId]: {
          lessonId: res.lessonId,
          bestScore: Math.max(existing?.bestScore ?? 0, res.score),
          speakingScore: Math.max(existing?.speakingScore ?? 0, res.speakingScore),
          completedAt: new Date().toISOString(),
          attempts: (existing?.attempts ?? 0) + 1,
        },
      };

      let nextLevel = prev.currentLevel;
      if (finishedLesson?.isGate) {
        const curIdx = getLevelIndex(finishedLesson.level);
        if (curIdx >= 0 && curIdx + 1 < LEVEL_ORDER.length) {
          const promoted = LEVEL_ORDER[curIdx + 1];
          if (getLevelIndex(promoted) > getLevelIndex(prev.currentLevel)) {
            nextLevel = promoted;
          }
        }
      }

      return {
        ...prev,
        ...streak,
        currentLevel: nextLevel,
        xp: prev.xp + (existing ? Math.round(res.xp * 0.4) : res.xp),
        todayMinutes: prev.todayMinutes + res.durationMin,
        completedLessons: updatedCompleted,
      };
    });

    setActiveLesson(null);
    if (finishedLesson?.isGate && finishedLesson.level !== 'C2') {
      const nextLvl = LEVEL_ORDER[getLevelIndex(finishedLesson.level) + 1];
      showToast(`ยินดีด้วย! คุณปลดล็อกระดับ ${nextLvl} แล้ว 🎉`);
    } else {
      showToast(`บันทึกความคืบหน้าแล้ว +${res.xp} XP`);
    }
  };

  const handlePracticeMinutes = (mins: number, xp: number) => {
    setProgress((prev) => {
      const streak = computeUpdatedStreak(prev);
      return {
        ...prev,
        ...streak,
        todayMinutes: prev.todayMinutes + mins,
        xp: prev.xp + xp,
      };
    });
  };

  const savedPhraseIds = useMemo(
    () => new Set(progress.savedPhrases.map((p) => p.id)),
    [progress.savedPhrases]
  );

  if (!progress.hasCompletedOnboarding) {
    return (
      <>
        <OnboardingHero
          onStartPlacementTest={() => setShowPlacement(true)}
          onSelectDirectLevel={handleSelectDirectLevel}
        />
        {showPlacement && (
          <PlacementModal
            accent={progress.accent}
            onClose={() => setShowPlacement(false)}
            onComplete={handleCompletePlacement}
          />
        )}
      </>
    );
  }

  return (
    <div className="daylight-canvas min-h-dvh flex flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-[#DCE5DB]/82 backdrop-blur-md border-b border-[#5D7360]/12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#6B826E] flex items-center justify-center shadow-sm">
              <span className="font-display font-bold text-[#F5F6F2] text-sm">N</span>
            </div>
            <div>
              <p className="font-display font-bold text-base text-[#2B302A] leading-none">Nativa</p>
              <p className="text-[11px] text-[#5B675C] mt-0.5 hidden sm:block">
                ไต่ระดับอังกฤษสู่ Native
              </p>
            </div>
          </div>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/60 border border-[#5D7360]/12 shrink-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#68806B] text-white shadow-sm'
                      : 'text-[#4F5D50] hover:text-[#2B302A]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.labelTh}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Status Badges */}
          <div className="flex items-center gap-2">
            {!isOnline && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F3DFCC] text-[#734A26]">
                <WifiOff className="w-3 h-3" />
                ออฟไลน์
              </span>
            )}

            {deferredPrompt && !isStandalone && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECCEB4] hover:bg-[#E2BD9E] text-xs font-bold text-[#2B302A] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">ติดตั้งแอป</span>
              </button>
            )}

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 border border-[#5D7360]/14 text-xs font-bold text-[#3C503E] whitespace-nowrap shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-[#68806B]" />
              <span className="font-display">{progress.xp} XP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-10">
        {activeTab === 'path' && (
          <RoadmapView
            progress={progress}
            onStartLesson={(lesson) => setActiveLesson(lesson)}
            onToggleExploreMode={() =>
              setProgress((prev) => ({ ...prev, exploreMode: !prev.exploreMode }))
            }
            onToggleAccent={(accent: AccentId) =>
              setProgress((prev) => ({ ...prev, accent }))
            }
            onOpenPlacement={() => setShowPlacement(true)}
            onOpenGrammarBlueprint={() => setActiveTab('grammar')}
          />
        )}

        {activeTab === 'grammar' && (
          <GrammarBlueprintView
            accent={progress.accent}
            speechRate={progress.speechRate}
            completedGrammarIds={progress.completedGrammarIds}
            onCompleteGrammarModule={handleCompleteGrammarModule}
            onPracticeMinutes={handlePracticeMinutes}
          />
        )}

        {activeTab === 'vocab' && (
          <PhraseVaultView
            phrases={progress.savedPhrases}
            accent={progress.accent}
            speechRate={progress.speechRate}
            onSaveVocab={handleSaveVocab}
            onAddVocabPack={handleAddVocabPack}
            onReviewPhrase={(id, quality) =>
              setProgress((prev) => ({
                ...prev,
                savedPhrases: prev.savedPhrases.map((p) =>
                  p.id === id ? reviewPhraseSRS(p, quality) : p
                ),
              }))
            }
            onDeletePhrase={(id) =>
              setProgress((prev) => ({
                ...prev,
                savedPhrases: prev.savedPhrases.filter((p) => p.id !== id),
              }))
            }
            onPracticeMinutes={handlePracticeMinutes}
          />
        )}

        {activeTab === 'lab' && (
          <NativeLabView
            accent={progress.accent}
            speechRate={progress.speechRate}
            onPracticeMinutes={handlePracticeMinutes}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            progress={progress}
            canInstallPwa={Boolean(deferredPrompt)}
            isStandalone={isStandalone}
            isOnline={isOnline}
            onInstallPwa={handleInstallPwa}
            onUpdateSettings={(patch) => setProgress((prev) => ({ ...prev, ...patch }))}
            onRetakePlacement={() => setShowPlacement(true)}
            onResetAll={() => {
              const fresh = getDefaultProgress();
              setProgress(fresh);
              setActiveTab('path');
            }}
          />
        )}
      </main>

      {/* Mobile Frosted Bottom Navigation Bar (5 Tabs) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#EEF3ED]/92 backdrop-blur-lg border-t border-[#5D7360]/15 pb-safe">
        <div className="max-w-lg mx-auto grid grid-cols-5 px-1 pt-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-2xl transition-colors cursor-pointer ${
                  active ? 'text-[#3B553E]' : 'text-[#6D7A6E]'
                }`}
              >
                <div
                  className={`px-3 py-1 rounded-full transition-colors ${
                    active ? 'bg-[#DCE8DB]' : 'bg-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-semibold">{item.shortTh}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Fullscreen Interactive Lesson Player */}
      {activeLesson && (
        <LessonPlayer
          lesson={activeLesson}
          accent={progress.accent}
          speechRate={progress.speechRate}
          savedPhraseIds={savedPhraseIds}
          onSaveContrast={handleSaveContrast}
          onClose={() => setActiveLesson(null)}
          onFinish={handleFinishLesson}
        />
      )}

      {/* Placement Test Modal */}
      {showPlacement && (
        <PlacementModal
          accent={progress.accent}
          onClose={() => setShowPlacement(false)}
          onComplete={handleCompletePlacement}
        />
      )}

      {/* Floating Calm Toast */}
      {toastTh && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#2C332C] text-[#F5F6F2] text-xs sm:text-sm font-semibold shadow-xl animate-fade-up">
          {toastTh}
        </div>
      )}
    </div>
  );
}

export default App;
