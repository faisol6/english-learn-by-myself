import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import type { AccentId, Lesson, NativeContrast } from '../types';
import { speakText, stopSpeaking } from '../utils/speech';
import { SpeakingStudioCard } from './SpeakingStudioCard';

interface LessonPlayerProps {
  lesson: Lesson;
  accent: AccentId;
  speechRate: number;
  savedPhraseIds: Set<string>;
  onSaveContrast: (contrast: NativeContrast, level: Lesson['level']) => void;
  onClose: () => void;
  onFinish: (result: {
    lessonId: string;
    score: number;
    speakingScore: number;
    xp: number;
    durationMin: number;
  }) => void;
}

type StageId = 'contrast' | 'listening' | 'chunks' | 'speaking' | 'roleplay' | 'summary';

const STAGE_ORDER: StageId[] = ['contrast', 'listening', 'chunks', 'speaking', 'roleplay'];
const STAGE_LABELS: Record<Exclude<StageId, 'summary'>, string> = {
  contrast: '1. Native Contrast',
  listening: '2. ฟังจับจังหวะ',
  chunks: '3. ประกอบประโยค',
  speaking: '4. ฝึกพูด Shadowing',
  roleplay: '5. จำลองบทสนทนา',
};

export function LessonPlayer({
  lesson,
  accent,
  speechRate,
  savedPhraseIds,
  onSaveContrast,
  onClose,
  onFinish,
}: LessonPlayerProps) {
  const [stage, setStage] = useState<StageId>('contrast');
  const [contrastIdx, setContrastIdx] = useState(0);

  // Listening state
  const [listenSelected, setListenSelected] = useState<number | null>(null);
  const [listenCorrect, setListenCorrect] = useState(false);

  // Chunk builder state
  const shuffledChunks = useMemo(() => {
    const indexed = lesson.chunkBuild.chunks.map((text, idx) => ({ id: `${idx}-${text}`, text }));
    // Deterministic gentle shuffle so target order isn't immediately obvious
    return [...indexed].sort((a, b) => a.text.localeCompare(b.text));
  }, [lesson.chunkBuild.chunks]);

  const [pickedChunkIds, setPickedChunkIds] = useState<string[]>([]);
  const [chunkStatus, setChunkStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Speaking state
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillScores, setDrillScores] = useState<Record<string, number>>({});

  // Roleplay state
  const [turnIdx, setTurnIdx] = useState(0);
  const [turnSelection, setTurnSelection] = useState<number | null>(null);
  const [roleplayNativeCount, setRoleplayNativeCount] = useState(0);

  const stageProgressIndex = STAGE_ORDER.indexOf(stage === 'summary' ? 'roleplay' : stage);
  const overallProgressPct =
    stage === 'summary' ? 100 : Math.round(((stageProgressIndex + 0.4) / STAGE_ORDER.length) * 100);

  const handlePlay = (text: string, rate = speechRate) => {
    speakText(text, { accent, rate });
  };

  // Chunk builder helpers
  const pickedChunks = pickedChunkIds
    .map((id) => shuffledChunks.find((c) => c.id === id))
    .filter((c): c is { id: string; text: string } => Boolean(c));

  const builtSentence = pickedChunks.map((c) => c.text).join(' ');

  const handleToggleChunk = (id: string) => {
    setChunkStatus('idle');
    setPickedChunkIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCheckChunks = () => {
    const cleanBuilt = builtSentence.trim().toLowerCase();
    const cleanTarget = lesson.chunkBuild.targetSentence.trim().toLowerCase();
    if (cleanBuilt === cleanTarget) {
      setChunkStatus('correct');
      handlePlay(lesson.chunkBuild.targetSentence, speechRate);
    } else {
      setChunkStatus('wrong');
    }
  };

  // Compute final summary scores
  const speakingScoreValues = Object.values(drillScores);
  const avgSpeakingScore = speakingScoreValues.length
    ? Math.round(speakingScoreValues.reduce((a, b) => a + b, 0) / speakingScoreValues.length)
    : 82;

  const finalScore = Math.min(
    100,
    Math.round(
      (listenCorrect ? 25 : 15) +
        (chunkStatus === 'correct' ? 25 : 15) +
        avgSpeakingScore * 0.25 +
        (roleplayNativeCount / Math.max(1, lesson.roleplay.length)) * 25
    )
  );

  const handleCompleteLesson = () => {
    stopSpeaking();
    onFinish({
      lessonId: lesson.id,
      score: finalScore,
      speakingScore: avgSpeakingScore,
      xp: lesson.xp,
      durationMin: lesson.durationMin,
    });
  };

  return (
    <div className="fixed inset-0 z-50 daylight-canvas flex flex-col">
      {/* Top Bar */}
      <header className="max-w-2xl w-full mx-auto px-5 pt-5 pb-3 flex items-center gap-3.5">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onClose();
          }}
          aria-label="ออกจากบทเรียน"
          className="w-10 h-10 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#3D463E] shrink-0 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-xs font-semibold text-[#515E52] mb-1.5">
            <span className="truncate">
              {lesson.level} · {stage === 'summary' ? 'สรุปผลบทเรียน' : STAGE_LABELS[stage]}
            </span>
            <span>{overallProgressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/65 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#68806B] transition-all duration-300"
              style={{ width: `${overallProgressPct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-5 py-3 overflow-y-auto pb-10">
        {/* STAGE 1: NATIVE CONTRAST */}
        {stage === 'contrast' && (() => {
          const item = lesson.contrasts[contrastIdx];
          const isSaved = savedPhraseIds.has(item.id);
          return (
            <div key={item.id} className="matte-card rounded-[28px] p-5 sm:p-7 space-y-5 animate-fade-up">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E3EBE2] text-[#455947]">
                  เปรียบเทียบภาษาตำรา vs เจ้าของภาษา ({contrastIdx + 1}/{lesson.contrasts.length})
                </span>
                <button
                  type="button"
                  onClick={() => onSaveContrast(item, lesson.level)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#E2EFE2] text-[#3A603E]'
                      : 'bg-white text-[#536054] hover:bg-[#EEF2ED] border border-[#5D7360]/15'
                  }`}
                >
                  {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  <span>{isSaved ? 'เก็บในคลังแล้ว' : 'เก็บเข้าคลัง'}</span>
                </button>
              </div>

              {/* Textbook vs Native */}
              <div className="space-y-3">
                <div className="rounded-2xl bg-[#F2F1EE] border border-[#2B302A]/8 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#847C73]">
                    แบบตำรา / แปลตรงตัว (Textbook)
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-[#6A655F] line-through decoration-[#B8AFA6]">
                    “{item.textbook}”
                  </p>
                </div>

                <div className="rounded-2xl bg-[#EAF1E9] border border-[#68806B]/30 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#466349]">
                      แบบเจ้าของภาษาใช้จริง (Native)
                    </p>
                    <button
                      type="button"
                      onClick={() => handlePlay(item.native, speechRate)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#68806B] hover:bg-[#576E5A] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>ฟังเสียง</span>
                    </button>
                  </div>
                  <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#262C26] leading-snug">
                    “{item.native}”
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-[#4B684E]">
                    เสียงเชื่อมเวลาพูดจริง: {item.spokenForm}
                  </p>
                  <p className="text-xs font-mono text-[#6A776B] mt-0.5">{item.ipa}</p>
                  <p className="mt-3 pt-3 border-t border-[#5D7360]/15 text-sm text-[#39443A]">
                    ความหมาย: <span className="font-semibold">{item.meaningTh}</span>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7EFE6] border border-[#DFC2A8]/50 p-4 text-xs sm:text-sm text-[#574534] leading-relaxed">
                <span className="font-bold text-[#423223]">💡 ทำไม Native พูดแบบนี้: </span>
                {item.linkingTipTh}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => handlePlay(item.native, 0.74)}
                  className="text-xs font-semibold px-4 py-2.5 rounded-full bg-white border border-[#5D7360]/15 text-[#475448] hover:bg-[#EEF2ED] cursor-pointer"
                >
                  ฟังช้า 0.75x
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    if (contrastIdx + 1 < lesson.contrasts.length) {
                      setContrastIdx((c) => c + 1);
                    } else {
                      setStage('listening');
                    }
                  }}
                  className="sand-pill-btn px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {contrastIdx + 1 < lesson.contrasts.length ? 'วลีถัดไป' : 'ไปขั้นฟังจับจังหวะ'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* STAGE 2: LISTENING & RHYTHM */}
        {stage === 'listening' && (
          <div className="matte-card rounded-[28px] p-5 sm:p-7 space-y-5 animate-fade-up">
            <div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E3EBE2] text-[#455947]">
                ฝึกหูฟังจังหวะจริง
              </span>
              <h2 className="mt-3 text-lg sm:text-xl font-bold text-[#2B302A]">
                {lesson.listening.promptTh}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C695D] mt-1">
                บริบท: {lesson.listening.contextTh}
              </p>
            </div>

            <div className="rounded-2xl bg-[#ECF2EB] p-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePlay(lesson.listening.audioText, speechRate)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#68806B] hover:bg-[#576E5A] text-white text-sm font-semibold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>กดฟังเสียง Native</span>
              </button>
              <button
                type="button"
                onClick={() => handlePlay(lesson.listening.audioText, 0.72)}
                className="px-4 py-2.5 rounded-full bg-white text-xs font-semibold text-[#475448] border border-[#5D7360]/15 cursor-pointer"
              >
                ช้าลง 0.75x
              </button>
              <button
                type="button"
                onClick={() => handlePlay(lesson.listening.audioText, 1.12)}
                className="px-4 py-2.5 rounded-full bg-white text-xs font-semibold text-[#475448] border border-[#5D7360]/15 cursor-pointer"
              >
                เร็วแบบ Native 1.12x
              </button>
            </div>

            <div className="space-y-2.5">
              {lesson.listening.options.map((opt, idx) => {
                const isSelected = listenSelected === idx;
                const isCorrectOpt = idx === lesson.listening.correctIndex;
                const revealed = listenSelected !== null;

                let cardStyle = 'bg-white/80 hover:bg-white border-[#5D7360]/15';
                if (revealed && isCorrectOpt) {
                  cardStyle = 'bg-[#E1EFE1] border-[#4F7853]';
                } else if (revealed && isSelected && !isCorrectOpt) {
                  cardStyle = 'bg-[#F8E7E2] border-[#BF6A54]';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={revealed}
                    onClick={() => {
                      setListenSelected(idx);
                      setListenCorrect(idx === lesson.listening.correctIndex);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all text-sm sm:text-base font-medium text-[#2B302A] ${cardStyle} ${
                      revealed ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {listenSelected !== null && (
              <div className="rounded-2xl bg-[#EEF3ED] p-4 space-y-2 animate-fade-up">
                <p className="text-xs font-bold text-[#3D5540]">
                  {listenCorrect ? '✓ จับจังหวะได้แม่นมาก!' : 'ฟังเฉลยกันครับ'}
                </p>
                <p className="text-xs text-[#4C584D] italic">“{lesson.listening.audioText}”</p>
                <p className="text-xs sm:text-sm text-[#4A574B] leading-relaxed">
                  {lesson.listening.explanationTh}
                </p>
              </div>
            )}

            <div className="flex justify-end pt-1">
              <button
                type="button"
                disabled={listenSelected === null}
                onClick={() => {
                  stopSpeaking();
                  setStage('chunks');
                }}
                className={`sand-pill-btn px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 ${
                  listenSelected === null ? 'opacity-45 pointer-events-none' : 'cursor-pointer'
                }`}
              >
                <span>ไปขั้นประกอบประโยค</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: CHUNK BUILDER */}
        {stage === 'chunks' && (
          <div className="matte-card rounded-[28px] p-5 sm:p-7 space-y-5 animate-fade-up">
            <div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E3EBE2] text-[#455947]">
                คิดเป็นก้อนคำ (Chunking)
              </span>
              <h2 className="mt-3 text-lg sm:text-xl font-bold text-[#2B302A]">
                {lesson.chunkBuild.promptTh}
              </h2>
              <p className="text-xs sm:text-sm text-[#5C695D] mt-1">
                สถานการณ์: {lesson.chunkBuild.situationTh}
              </p>
            </div>

            {/* Answer Drop Area */}
            <div className="min-h-[84px] rounded-2xl bg-white border-2 border-dashed border-[#A8B9A9] p-4 flex flex-wrap items-center gap-2">
              {pickedChunks.length === 0 ? (
                <span className="text-xs sm:text-sm text-[#849185]">
                  แตะก้อนคำด้านล่างเรียงให้เป็นประโยคธรรมชาติ...
                </span>
              ) : (
                pickedChunks.map((chunk) => (
                  <button
                    key={chunk.id}
                    type="button"
                    onClick={() => handleToggleChunk(chunk.id)}
                    className="px-3.5 py-2 rounded-xl bg-[#68806B] text-white text-sm font-semibold shadow-sm hover:bg-[#566C59] cursor-pointer"
                  >
                    {chunk.text}
                  </button>
                ))
              )}
            </div>

            {/* Available Chunks */}
            <div className="flex flex-wrap gap-2">
              {shuffledChunks.map((chunk) => {
                const used = pickedChunkIds.includes(chunk.id);
                return (
                  <button
                    key={chunk.id}
                    type="button"
                    disabled={used}
                    onClick={() => handleToggleChunk(chunk.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                      used
                        ? 'bg-[#E6ECE5] border-transparent text-transparent select-none'
                        : 'bg-[#F8F9F6] hover:bg-white border-[#5D7360]/20 text-[#2B302A] shadow-sm cursor-pointer'
                    }`}
                  >
                    {chunk.text}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#616E62]">คำใบ้: {lesson.chunkBuild.hintTh}</p>

            {chunkStatus === 'correct' && (
              <div className="rounded-2xl bg-[#E2F0E2] border border-[#5B825F]/30 p-4 flex items-center justify-between gap-3 animate-fade-up">
                <div>
                  <p className="text-xs font-bold text-[#355A39]">✓ เรียงเป็นธรรมชาติเป๊ะเลย!</p>
                  <p className="font-display font-bold text-sm text-[#263227] mt-0.5">
                    “{lesson.chunkBuild.targetSentence}”
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handlePlay(lesson.chunkBuild.targetSentence, speechRate)}
                  className="p-2.5 rounded-full bg-[#68806B] text-white shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            )}

            {chunkStatus === 'wrong' && (
              <div className="rounded-2xl bg-[#F8E7E2] p-3.5 text-xs text-[#9C4C35] animate-fade-up">
                ยังไม่เป๊ะนิดนึงครับ ลองแตะคำข้างบนเพื่อสลับลำดับใหม่ หรือกดดูคำใบ้ด้านบนได้เลย
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setPickedChunkIds([]);
                  setChunkStatus('idle');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#576458] hover:text-[#2B302A] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ล้างคำตอบ</span>
              </button>

              {chunkStatus === 'correct' ? (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setStage('speaking');
                  }}
                  className="sand-pill-btn px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>ไปห้องฝึกพูด Shadowing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={pickedChunks.length !== lesson.chunkBuild.chunks.length}
                  onClick={handleCheckChunks}
                  className={`sand-pill-btn px-6 py-3 rounded-full font-bold text-sm ${
                    pickedChunks.length !== lesson.chunkBuild.chunks.length
                      ? 'opacity-45 pointer-events-none'
                      : 'cursor-pointer'
                  }`}
                >
                  ตรวจประโยค
                </button>
              )}
            </div>
          </div>
        )}

        {/* STAGE 4: SHADOWING & SPEAKING STUDIO */}
        {stage === 'speaking' && (() => {
          const drill = lesson.speakingDrills[drillIdx];
          const scored = drillScores[drill.id] !== undefined;
          return (
            <div className="matte-card rounded-[28px] p-5 sm:p-7 space-y-5 animate-fade-up">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E3EBE2] text-[#455947]">
                  ฝึกพูด Shadowing ({drillIdx + 1}/{lesson.speakingDrills.length})
                </span>
                {scored && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3F6944]">
                    <CheckCircle2 className="w-4 h-4" />
                    คะแนนรอบนี้ {drillScores[drill.id]}%
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#576458]">
                ฟังเสียงต้นแบบ 1–2 รอบ แล้วกดไมค์พูดเลียนแบบจังหวะหนัก-เบาให้ใกล้เคียงเจ้าของภาษาที่สุด
              </p>

              <SpeakingStudioCard
                targetText={drill.text}
                spokenCue={drill.spokenCue}
                ipa={drill.ipa}
                meaningTh={drill.meaningTh}
                tipTh={drill.tipTh}
                accent={accent}
                defaultRate={speechRate}
                onScored={(score) =>
                  setDrillScores((prev) => ({
                    ...prev,
                    [drill.id]: Math.max(prev[drill.id] ?? 0, score),
                  }))
                }
              />

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    if (drillIdx + 1 < lesson.speakingDrills.length) {
                      setDrillIdx((d) => d + 1);
                    } else {
                      setStage('roleplay');
                    }
                  }}
                  className="sand-pill-btn px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {drillIdx + 1 < lesson.speakingDrills.length
                      ? 'ประโยคฝึกพูดถัดไป'
                      : 'ไปด่านจำลองบทสนทนา'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* STAGE 5: REAL-LIFE ROLEPLAY */}
        {stage === 'roleplay' && (() => {
          const turn = lesson.roleplay[turnIdx];
          const chosenOption = turnSelection !== null ? turn.options[turnSelection] : null;
          return (
            <div key={`${turn.partnerName}-${turnIdx}`} className="matte-card rounded-[28px] p-5 sm:p-7 space-y-5 animate-fade-up">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E3EBE2] text-[#455947]">
                  จำลองบทสนทนาจริง (รอบที่ {turnIdx + 1}/{lesson.roleplay.length})
                </span>
                <span className="text-xs text-[#616E62]">{turn.partnerRole}</span>
              </div>

              {/* Partner Dialogue Bubble */}
              <div className="rounded-2xl bg-[#ECF2EB] border border-[#68806B]/20 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-display font-bold text-sm text-[#3F5342]">
                    {turn.partnerName}
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePlay(turn.partnerLine, speechRate)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#68806B] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>ฟังเสียงคู่สนทนา</span>
                  </button>
                </div>
                <p className="font-display text-base sm:text-lg font-bold text-[#2B302A] leading-snug">
                  “{turn.partnerLine}”
                </p>
                <p className="text-xs text-[#5E6B5F] mt-1.5">{turn.partnerLineTh}</p>
              </div>

              <div>
                <p className="text-sm font-bold text-[#2B302A] mb-3">{turn.promptTh}</p>
                <div className="space-y-2.5">
                  {turn.options.map((opt, idx) => {
                    const isPicked = turnSelection === idx;
                    const revealed = turnSelection !== null;
                    let toneBadge = '';
                    if (revealed) {
                      toneBadge =
                        opt.tone === 'native'
                          ? 'Native ธรรมชาติ'
                          : opt.tone === 'textbook'
                            ? 'แบบตำรา'
                            : 'ยังไม่ธรรมชาติ';
                    }

                    return (
                      <button
                        key={opt.text}
                        type="button"
                        disabled={revealed}
                        onClick={() => {
                          setTurnSelection(idx);
                          if (opt.tone === 'native') {
                            setRoleplayNativeCount((c) => c + 1);
                          }
                          handlePlay(opt.text, speechRate);
                        }}
                        className={`w-full text-left p-4 rounded-2xl border transition-all ${
                          revealed && opt.tone === 'native'
                            ? 'bg-[#E2EFE2] border-[#507A55]'
                            : revealed && isPicked
                              ? 'bg-[#F8E9DF] border-[#C98657]'
                              : 'bg-white/85 hover:bg-white border-[#5D7360]/15 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm sm:text-base font-medium text-[#2B302A]">
                            “{opt.text}”
                          </p>
                          {revealed && (
                            <span
                              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                                opt.tone === 'native'
                                  ? 'bg-[#5A7E5F] text-white'
                                  : opt.tone === 'textbook'
                                    ? 'bg-[#E9DFD4] text-[#6B543D]'
                                    : 'bg-[#F0D5CD] text-[#8E412F]'
                              }`}
                            >
                              {toneBadge}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {chosenOption && (
                <div className="rounded-2xl bg-[#EEF3ED] p-4 text-xs sm:text-sm text-[#3F4E40] leading-relaxed animate-fade-up">
                  <span className="font-bold">โค้ชภาษาแนะนำ: </span>
                  {chosenOption.feedbackTh}
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  disabled={turnSelection === null}
                  onClick={() => {
                    stopSpeaking();
                    if (turnIdx + 1 < lesson.roleplay.length) {
                      setTurnIdx((t) => t + 1);
                      setTurnSelection(null);
                    } else {
                      setStage('summary');
                    }
                  }}
                  className={`sand-pill-btn px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 ${
                    turnSelection === null ? 'opacity-45 pointer-events-none' : 'cursor-pointer'
                  }`}
                >
                  <span>
                    {turnIdx + 1 < lesson.roleplay.length ? 'โต้ตอบรอบถัดไป' : 'สรุปผลบทเรียน'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })()}

        {/* STAGE 6: SUMMARY */}
        {stage === 'summary' && (
          <div className="matte-card rounded-[32px] p-6 sm:p-8 text-center space-y-5 animate-fade-up">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-[#E2EFE2] flex items-center justify-center text-[#4B6F4F]">
              <Trophy className="w-8 h-8" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-[#F3DFCC] text-[#6C4725]">
                <Sparkles className="w-3.5 h-3.5" />
                {lesson.isGate ? `ผ่านด่านเลื่อนระดับ ${lesson.focusTag}!` : 'จบบทเรียนเรียบร้อย!'}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#2B302A]">
                ยอดเยี่ยมมาก!
              </h2>
              <p className="text-sm text-[#586559] mt-1">{lesson.titleTh}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#EEF3ED] p-3.5">
                <p className="text-[11px] text-[#5C695D]">คะแนนรวม</p>
                <p className="font-display font-extrabold text-2xl text-[#2B302A] mt-0.5">
                  {finalScore}%
                </p>
              </div>
              <div className="rounded-2xl bg-[#EEF3ED] p-3.5">
                <p className="text-[11px] text-[#5C695D]">การออกเสียง</p>
                <p className="font-display font-extrabold text-2xl text-[#4B6F4F] mt-0.5">
                  {avgSpeakingScore}%
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5E8DC] p-3.5">
                <p className="text-[11px] text-[#6E5338]">ได้รับ XP</p>
                <p className="font-display font-extrabold text-2xl text-[#5F3F20] mt-0.5">
                  +{lesson.xp}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCompleteLesson}
              className="sand-pill-btn w-full py-4 px-6 rounded-full font-bold text-base cursor-pointer"
            >
              บันทึกความคืบหน้าและกลับสู่เส้นทาง
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
