import { useState } from 'react';
import { ArrowRight, Headphones, Mic, Sparkles, WifiOff } from 'lucide-react';
import { TIERS } from '../data/curriculum';
import type { LevelId, TierId } from '../types';

interface OnboardingHeroProps {
  onStartPlacementTest: () => void;
  onSelectDirectLevel: (level: LevelId) => void;
}

export function OnboardingHero({
  onStartPlacementTest,
  onSelectDirectLevel,
}: OnboardingHeroProps) {
  const [selectedTier, setSelectedTier] = useState<TierId | null>(null);
  const activeTier = TIERS.find((t) => t.id === selectedTier) ?? null;

  return (
    <div className="daylight-canvas min-h-dvh flex flex-col justify-between relative overflow-hidden">
      {/* Subtle architectural window-light beam */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-white/30 blur-3xl"
      />

      {/* Top brand bar */}
      <header className="relative z-10 max-w-4xl w-full mx-auto px-5 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-[#768C79] flex items-center justify-center shadow-sm">
            <span className="font-display font-bold text-[#F5F6F2] text-sm tracking-tight">N</span>
          </div>
          <div>
            <p className="font-display font-bold text-base tracking-tight text-[#2B302A] leading-none">
              Nativa
            </p>
            <p className="text-[11px] text-[#5C665C] mt-0.5">Step-by-Step to Native English</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/55 text-[#49554A] border border-[#5D7360]/15">
          <WifiOff className="w-3.5 h-3.5 text-[#5D7360]" />
          PWA ออฟไลน์ได้
        </span>
      </header>

      {/* Main hero centerpiece mirroring the calm sculptural layout */}
      <main className="relative z-10 max-w-4xl w-full mx-auto px-5 pt-8 pb-6 flex-1 flex flex-col justify-center">
        <div className="text-center max-w-2xl mx-auto animate-fade-up">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#546856] bg-white/45 px-3.5 py-1.5 rounded-full border border-[#5D7360]/15 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            CEFR A1 → C2 Native Fluency
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#2C312B] tracking-tight leading-[1.22]">
            ระดับภาษาอังกฤษของคุณ
            <br className="hidden sm:inline" />
            คืออะไร?
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#525D52] max-w-lg mx-auto leading-relaxed">
            ไต่ระดับทีละขั้นจากการวางฐานประโยค การเชื่อมเสียง ไปจนถึงการโต้ตอบและออกเสียงได้อย่างเป็นธรรมชาติแบบเจ้าของภาษา
          </p>
        </div>

        {/* 3 Sculptural Level Columns */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {TIERS.map((tier, idx) => {
            const isSelected = selectedTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(isSelected ? null : tier.id)}
                style={{ animationDelay: `${idx * 70}ms` }}
                className={`group text-center rounded-[28px] p-4 sm:p-5 h-full flex flex-col justify-between transition-all duration-200 animate-fade-up cursor-pointer ${
                  isSelected
                    ? 'bg-[#F8F9F6] ring-2 ring-[#6D8470] shadow-lg -translate-y-1'
                    : 'bg-white/45 hover:bg-white/75 border border-[#5D7360]/12 hover:-translate-y-0.5'
                }`}
              >
                <div className="mb-3">
                  <div className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#2C312B]">
                    {tier.range}
                  </div>
                  <div className="text-sm font-medium text-[#546055] mt-0.5">{tier.labelTh}</div>
                </div>

                <div className="relative mx-auto w-40 h-40 sm:w-full sm:h-48 rounded-2xl overflow-hidden bg-[#DCE4DB]">
                  <img
                    src={tier.image}
                    alt={`${tier.range} ${tier.labelTh}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <p className="mt-3 text-xs text-[#596459] leading-relaxed line-clamp-2">
                  {tier.taglineTh}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected tier quick start drawer */}
        {activeTier && (
          <div className="mt-4 matte-card rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-up">
            <div>
              <p className="text-sm font-semibold text-[#2B302A]">
                {activeTier.range} · {activeTier.labelTh}
              </p>
              <p className="text-xs text-[#5A655A] mt-0.5">{activeTier.descriptionTh}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {activeTier.levels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onSelectDirectLevel(lvl)}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[#2F372E] text-[#F5F6F2] hover:bg-[#414D40] transition-colors cursor-pointer"
                >
                  เริ่มที่ {lvl} เลย
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Architectural Pedestal Footer with Primary Warm Sand CTA */}
      <footer className="relative z-10 pedestal-shelf border-t border-white/50">
        <div className="max-w-4xl mx-auto px-5 py-6 sm:py-8 flex flex-col items-center">
          <button
            type="button"
            onClick={onStartPlacementTest}
            className="sand-pill-btn w-full max-w-xs sm:max-w-sm py-4 px-8 rounded-full font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>ทำแบบทดสอบ</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="mt-3 text-xs text-[#4D584E] text-center">
            ใช้เวลา 2 นาที · ประเมินทั้งการฟัง การเชื่อมเสียง และความธรรมชาติของประโยค
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-[#525E53]">
            <span className="inline-flex items-center gap-1.5">
              <Headphones className="w-3.5 h-3.5 text-[#5D7360]" />
              เสียงเจ้าของภาษา US / UK
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-[#5D7360]" />
              ตรวจการออกเสียงด้วยไมค์สด
            </span>
            <button
              type="button"
              onClick={() => onSelectDirectLevel('A1')}
              className="underline underline-offset-4 hover:text-[#2B302A] cursor-pointer"
            >
              ข้ามไปเริ่มตั้งแต่ A1
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
