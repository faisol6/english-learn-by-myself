import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Mic,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GRAMMAR_MODULES } from '../data/grammarBlueprint';
import type { AccentId } from '../types';
import { speakText } from '../utils/speech';
import { SpeakingStudioCard } from './SpeakingStudioCard';
import { VerbMirrorTrainer } from './VerbMirrorTrainer';

interface GrammarBlueprintViewProps {
  accent: AccentId;
  speechRate: number;
  completedGrammarIds: string[];
  onCompleteGrammarModule: (moduleId: string, xp: number) => void;
  onPracticeMinutes: (mins: number, xp: number) => void;
}

export function GrammarBlueprintView({
  accent,
  speechRate,
  completedGrammarIds,
  onCompleteGrammarModule,
  onPracticeMinutes,
}: GrammarBlueprintViewProps) {
  const [selectedId, setSelectedId] = useState<string>(GRAMMAR_MODULES[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [activeSubMode, setActiveSubMode] = useState<'learn' | 'quiz' | 'speak'>('learn');

  const activeModule =
    GRAMMAR_MODULES.find((m) => m.id === selectedId) ?? GRAMMAR_MODULES[0];

  const moduleAnsweredCount = activeModule.quizzes.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const moduleCorrectCount = activeModule.quizzes.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const isModuleCompleted = completedGrammarIds.includes(activeModule.id);

  const handleSelectQuizOption = (quizId: string, optionIdx: number) => {
    const nextAnswers = { ...quizAnswers, [quizId]: optionIdx };
    setQuizAnswers(nextAnswers);

    const allAnswered = activeModule.quizzes.every((q) => nextAnswers[q.id] !== undefined);
    const correctNow = activeModule.quizzes.filter(
      (q) => nextAnswers[q.id] === q.correctIndex
    ).length;

    if (allAnswered && correctNow >= 2 && !isModuleCompleted) {
      onCompleteGrammarModule(activeModule.id, 50);
    }
  };

  return (
    <div className="space-y-6 pb-8 animate-fade-up">
      {/* Reassuring Header */}
      <section className="matte-card rounded-[28px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5E7060]">
            Spoken Grammar Blueprint
          </p>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#E3EDE2] text-[#3F5742]">
            ผ่านแล้ว {completedGrammarIds.length}/{GRAMMAR_MODULES.length} แก่นหลัก
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[#2B302A] mt-1">
          เบสิค & แก่นภาษาพูด (เข้าใจ 5 เรื่องนี้ พูดต่อยอดได้ 90%)
        </h1>
        <p className="text-xs sm:text-sm text-[#586559] mt-1.5 leading-relaxed">
          ไม่ต้องท่องตำราแกรมมาร์เป็นเล่มๆ! แค่แม่น Pronouns, 5W1H, -ing/-ed, can/could/would และ have/has + 5 Tenses หลัก คุณจะสร้างประโยคพูดเองได้ทุกสถานการณ์โดยไม่ติดขัด
        </p>

        {/* 5 Module Selector Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {GRAMMAR_MODULES.map((mod, idx) => {
            const isSelected = mod.id === activeModule.id;
            const done = completedGrammarIds.includes(mod.id);
            const shortLabels = [
              '1. Pronouns (10/10)',
              '2. What / When / 5W1H (10/10)',
              '3. -ing vs -ed (8/10)',
              '4. can / could / would (9/10)',
              '5. have / has & 5 Tenses (8/10)',
            ];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  setSelectedId(mod.id);
                  setActiveSubMode('learn');
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#68806B] text-white shadow-sm'
                    : done
                      ? 'bg-[#E2EFE1] text-[#395B3D] hover:bg-[#D5E7D4]'
                      : 'bg-white/80 text-[#4B584C] hover:bg-white border border-[#5D7360]/14'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>{shortLabels[idx] ?? mod.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive 4-Picture Verb Mirror & Top 20 Irregular Verbs Studio */}
      <VerbMirrorTrainer
        accent={accent}
        speechRate={speechRate}
        onPracticeMinutes={onPracticeMinutes}
      />

      {/* Active Module Detail */}
      <section key={activeModule.id} className="matte-card rounded-[28px] p-5 sm:p-6 space-y-5 animate-fade-up">
        <div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F3DFCC] text-[#6D4826]">
            {activeModule.badge}
          </span>
          <h2 className="mt-2.5 text-xl sm:text-2xl font-bold text-[#2B302A]">
            {activeModule.titleTh}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#546155] leading-relaxed">
            {activeModule.whyNeededTh}
          </p>
        </div>

        {/* 10-second Quick Formula Box */}
        <div className="rounded-2xl bg-[#EAF1E9] border border-[#68806B]/25 p-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#4E6C51] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#354537] leading-relaxed">
            <span className="font-bold">สูตรจำเร็วใน 10 วินาที: </span>
            {activeModule.quickFormulaTh}
          </div>
        </div>

        {/* Sub-mode switcher: Learn / Quiz / Speak */}
        <div className="flex flex-wrap gap-2 border-b border-[#5D7360]/12 pb-3">
          <button
            type="button"
            onClick={() => setActiveSubMode('learn')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
              activeSubMode === 'learn'
                ? 'bg-[#2F372E] text-white'
                : 'bg-[#EEF2ED] text-[#4E5C4F] hover:bg-[#E2EAE1]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. ทำความเข้าใจ & ฟังตัวอย่าง</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubMode('quiz')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
              activeSubMode === 'quiz'
                ? 'bg-[#2F372E] text-white'
                : 'bg-[#EEF2ED] text-[#4E5C4F] hover:bg-[#E2EAE1]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              2. ทดสอบความเข้าใจ ({moduleAnsweredCount}/{activeModule.quizzes.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubMode('speak')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-colors ${
              activeSubMode === 'speak'
                ? 'bg-[#2F372E] text-white'
                : 'bg-[#EEF2ED] text-[#4E5C4F] hover:bg-[#E2EAE1]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>3. ฝึกพูดโครงสร้างนี้สดๆ</span>
          </button>
        </div>

        {/* SUBMODE 1: LEARN CARDS */}
        {activeSubMode === 'learn' && (
          <div className="space-y-3">
            {activeModule.rows.map((row) => (
              <div
                key={row.form}
                className="rounded-2xl bg-white/85 border border-[#5D7360]/14 p-4 sm:p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-[#2B302A]">
                      {row.form}
                    </h3>
                    <p className="text-xs font-semibold text-[#536D56] mt-0.5">{row.meaningTh}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(row.exampleEn, { accent, rate: speechRate })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#68806B] hover:bg-[#576E5A] text-white text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>ฟังตัวอย่าง</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#576458]">{row.whenToUseTh}</p>

                <div className="rounded-xl bg-[#F2F5F1] px-3.5 py-2.5">
                  <p className="font-display font-bold text-sm sm:text-base text-[#272D27]">
                    “{row.exampleEn}”
                  </p>
                  <p className="text-xs text-[#5E6B5F] mt-0.5">{row.exampleTh}</p>
                </div>

                {row.nativeNoteTh && (
                  <p className="text-xs text-[#6B4E31] bg-[#F8EFE6] px-3 py-2 rounded-xl">
                    <span className="font-bold">เคล็ดลับ Native: </span>
                    {row.nativeNoteTh}
                  </p>
                )}
              </div>
            ))}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveSubMode('quiz')}
                className="sand-pill-btn px-6 py-3 rounded-full font-bold text-sm cursor-pointer"
              >
                ลองทำควิซเช็กความเข้าใจ →
              </button>
            </div>
          </div>
        )}

        {/* SUBMODE 2: INTERACTIVE MINI-QUIZ */}
        {activeSubMode === 'quiz' && (
          <div className="space-y-4">
            {activeModule.quizzes.map((q, qIdx) => {
              const picked = quizAnswers[q.id];
              const answered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white/85 border border-[#5D7360]/14 p-4 sm:p-5 space-y-3"
                >
                  <p className="text-xs font-semibold text-[#5E7060]">
                    ข้อที่ {qIdx + 1}: {q.promptTh}
                  </p>
                  <p className="font-display font-bold text-base sm:text-lg text-[#2B302A]">
                    {q.sentenceWithBlank}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {q.options.map((opt, optIdx) => {
                      let btnCls =
                        'bg-[#F3F6F2] hover:bg-[#E7EEE6] text-[#2B302A] border-[#5D7360]/15';
                      if (answered && optIdx === q.correctIndex) {
                        btnCls = 'bg-[#DFEFE0] text-[#2F5734] border-[#4F7853] font-bold';
                      } else if (answered && picked === optIdx && !isCorrect) {
                        btnCls = 'bg-[#F8E6E0] text-[#9A4832] border-[#C46A52]';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectQuizOption(q.id, optIdx)}
                          className={`px-4 py-2 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${btnCls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <p
                      className={`text-xs leading-relaxed px-3.5 py-2.5 rounded-xl ${
                        isCorrect
                          ? 'bg-[#E6F1E6] text-[#355A39]'
                          : 'bg-[#F7ECE6] text-[#8B4A31]'
                      }`}
                    >
                      <span className="font-bold">{isCorrect ? '✓ ถูกต้อง! ' : 'อธิบายเพิ่ม: '}</span>
                      {q.explanationTh}
                    </p>
                  )}
                </div>
              );
            })}

            {moduleAnsweredCount === activeModule.quizzes.length && (
              <div className="rounded-2xl bg-[#E4EFE3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#2F5334]">
                    ทำได้ {moduleCorrectCount}/{activeModule.quizzes.length} ข้อ!
                  </p>
                  <p className="text-xs text-[#4C624E]">
                    {moduleCorrectCount >= 2
                      ? 'เยี่ยมมาก! ไปลองฝึกพูดโครงสร้างนี้ให้ออกปากอัตโนมัติกันต่อเลย'
                      : 'ลองอ่านคำอธิบายด้านบนแล้วแตะเปลี่ยนคำตอบเพื่อลองใหม่ได้เลยครับ'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSubMode('speak')}
                  className="sand-pill-btn px-5 py-2.5 rounded-full text-xs font-bold shrink-0 cursor-pointer"
                >
                  ไปฝึกพูดออกเสียง →
                </button>
              </div>
            )}
          </div>
        )}

        {/* SUBMODE 3: SPEAKING PRACTICE */}
        {activeSubMode === 'speak' && (
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-[#586559]">
              ความรู้แกรมมาร์จะเปลี่ยนเป็น “ทักษะการพูด” เมื่อคุณออกเสียงจริงซ้ำๆ จนลิ้นชินครับ ลองกดฟังแล้วพูดตามทั้ง 2 ประโยคนี้ดูนะ
            </p>
            {activeModule.speakingPractice.map((drill) => (
              <SpeakingStudioCard
                key={drill.text}
                targetText={drill.text}
                spokenCue={drill.spokenCue}
                meaningTh={drill.meaningTh}
                tipTh={drill.tipTh}
                accent={accent}
                defaultRate={speechRate}
                onScored={() => onPracticeMinutes(2, 20)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
