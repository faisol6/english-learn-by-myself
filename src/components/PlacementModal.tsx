import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Volume2, X } from 'lucide-react';
import { LEVEL_META, TIERS } from '../data/curriculum';
import { evaluatePlacement, PLACEMENT_QUESTIONS } from '../data/placementTest';
import type { AccentId, LevelId } from '../types';
import { speakText, stopSpeaking } from '../utils/speech';

interface PlacementModalProps {
  accent: AccentId;
  onClose: () => void;
  onComplete: (level: LevelId, scorePercent: number) => void;
}

export function PlacementModal({ accent, onClose, onComplete }: PlacementModalProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion = PLACEMENT_QUESTIONS[index];
  const selectedChoice = currentQuestion ? answers[currentQuestion.id] : undefined;
  const progressPct = Math.round(((index + (finished ? 1 : 0)) / PLACEMENT_QUESTIONS.length) * 100);

  const handlePlayAudio = (text: string, rate = 0.96) => {
    speakText(text, {
      accent,
      rate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleSelectOption = (optIndex: number) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIndex }));
  };

  const handleNext = () => {
    stopSpeaking();
    if (index + 1 < PLACEMENT_QUESTIONS.length) {
      setIndex((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const result = evaluatePlacement(answers);
    const meta = LEVEL_META[result.level];
    const tier = TIERS.find((t) => t.id === meta.tier) ?? TIERS[0];

    return (
      <div className="fixed inset-0 z-50 daylight-canvas flex items-center justify-center p-4 overflow-y-auto">
        <div className="matte-card w-full max-w-lg rounded-[32px] p-6 sm:p-8 text-center animate-fade-up">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#DCE6DC] text-[#3F5342]">
            <Sparkles className="w-3.5 h-3.5" />
            ผลการประเมินระดับของคุณ
          </span>

          <div className="mt-5 w-40 h-40 mx-auto rounded-3xl overflow-hidden bg-[#DCE4DB] shadow-md">
            <img
              src={tier.image}
              alt={tier.labelTh}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5E7060]">
              {tier.range} · {tier.labelTh}
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold text-[#2B302A]">
              ระดับ {result.level}
            </h2>
            <p className="text-sm font-medium text-[#4F5B50] mt-1">
              {meta.nameEn} — {meta.nameTh}
            </p>
          </div>

          <div className="mt-5 rounded-2xl bg-[#EEF2ED] p-4 text-left space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4B584C]">
              <span>ความแม่นยำในการวัดระดับ</span>
              <span>
                {result.correctCount}/{result.totalCount} ข้อ ({result.scorePercent}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#D7E0D6] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#6B826E] transition-all duration-500"
                style={{ width: `${result.scorePercent}%` }}
              />
            </div>
            <p className="text-xs text-[#546055] leading-relaxed pt-1">{result.summaryTh}</p>
          </div>

          <button
            type="button"
            onClick={() => onComplete(result.level, result.scorePercent)}
            className="sand-pill-btn mt-6 w-full py-4 px-6 rounded-full font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>เริ่มไต่ระดับจาก {result.level}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 daylight-canvas flex flex-col">
      {/* Header */}
      <header className="max-w-2xl w-full mx-auto px-5 pt-5 pb-3 flex items-center gap-4">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onClose();
          }}
          aria-label="ปิดแบบทดสอบ"
          className="w-10 h-10 rounded-full bg-white/65 hover:bg-white flex items-center justify-center text-[#3D463E] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-xs font-medium text-[#525E53] mb-1.5">
            <span>แบบทดสอบวัดระดับ CEFR</span>
            <span>
              ข้อที่ {index + 1} / {PLACEMENT_QUESTIONS.length}
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/60 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#6C8470] transition-all duration-300"
              style={{ width: `${Math.max(10, progressPct)}%` }}
            />
          </div>
        </div>
      </header>

      {/* Question Card */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-5 py-4 flex flex-col justify-center overflow-y-auto">
        <div key={currentQuestion.id} className="matte-card rounded-[28px] p-6 sm:p-8 animate-fade-up">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E3EBE2] text-[#475A49]">
              {currentQuestion.categoryLabelTh}
            </span>
            <span className="font-display text-xs font-bold text-[#7A887B]">
              Target {currentQuestion.targetLevel}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-[#2B302A] leading-snug">
            {currentQuestion.promptTh}
          </h2>

          {currentQuestion.audioText && (
            <div className="mt-5 flex flex-wrap items-center gap-2.5 p-4 rounded-2xl bg-[#EEF3ED] border border-[#6C8470]/15">
              <button
                type="button"
                onClick={() => handlePlayAudio(currentQuestion.audioText!, 0.96)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#68806B] hover:bg-[#576E5A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                <span>{isSpeaking ? 'กำลังเล่นเสียง...' : 'ฟังเสียง Native'}</span>
              </button>
              <button
                type="button"
                onClick={() => handlePlayAudio(currentQuestion.audioText!, 0.74)}
                className="px-3.5 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-semibold text-[#475448] border border-[#5D7360]/15 cursor-pointer"
              >
                ฟังช้าลง 0.75x
              </button>
            </div>
          )}

          <div className="mt-5 space-y-3">
            {currentQuestion.options.map((opt, optIdx) => {
              const isChosen = selectedChoice === optIdx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                    isChosen
                      ? 'bg-[#E5EFE4] border-[#5D7360] shadow-sm'
                      : 'bg-white/75 hover:bg-white border-[#5D7360]/15'
                  }`}
                >
                  <div>
                    <p className="font-medium text-sm sm:text-base text-[#2B302A]">{opt.label}</p>
                    {opt.detail && (
                      <p className="text-xs text-[#647064] mt-0.5">{opt.detail}</p>
                    )}
                  </div>
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 mt-0.5 transition-opacity ${
                      isChosen ? 'text-[#526B55] opacity-100' : 'opacity-15 text-[#7A887B]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              disabled={selectedChoice === undefined}
              onClick={handleNext}
              className={`sand-pill-btn px-7 py-3.5 rounded-full font-bold text-sm sm:text-base flex items-center gap-2 ${
                selectedChoice === undefined
                  ? 'opacity-45 pointer-events-none'
                  : 'cursor-pointer'
              }`}
            >
              <span>{index + 1 === PLACEMENT_QUESTIONS.length ? 'ดูผลประเมิน' : 'ข้อถัดไป'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
