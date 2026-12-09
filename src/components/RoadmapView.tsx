import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  Compass,
  Flame,
  Lock,
  Mic,
  Play,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { getLevelIndex, LESSONS, LEVEL_META, TIERS } from '../data/curriculum';
import { GRAMMAR_MODULES } from '../data/grammarBlueprint';
import type { AccentId, Lesson, UserProgress } from '../types';

interface RoadmapViewProps {
  progress: UserProgress;
  onStartLesson: (lesson: Lesson) => void;
  onToggleExploreMode: () => void;
  onToggleAccent: (accent: AccentId) => void;
  onOpenPlacement: () => void;
  onOpenGrammarBlueprint: () => void;
}

export function RoadmapView({
  progress,
  onStartLesson,
  onToggleExploreMode,
  onToggleAccent,
  onOpenPlacement,
  onOpenGrammarBlueprint,
}: RoadmapViewProps) {
  const placedIdx = getLevelIndex(progress.placedLevel);

  // Determine which lessons are unlocked in strict step-by-step mode:
  // - All lessons below placedLevel are unlocked (reviewable)
  // - The first lesson of placedLevel is unlocked
  // - Each subsequent lesson unlocks once the previous lesson is completed
  const isLessonUnlocked = (lesson: Lesson, globalIdx: number): boolean => {
    if (progress.exploreMode) return true;
    if (progress.completedLessons[lesson.id]) return true;
    const lessonLevelIdx = getLevelIndex(lesson.level);
    if (lessonLevelIdx < placedIdx) return true;
    if (globalIdx === 0) return true;
    // First lesson of placedLevel is always unlocked
    const firstOfPlaced = LESSONS.findIndex((l) => l.level === progress.placedLevel);
    if (globalIdx === firstOfPlaced) return true;
    const prevLesson = LESSONS[globalIdx - 1];
    return Boolean(prevLesson && progress.completedLessons[prevLesson.id]);
  };

  // Find the next recommended lesson
  const nextRecommended =
    LESSONS.find(
      (l, idx) =>
        isLessonUnlocked(l, idx) &&
        !progress.completedLessons[l.id] &&
        getLevelIndex(l.level) >= placedIdx
    ) ??
    LESSONS.find((l) => !progress.completedLessons[l.id]) ??
    LESSONS[LESSONS.length - 1];

  const completedCount = Object.keys(progress.completedLessons).length;
  const totalLessons = LESSONS.length;
  const dailyPct = Math.min(100, Math.round((progress.todayMinutes / progress.dailyGoalMinutes) * 100));
  const currentLevelMeta = LEVEL_META[progress.currentLevel];

  return (
    <div className="space-y-6 pb-8 animate-fade-up">
      {/* Calm Hero Status & Continue Card */}
      <section className="matte-card rounded-[28px] p-5 sm:p-7 relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#ECCEB4]/35 blur-2xl"
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-xs font-extrabold px-3 py-1 rounded-full bg-[#68806B] text-white">
                ระดับปัจจุบัน {progress.currentLevel}
              </span>
              <span className="text-xs font-medium text-[#576458]">
                {currentLevelMeta.nameEn} · {currentLevelMeta.nameTh}
              </span>
            </div>
            <h1 className="mt-2.5 text-xl sm:text-2xl font-bold text-[#2B302A] leading-snug">
              ก้าวต่อไป: {nextRecommended.titleTh}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#586459] max-w-xl">
              {nextRecommended.subtitleTh}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onStartLesson(nextRecommended)}
            className="sand-pill-btn shrink-0 px-6 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>เริ่มฝึกขั้นนี้</span>
          </button>
        </div>

        {/* Compact metrics strip */}
        <div className="relative z-10 mt-5 pt-4 border-t border-[#5D7360]/12 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#EEF3ED]/90 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5B685C]">
              <Flame className="w-3.5 h-3.5 text-[#C67B48]" />
              <span>ต่อเนื่อง</span>
            </div>
            <p className="mt-1 font-display font-bold text-lg text-[#2B302A]">
              {progress.streakDays} <span className="text-xs font-normal text-[#606D61]">วัน</span>
            </p>
          </div>

          <div className="rounded-2xl bg-[#EEF3ED]/90 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5B685C]">
              <Clock className="w-3.5 h-3.5 text-[#5D7360]" />
              <span>เป้าหมายวันนี้</span>
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <p className="font-display font-bold text-lg text-[#2B302A]">
                {progress.todayMinutes}
                <span className="text-xs font-normal text-[#606D61]">
                  /{progress.dailyGoalMinutes}น.
                </span>
              </p>
              <span className="text-[11px] font-semibold text-[#5D7360]">{dailyPct}%</span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EEF3ED]/90 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#5B685C]">
              <Award className="w-3.5 h-3.5 text-[#68806B]" />
              <span>เส้นทาง Native</span>
            </div>
            <p className="mt-1 font-display font-bold text-lg text-[#2B302A]">
              {completedCount}
              <span className="text-xs font-normal text-[#606D61]">/{totalLessons} ด่าน</span>
            </p>
          </div>
        </div>
      </section>

      {/* Spoken Core Blueprint Quick-Entry Banner */}
      <button
        type="button"
        onClick={onOpenGrammarBlueprint}
        className="w-full text-left matte-card rounded-[24px] p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-white/95 transition-all cursor-pointer group"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#E4EDE3] flex items-center justify-center text-[#455F48] shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#2B302A]">
                ปูเบสิคแก่นภาษาพูดก่อนไต่ระดับ
              </span>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3DFCC] text-[#6B4624]">
                {GRAMMAR_MODULES.filter((m) => progress.completedGrammarIds.includes(m.id)).length}/{GRAMMAR_MODULES.length} แผ่น
              </span>
            </div>
            <p className="text-xs text-[#59665A] mt-0.5 leading-relaxed">
              กฎเหล็ก 3 ข้อ · Have/Has/Had · อดีต vs อนาคต · Do/Does/Did & Not · ขอร้อง & แนะนำ · Just/If/The/As a · There is/-ing-ed · Be/Have been/In-On-At
            </p>
          </div>
        </div>
        <ArrowRight className="w-5 h-5 text-[#5D7360] shrink-0 transition-transform group-hover:translate-x-0.5" />
      </button>

      {/* Quick Control Bar: Accent + Step-by-Step vs Explore */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
        <div className="inline-flex items-center p-1 rounded-full bg-white/65 border border-[#5D7360]/12">
          {(['en-US', 'en-GB'] as AccentId[]).map((acc) => (
            <button
              key={acc}
              type="button"
              onClick={() => onToggleAccent(acc)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                progress.accent === acc
                  ? 'bg-[#68806B] text-white shadow-sm'
                  : 'text-[#525E53] hover:text-[#2B302A]'
              }`}
            >
              {acc === 'en-US' ? 'US American' : 'UK British'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPlacement}
            className="text-xs font-semibold px-3.5 py-2 rounded-full bg-white/65 hover:bg-white text-[#485549] border border-[#5D7360]/12 transition-colors cursor-pointer"
          >
            วัดระดับใหม่
          </button>
          <button
            type="button"
            onClick={onToggleExploreMode}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
              progress.exploreMode
                ? 'bg-[#ECCEB4]/75 border-[#CFA887] text-[#2B302A]'
                : 'bg-white/65 hover:bg-white border-[#5D7360]/12 text-[#485549]'
            }`}
          >
            {progress.exploreMode ? (
              <>
                <Unlock className="w-3.5 h-3.5" />
                <span>เปิดทุกด่านแล้ว</span>
              </>
            ) : (
              <>
                <Compass className="w-3.5 h-3.5" />
                <span>โหมดไต่ทีละขั้น</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3 Sculptural Tier Sections */}
      <div className="space-y-8">
        {TIERS.map((tier) => {
          const tierLessons = LESSONS.filter((l) => l.tier === tier.id);
          const tierCompleted = tierLessons.filter((l) => progress.completedLessons[l.id]).length;

          return (
            <section key={tier.id} className="space-y-4">
              {/* Tier Architectural Banner */}
              <div className="matte-card rounded-[26px] p-4 sm:p-5 flex items-center gap-4 sm:gap-5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#DCE4DB] shrink-0 shadow-sm">
                  <img
                    src={tier.image}
                    alt={tier.labelTh}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-extrabold text-lg sm:text-xl text-[#2B302A]">
                        {tier.range}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E3EBE2] text-[#475A49]">
                        {tier.labelTh}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#5C6D5E]">
                      {tierCompleted}/{tierLessons.length} บทเรียน
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#576358] mt-1 leading-relaxed">
                    {tier.descriptionTh}
                  </p>
                  <div className="mt-2.5 h-1.5 rounded-full bg-[#DFE7DE] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#6B826E] transition-all duration-500"
                      style={{
                        width: `${Math.round((tierCompleted / Math.max(1, tierLessons.length)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Stepping-Stone Lesson Path */}
              <div className="relative pl-6 sm:pl-8 space-y-3.5">
                {/* Vertical connector line */}
                <div
                  aria-hidden
                  className="absolute left-2.5 sm:left-3.5 top-4 bottom-4 w-0.5 bg-[#BDCCBE]"
                />

                {tierLessons.map((lesson) => {
                  const globalIdx = LESSONS.findIndex((l) => l.id === lesson.id);
                  const unlocked = isLessonUnlocked(lesson, globalIdx);
                  const result = progress.completedLessons[lesson.id];
                  const isRecommended = nextRecommended.id === lesson.id;

                  return (
                    <div key={lesson.id} className="relative">
                      {/* Step Node Indicator */}
                      <div
                        className={`absolute -left-6 sm:-left-8 top-6 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                          result
                            ? 'bg-[#637B66] border-[#637B66] text-white'
                            : isRecommended
                              ? 'bg-[#ECCEB4] border-[#637B66] text-[#2B302A]'
                              : unlocked
                                ? 'bg-[#F7F8F5] border-[#8BA08D] text-[#5B6D5D]'
                                : 'bg-[#DFE6DE] border-[#BCC8BC] text-[#8B978C]'
                        }`}
                      >
                        {result ? (
                          <Check className="w-3 h-3 stroke-[3]" />
                        ) : unlocked ? (
                          <span className="font-display text-[10px] font-bold">
                            {lesson.stepNumber}
                          </span>
                        ) : (
                          <Lock className="w-2.5 h-2.5" />
                        )}
                      </div>

                      {/* Lesson Card */}
                      <button
                        type="button"
                        disabled={!unlocked}
                        onClick={() => unlocked && onStartLesson(lesson)}
                        className={`w-full text-left rounded-[22px] p-4 sm:p-5 border transition-all ${
                          isRecommended
                            ? 'bg-[#FAFAF7] border-[#68806B] shadow-md ring-1 ring-[#68806B]/20 cursor-pointer hover:-translate-y-0.5'
                            : unlocked
                              ? 'bg-white/80 hover:bg-white border-[#5D7360]/14 cursor-pointer hover:shadow-sm'
                              : 'bg-white/40 border-[#5D7360]/8 opacity-70 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-display text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-[#E6EEE5] text-[#3F5342]">
                              {lesson.level}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                                lesson.isGate
                                  ? 'bg-[#F3DFCC] text-[#6E4927]'
                                  : 'bg-[#EEF2ED] text-[#566457]'
                              }`}
                            >
                              {lesson.isGate ? `★ ${lesson.focusTag}` : lesson.focusTag}
                            </span>
                            {isRecommended && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4D6850]">
                                <Sparkles className="w-3 h-3" />
                                แนะนำถัดไป
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2 text-xs text-[#616E62]">
                            <span>{lesson.durationMin} นาที</span>
                            <span>·</span>
                            <span className="font-semibold text-[#536855]">+{lesson.xp} XP</span>
                          </div>
                        </div>

                        <h3 className="mt-2 font-bold text-base sm:text-lg text-[#2B302A]">
                          {lesson.titleTh}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5A665B] mt-0.5 leading-relaxed">
                          {lesson.subtitleTh}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          {result ? (
                            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#4D6450]">
                              <span className="inline-flex items-center gap-1">
                                <Check className="w-3.5 h-3.5" />
                                ผ่านแล้ว · คะแนนรวม {result.bestScore}%
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#637064]">
                                <Mic className="w-3.5 h-3.5" />
                                การพูด {result.speakingScore}%
                              </span>
                            </div>
                          ) : unlocked ? (
                            <span className="text-xs font-semibold text-[#556B57]">
                              5 ขั้นตอน: เปรียบเทียบ Native · ฟัง · ประกอบประโยค · ฝึกพูด · จำลองบทสนทนา
                            </span>
                          ) : (
                            <span className="text-xs text-[#79857A]">
                              ผ่านด่านก่อนหน้าเพื่อปลดล็อก (หรือเปิดโหมดสำรวจอิสระด้านบน)
                            </span>
                          )}

                          {unlocked && (
                            <span
                              className={`text-xs font-bold px-3.5 py-1.5 rounded-full ${
                                isRecommended
                                  ? 'bg-[#ECCEB4] text-[#2B302A]'
                                  : 'bg-[#E9EFE8] text-[#3F5342]'
                              }`}
                            >
                              {result ? 'ทบทวน' : 'เริ่มเรียน'}
                            </span>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
