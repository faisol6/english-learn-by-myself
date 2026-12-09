import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Mic,
  Play,
  RefreshCw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  buildMirrorPictures,
  MIRROR_SUBJECTS,
  TOP_20_VERBS,
  type MirrorSubject,
  type TensePictureCard,
} from '../data/verbMirror';
import type { AccentId } from '../types';
import { speakText } from '../utils/speech';
import { SpeakingStudioCard } from './SpeakingStudioCard';

interface VerbMirrorTrainerProps {
  accent: AccentId;
  speechRate: number;
  onPracticeMinutes: (mins: number, xp: number) => void;
}

export function VerbMirrorTrainer({
  accent,
  speechRate,
  onPracticeMinutes,
}: VerbMirrorTrainerProps) {
  const [selectedVerbId, setSelectedVerbId] = useState<string>('drink');
  const [selectedSubject, setSelectedSubject] = useState<MirrorSubject>('I');
  const [activeTool, setActiveTool] = useState<'mirror' | 'irregular20'>('mirror');
  const [shadowPicture, setShadowPicture] = useState<TensePictureCard | null>(null);

  // Quick V2 quiz state for Top 20 Irregular Verbs
  const irregularList = useMemo(() => TOP_20_VERBS.filter((v) => v.irregular), []);
  const [quizVerbIdx, setQuizVerbIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);

  const selectedVerb =
    TOP_20_VERBS.find((v) => v.id === selectedVerbId) ?? TOP_20_VERBS[0];
  const pictures = useMemo(
    () => buildMirrorPictures(selectedVerb, selectedSubject),
    [selectedVerb, selectedSubject]
  );

  const handlePlayAllFour = () => {
    const combined = pictures
      .slice(0, 4)
      .map((p) => p.sentenceEn)
      .join(' ... ');
    speakText(combined, { accent, rate: Math.min(0.92, speechRate) });
  };

  // Build deterministic 3 options for irregular V2 quick quiz
  const currentQuizVerb = irregularList[quizVerbIdx % irregularList.length];
  const quizOptions = useMemo(() => {
    const distractors = [
      `${currentQuizVerb.v1}ed`,
      irregularList[(quizVerbIdx + 3) % irregularList.length].v2,
    ];
    const unique = Array.from(new Set([currentQuizVerb.v2, ...distractors]));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [currentQuizVerb, irregularList, quizVerbIdx]);

  return (
    <section className="matte-card rounded-[28px] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-[#F3DFCC] text-[#6C4623]">
            <Eye className="w-3.5 h-3.5" />
            วิธีจำแบบไม่ท่องตาราง · จำเป็นภาพเหตุการณ์ + คำสำคัญ
          </span>
          <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#2B302A]">
            เครื่องฝึก 4 ภาพเหตุการณ์หน้ากระจก & 20 กริยาเปลี่ยนรูป
          </h2>
          <p className="text-xs sm:text-sm text-[#586559] mt-1 leading-relaxed">
            หยิบกริยา 1 คำ + เปลี่ยนประธาน แล้วดูการเปลี่ยนรูปสดๆ ทั้ง 4 ภาพ (+ Have/Has) พร้อมฝึกพูดไล่จังหวะทุกวัน สมองจะจำอัตโนมัติโดยไม่ต้องท่องสูตร!
          </p>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="inline-flex p-1 rounded-full bg-[#E8EFE7] border border-[#5D7360]/12">
        <button
          type="button"
          onClick={() => setActiveTool('mirror')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTool === 'mirror'
              ? 'bg-[#68806B] text-white shadow-sm'
              : 'text-[#4F5D50] hover:text-[#2B302A]'
          }`}
        >
          ฝึกสลับ 4 ภาพเหตุการณ์ (Mirror Drill)
        </button>
        <button
          type="button"
          onClick={() => setActiveTool('irregular20')}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeTool === 'irregular20'
              ? 'bg-[#68806B] text-white shadow-sm'
              : 'text-[#4F5D50] hover:text-[#2B302A]'
          }`}
        >
          20 กริยาเปลี่ยนรูปที่ใช้บ่อยสุด (V1–V2–V3)
        </button>
      </div>

      {/* ==================== TOOL 1: 4-PICTURE VERB MIRROR ==================== */}
      {activeTool === 'mirror' && (
        <div className="space-y-5 animate-fade-up">
          {/* Interactive Controls: Pick Verb + Pick Pronoun */}
          <div className="rounded-2xl bg-[#EEF3ED] p-4 space-y-3.5">
            <div>
              <p className="text-xs font-bold text-[#465848] mb-2">
                1) เลือกคำกริยาที่อยากฝึกพูด (20 คำใช้บ่อยสุด):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TOP_20_VERBS.map((v) => {
                  const active = v.id === selectedVerb.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedVerbId(v.id);
                        setShadowPicture(null);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2F372E] text-white shadow-sm'
                          : 'bg-white/85 hover:bg-white text-[#3F4D40] border border-[#5D7360]/14'
                      }`}
                    >
                      <span className="font-display">{v.v1}</span>{' '}
                      <span className="font-normal opacity-75">({v.meaningTh})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-[#5D7360]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#465848] mb-2">
                  2) ลองสลับประธาน (ดูการเปลี่ยน is/am/are, เติม s, have/has สดๆ):
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {MIRROR_SUBJECTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSelectedSubject(s.id);
                        setShadowPicture(null);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        selectedSubject === s.id
                          ? 'bg-[#68806B] text-white'
                          : 'bg-white text-[#485749] border border-[#5D7360]/15 hover:bg-[#F5F7F4]'
                      }`}
                    >
                      {s.id} <span className="font-normal opacity-80">({s.labelTh})</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handlePlayAllFour}
                className="sand-pill-btn shrink-0 px-5 py-3 rounded-full text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>ฟังรวดเดียว 4 ภาพ (ฝึกหน้ากระจก)</span>
              </button>
            </div>
          </div>

          {/* 10-Second Summary Strip (matching user's screenshot!) */}
          <div className="rounded-2xl bg-[#2F362F] text-[#F4F6F2] p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ECCEB4]">
                สรุปสั้นๆ ให้จำใน 10 วินาที · กริยา “{selectedVerb.v1}”
              </p>
              <span className="text-[11px] text-[#C6D2C7]">
                {selectedVerb.v1} → {selectedVerb.v2} → {selectedVerb.v3}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-[#C7D3C7]">ทำประจำ</p>
                <p className="font-display font-bold text-sm text-[#F4D8BE] mt-0.5">
                  {selectedSubject}{' '}
                  {selectedSubject === 'He' || selectedSubject === 'She'
                    ? selectedVerb.v1Third
                    : selectedVerb.v1}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-[#C7D3C7]">กำลังทำ</p>
                <p className="font-display font-bold text-sm text-[#F4D8BE] mt-0.5">
                  {selectedSubject}{' '}
                  {MIRROR_SUBJECTS.find((s) => s.id === selectedSubject)?.be} {selectedVerb.ving}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-[#C7D3C7]">ทำไปแล้ว</p>
                <p className="font-display font-bold text-sm text-[#F4D8BE] mt-0.5">
                  {selectedSubject} {selectedVerb.v2}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-[#C7D3C7]">จะทำ</p>
                <p className="font-display font-bold text-sm text-[#F4D8BE] mt-0.5">
                  {selectedSubject} will {selectedVerb.v1}
                </p>
              </div>
            </div>
          </div>

          {/* Inline Shadowing Studio if user clicked Practice on a Picture */}
          {shadowPicture && (
            <div className="space-y-2 animate-fade-up">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#465E49]">
                  กำลังฝึกพูด: {shadowPicture.pictureTitleTh}
                </span>
                <button
                  type="button"
                  onClick={() => setShadowPicture(null)}
                  className="text-xs font-semibold text-[#606D61] underline cursor-pointer"
                >
                  ซ่อนไมค์
                </button>
              </div>
              <SpeakingStudioCard
                targetText={shadowPicture.sentenceEn}
                spokenCue={`เน้นคำกริยา: ${shadowPicture.highlightedVerb}`}
                meaningTh={shadowPicture.sentenceTh}
                tipTh={shadowPicture.formulaShortTh}
                accent={accent}
                defaultRate={speechRate}
                onScored={() => onPracticeMinutes(2, 15)}
              />
            </div>
          )}

          {/* 4+1 Mental Picture Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {pictures.map((pic, idx) => (
              <div
                key={pic.id}
                className={`rounded-2xl p-4 sm:p-5 border space-y-2.5 ${
                  idx === 4
                    ? 'md:col-span-2 bg-[#EAF1E9] border-[#68806B]/30'
                    : 'bg-white/85 border-[#5D7360]/14'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#E3EBE2] text-[#3F5342]">
                      {pic.stepNum}
                    </span>
                    <span className="font-display text-xs font-semibold text-[#667467]">
                      {pic.tenseEn}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakText(pic.sentenceEn, { accent, rate: speechRate })}
                      className="p-2 rounded-full bg-[#E8EFE7] hover:bg-[#DAE6D9] text-[#3F5342] cursor-pointer"
                      aria-label="ฟังเสียง"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShadowPicture(pic)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#ECCEB4] hover:bg-[#E2BD9E] text-[11px] font-bold text-[#2B302A] cursor-pointer"
                    >
                      <Mic className="w-3 h-3" />
                      <span>ฝึกพูด</span>
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-base text-[#2B302A]">{pic.pictureTitleTh}</h3>
                <p className="text-xs text-[#59665A] leading-relaxed">{pic.mentalImageTh}</p>

                {/* Keywords */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-[#7A5335]">คำสำคัญ:</span>
                  {pic.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[#F7ECE1] text-[#8B4D2B]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>

                {/* Live Sentence */}
                <div className="rounded-xl bg-[#F2F5F1] px-3.5 py-2.5">
                  <p className="font-display font-bold text-sm sm:text-base text-[#262C26]">
                    “{pic.sentenceEn}”
                  </p>
                  <p className="text-xs text-[#5B685C] mt-0.5">{pic.sentenceTh}</p>
                </div>

                <p className="text-[11px] font-medium text-[#4F6851]">✓ {pic.formulaShortTh}</p>
              </div>
            ))}
          </div>

          {/* Reassuring Mindset Box */}
          <div className="rounded-2xl bg-[#F7EFE6] border border-[#DFC2A8]/55 p-4 text-xs sm:text-sm text-[#56422F] leading-relaxed">
            <span className="font-bold text-[#3D2C1D]">💡 สบายใจได้ช่วงเริ่มต้น: </span>
            ไม่ต้องกลัวผันคำผิดครับ! ต่อให้คุณเผลอพูดว่า “Yesterday I go…” ฝรั่งก็เข้าใจ 100% เพราะมีคำสำคัญ (Keyword) อย่าง <em>Yesterday</em> บอกเวลาอยู่แล้ว แค่ฝึกพูดไล่ 4 ภาพหน้ากระจกวันละ 1 คำ สมองจะผันถูกเองแบบอัตโนมัติครับ
          </div>
        </div>
      )}

      {/* ==================== TOOL 2: TOP 20 IRREGULAR VERBS ==================== */}
      {activeTool === 'irregular20' && (
        <div className="space-y-5 animate-fade-up">
          {/* Quick 1-Tap V2 Quiz */}
          <div className="rounded-2xl bg-[#EAF1E9] border border-[#68806B]/25 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3E5841]">
                <Sparkles className="w-3.5 h-3.5" />
                ควิซทายช่อง 2 (อดีต) ไวๆ
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuizVerbIdx((i) => (i + 1) % irregularList.length);
                  setQuizChoice(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#536955] hover:text-[#2B302A] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>เปลี่ยนคำ</span>
              </button>
            </div>

            <p className="text-sm sm:text-base font-bold text-[#2B302A]">
              ถ้าจะเล่าอดีตของคำว่า{' '}
              <span className="font-display text-[#446648] underline decoration-2 underline-offset-4">
                {currentQuizVerb.v1}
              </span>{' '}
              ({currentQuizVerb.meaningTh}) — “Yesterday, I ___ {currentQuizVerb.objectEn}.” ใช้คำไหน?
            </p>

            <div className="flex flex-wrap gap-2">
              {quizOptions.map((opt) => {
                const picked = quizChoice === opt;
                const isRight = opt === currentQuizVerb.v2;
                let cls = 'bg-white hover:bg-[#F5F8F4] text-[#2B302A] border-[#5D7360]/18';
                if (quizChoice && isRight) {
                  cls = 'bg-[#5D7E60] text-white border-[#5D7E60]';
                } else if (quizChoice && picked && !isRight) {
                  cls = 'bg-[#F6E2DC] text-[#9A4732] border-[#C46A52]';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setQuizChoice(opt);
                      speakText(
                        `Yesterday, I ${currentQuizVerb.v2} ${currentQuizVerb.objectEn}.`,
                        { accent, rate: speechRate }
                      );
                    }}
                    className={`font-display px-4 py-2 rounded-xl border text-sm font-bold cursor-pointer transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizChoice && (
              <p className="text-xs font-semibold text-[#3C5840] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {currentQuizVerb.v1} → {currentQuizVerb.v2} → {currentQuizVerb.v3} (
                  “Yesterday, I {currentQuizVerb.v2} {currentQuizVerb.objectEn}.”)
                </span>
              </p>
            )}
          </div>

          {/* 20 Verbs Audio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {TOP_20_VERBS.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() =>
                  speakText(`${v.v1}, ${v.v2}, ${v.v3}`, { accent, rate: 0.88 })
                }
                className="text-left rounded-2xl bg-white/85 hover:bg-white border border-[#5D7360]/14 p-3.5 transition-all flex items-center justify-between gap-2 cursor-pointer group"
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-[#7A877B]">#{idx + 1}</span>
                    <span className="font-display font-extrabold text-sm text-[#2B302A]">
                      {v.v1} → <span className="text-[#496A4D]">{v.v2}</span> →{' '}
                      <span className="text-[#8B5A34]">{v.v3}</span>
                    </span>
                  </div>
                  <p className="text-xs text-[#5E6B5F] mt-0.5">
                    {v.meaningTh} · เช่น {v.v1} {v.objectEn}
                  </p>
                </div>
                <Volume2 className="w-4 h-4 text-[#6A826D] opacity-65 group-hover:opacity-100 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
