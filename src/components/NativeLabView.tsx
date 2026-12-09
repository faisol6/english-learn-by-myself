import { useState } from 'react';
import { AudioWaveform, ChevronDown, ChevronUp, Layers, Volume2 } from 'lucide-react';
import { CONNECTED_SPEECH_RULES, PHRASING_LADDERS } from '../data/nativeLab';
import type { AccentId } from '../types';
import { speakText } from '../utils/speech';
import { SpeakingStudioCard } from './SpeakingStudioCard';

interface NativeLabViewProps {
  accent: AccentId;
  speechRate: number;
  onPracticeMinutes: (mins: number, xp: number) => void;
}

export function NativeLabView({ accent, speechRate, onPracticeMinutes }: NativeLabViewProps) {
  const [subTab, setSubTab] = useState<'connected' | 'ladder'>('connected');
  const [activeShadowTarget, setActiveShadowTarget] = useState<{
    text: string;
    spokenCue: string;
    ipa?: string;
    meaningTh: string;
    tipTh?: string;
  } | null>(null);
  const [expandedRuleId, setExpandedRuleId] = useState<string>(CONNECTED_SPEECH_RULES[0].id);

  return (
    <div className="space-y-6 pb-8 animate-fade-up">
      {/* Header */}
      <section className="matte-card rounded-[28px] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#5E7060]">
          Native Speaking Lab
        </p>
        <h1 className="text-2xl font-bold text-[#2B302A] mt-1">
          ห้องฝึกเชื่อมเสียงและอัปเกรดสำนวน
        </h1>
        <p className="text-xs sm:text-sm text-[#586559] mt-1 leading-relaxed">
          ความลับของการพูดให้เหมือนเจ้าของภาษาไม่ใช่คำศัพท์ยากๆ แต่คือ “การเชื่อมเสียง” และ “จังหวะประโยค” ฝึกพูดสั้นๆ วันละ 5 นาทีที่นี่ได้เลย
        </p>

        <div className="mt-4 inline-flex p-1 rounded-full bg-[#E8EFE7] border border-[#5D7360]/12">
          <button
            type="button"
            onClick={() => setSubTab('connected')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              subTab === 'connected'
                ? 'bg-[#68806B] text-white shadow-sm'
                : 'text-[#4F5D50] hover:text-[#2B302A]'
            }`}
          >
            <AudioWaveform className="w-3.5 h-3.5" />
            <span>การเชื่อมเสียง (Connected Speech)</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('ladder')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              subTab === 'ladder'
                ? 'bg-[#68806B] text-white shadow-sm'
                : 'text-[#4F5D50] hover:text-[#2B302A]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>บันไดอัปเกรด A1 → C2</span>
          </button>
        </div>
      </section>

      {/* Active Shadowing Drawer */}
      {activeShadowTarget && (
        <section className="space-y-2 animate-fade-up">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-[#465E49]">กำลังฝึกออกเสียง (Live Studio)</span>
            <button
              type="button"
              onClick={() => setActiveShadowTarget(null)}
              className="text-xs font-semibold text-[#606D61] hover:text-[#2B302A] underline cursor-pointer"
            >
              ซ่อนห้องฝึก
            </button>
          </div>
          <SpeakingStudioCard
            targetText={activeShadowTarget.text}
            spokenCue={activeShadowTarget.spokenCue}
            ipa={activeShadowTarget.ipa}
            meaningTh={activeShadowTarget.meaningTh}
            tipTh={activeShadowTarget.tipTh}
            accent={accent}
            defaultRate={speechRate}
            onScored={() => onPracticeMinutes(2, 15)}
          />
        </section>
      )}

      {/* SUBTAB 1: CONNECTED SPEECH */}
      {subTab === 'connected' && (
        <div className="space-y-3.5">
          {CONNECTED_SPEECH_RULES.map((rule) => {
            const isOpen = expandedRuleId === rule.id;
            return (
              <div key={rule.id} className="matte-card rounded-[24px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedRuleId(isOpen ? '' : rule.id)}
                  className="w-full p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-[#E4EDE3] text-[#3F5342]">
                        {rule.level}
                      </span>
                      <span className="font-display text-xs font-semibold text-[#647365]">
                        {rule.title}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-bold text-base text-[#2B302A]">{rule.titleTh}</h2>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#5E6D5F] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#5E6D5F] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 space-y-3.5 border-t border-[#5D7360]/10 pt-4">
                    <p className="text-xs sm:text-sm text-[#546155] leading-relaxed">
                      {rule.summaryTh}
                    </p>
                    <div className="space-y-2.5">
                      {rule.examples.map((ex) => (
                        <div
                          key={ex.written}
                          className="rounded-2xl bg-white/85 border border-[#5D7360]/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <p className="font-display font-bold text-base text-[#2B302A]">
                              {ex.written}
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-[#4B6B4F] mt-0.5">
                              ออกเสียงจริง: {ex.spoken}{' '}
                              <span className="font-mono font-normal text-[#738074]">{ex.ipa}</span>
                            </p>
                            <p className="text-xs text-[#606D61] mt-0.5">{ex.meaningTh}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakText(ex.written, { accent, rate: speechRate })}
                              className="p-2.5 rounded-full bg-[#E6EFE5] hover:bg-[#D7E6D6] text-[#3F5542] cursor-pointer"
                              aria-label="ฟังเสียง"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setActiveShadowTarget({
                                  text: ex.written,
                                  spokenCue: ex.spoken,
                                  ipa: ex.ipa,
                                  meaningTh: ex.meaningTh,
                                  tipTh: rule.summaryTh,
                                })
                              }
                              className="px-3.5 py-2 rounded-full bg-[#ECCEB4] hover:bg-[#E2BD9E] text-xs font-bold text-[#2B302A] cursor-pointer"
                            >
                              ฝึกพูด
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SUBTAB 2: PHRASING LADDER */}
      {subTab === 'ladder' && (
        <div className="space-y-5">
          {PHRASING_LADDERS.map((ladder) => (
            <div key={ladder.id} className="matte-card rounded-[26px] p-5 space-y-4">
              <div>
                <h2 className="font-bold text-lg text-[#2B302A]">{ladder.topicTh}</h2>
                <p className="text-xs text-[#5E6B5F]">ความหมาย: “{ladder.meaningTh}”</p>
              </div>

              <div className="space-y-2.5">
                {ladder.rungs.map((rung, idx) => (
                  <div
                    key={rung.level}
                    className={`rounded-2xl p-4 border ${
                      idx === 2
                        ? 'bg-[#EAF1E9] border-[#68806B]/30'
                        : 'bg-white/80 border-[#5D7360]/12'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-display text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                            idx === 2
                              ? 'bg-[#68806B] text-white'
                              : idx === 1
                                ? 'bg-[#E5ECE4] text-[#425744]'
                                : 'bg-[#EFECE6] text-[#665C50]'
                          }`}
                        >
                          {rung.level}
                        </span>
                        <span className="text-xs font-medium text-[#5A675B]">{rung.labelTh}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => speakText(rung.sentence, { accent, rate: speechRate })}
                          className="p-2 rounded-full bg-white hover:bg-[#E5EEE4] text-[#3F5342] border border-[#5D7360]/15 cursor-pointer"
                          aria-label="ฟังเสียง"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveShadowTarget({
                              text: rung.sentence,
                              spokenCue: rung.spokenCue,
                              meaningTh: ladder.meaningTh,
                              tipTh: rung.noteTh,
                            })
                          }
                          className="px-3 py-1.5 rounded-full bg-[#ECCEB4] hover:bg-[#E2BD9E] text-xs font-bold text-[#2B302A] cursor-pointer"
                        >
                          ฝึกพูด
                        </button>
                      </div>
                    </div>

                    <p className="mt-2 font-display font-bold text-base text-[#2B302A]">
                      “{rung.sentence}”
                    </p>
                    <p className="text-xs text-[#546756] mt-1">{rung.noteTh}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
