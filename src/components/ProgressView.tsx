import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  RefreshCcw,
  RotateCcw,
  Sliders,
  Smartphone,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { LESSONS, LEVEL_META, LEVEL_ORDER } from '../data/curriculum';
import type { AccentId, UserProgress } from '../types';

interface ProgressViewProps {
  progress: UserProgress;
  canInstallPwa: boolean;
  isStandalone: boolean;
  isOnline: boolean;
  onInstallPwa: () => void;
  onUpdateSettings: (patch: Partial<UserProgress>) => void;
  onRetakePlacement: () => void;
  onResetAll: () => void;
}

export function ProgressView({
  progress,
  canInstallPwa,
  isStandalone,
  isOnline,
  onInstallPwa,
  onUpdateSettings,
  onRetakePlacement,
  onResetAll,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedValues = Object.values(progress.completedLessons);
  const completedCount = completedValues.length;
  const avgSpeaking = completedValues.length
    ? Math.round(
        completedValues.reduce((sum, item) => sum + item.speakingScore, 0) / completedValues.length
      )
    : 0;
  const nativeReadiness = Math.min(
    100,
    Math.round((completedCount / LESSONS.length) * 70 + avgSpeaking * 0.3)
  );

  // Build 14-day activity strip
  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return {
      key,
      dayNum: d.getDate(),
      active: progress.activeDates.includes(key),
    };
  });

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nativa-progress-${progress.todayDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-8 animate-fade-up">
      {/* Native Readiness Card */}
      <section className="matte-card rounded-[28px] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5E7060]">
              Native Readiness Index
            </p>
            <h1 className="text-2xl font-bold text-[#2B302A] mt-1">
              ความพร้อมสู่การพูดแบบ Native
            </h1>
          </div>
          <div className="text-right">
            <span className="font-display text-4xl font-extrabold text-[#4E6751]">
              {nativeReadiness}%
            </span>
            <p className="text-xs text-[#616E62]">{progress.xp} XP สะสม</p>
          </div>
        </div>

        <div className="mt-4 h-2.5 rounded-full bg-[#DDE6DC] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#7B927D] to-[#566F59] transition-all duration-500"
            style={{ width: `${Math.max(4, nativeReadiness)}%` }}
          />
        </div>

        {/* 6 CEFR level completion bars */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {LEVEL_ORDER.map((lvl) => {
            const lvlLessons = LESSONS.filter((l) => l.level === lvl);
            const done = lvlLessons.filter((l) => progress.completedLessons[l.id]).length;
            const pct = Math.round((done / lvlLessons.length) * 100);
            const isCurrent = progress.currentLevel === lvl;

            return (
              <div
                key={lvl}
                className={`rounded-2xl p-3.5 border ${
                  isCurrent
                    ? 'bg-[#EDF3EC] border-[#6A826D]'
                    : 'bg-white/70 border-[#5D7360]/12'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-base text-[#2B302A]">{lvl}</span>
                  <span className="text-[11px] font-semibold text-[#5A6B5C]">
                    {done}/{lvlLessons.length}
                  </span>
                </div>
                <p className="text-[11px] text-[#606D61] truncate mt-0.5">
                  {LEVEL_META[lvl].nameEn}
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-[#DCE4DB] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#68806B]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 14-Day Activity Calendar */}
      <section className="matte-card rounded-[26px] p-5 sm:p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-base text-[#2B302A]">ความสม่ำเสมอ 14 วันล่าสุด</h2>
          <span className="text-xs font-semibold text-[#5B705D]">
            ต่อเนื่อง {progress.streakDays} วัน · พูดเฉลี่ย {avgSpeaking}%
          </span>
        </div>
        <div className="grid grid-cols-7 sm:grid-cols-[repeat(14,minmax(0,1fr))] gap-2">
          {last14Days.map((day) => (
            <div
              key={day.key}
              className={`h-10 rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-colors ${
                day.active
                  ? 'bg-[#69816C] text-white shadow-sm'
                  : 'bg-[#E9EFE8] text-[#748175]'
              }`}
            >
              {day.dayNum}
            </div>
          ))}
        </div>
      </section>

      {/* Voice & Study Preferences */}
      <section className="matte-card rounded-[26px] p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#5D7360]" />
          <h2 className="font-bold text-base text-[#2B302A]">ตั้งค่าการฝึกและเสียง Native</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#EFF3EE] p-4">
            <label className="text-xs font-semibold text-[#4B584C] flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" />
              สำเนียงเสียงต้นแบบ
            </label>
            <div className="mt-2.5 flex gap-2">
              {(['en-US', 'en-GB'] as AccentId[]).map((acc) => (
                <button
                  key={acc}
                  type="button"
                  onClick={() => onUpdateSettings({ accent: acc })}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    progress.accent === acc
                      ? 'bg-[#68806B] text-white'
                      : 'bg-white text-[#4E5A4F]'
                  }`}
                >
                  {acc === 'en-US' ? 'American (US)' : 'British (UK)'}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#EFF3EE] p-4">
            <label className="text-xs font-semibold text-[#4B584C]">ความเร็วเสียงปกติ</label>
            <div className="mt-2.5 flex gap-2">
              {[
                { label: '0.75x ช้า', value: 0.75 },
                { label: '0.96x ปกติ', value: 0.96 },
                { label: '1.12x เร็ว', value: 1.12 },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onUpdateSettings({ speechRate: opt.value })}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    Math.abs(progress.speechRate - opt.value) < 0.05
                      ? 'bg-[#68806B] text-white'
                      : 'bg-white text-[#4E5A4F]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#EFF3EE] p-4 sm:col-span-2">
            <label className="text-xs font-semibold text-[#4B584C]">เป้าหมายฝึกพูดต่อวัน</label>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[10, 15, 25].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onUpdateSettings({ dailyGoalMinutes: mins })}
                  className={`py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    progress.dailyGoalMinutes === mins
                      ? 'bg-[#68806B] text-white'
                      : 'bg-white text-[#4E5A4F]'
                  }`}
                >
                  {mins} นาที / วัน
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PWA Offline & Install Card */}
      <section className="matte-card rounded-[26px] p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E2EBE1] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-[#4E6650]" />
            </div>
            <div>
              <h2 className="font-bold text-base text-[#2B302A]">แอป PWA และการใช้งานออฟไลน์</h2>
              <p className="text-xs text-[#59665A] mt-0.5 leading-relaxed">
                ติดตั้งลงหน้าจอมือถือหรือคอมพิวเตอร์เพื่อเปิดฝึกพูดได้เต็มจอทุกที่ แม้ไม่มีอินเทอร์เน็ต
              </p>
            </div>
          </div>
          <span
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
              isOnline ? 'bg-[#E1EDE0] text-[#3F6343]' : 'bg-[#F3DFCC] text-[#774E2A]'
            }`}
          >
            {isOnline ? 'ออนไลน์' : 'โหมดออฟไลน์'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isStandalone ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#47644A] bg-[#E5EFE4] px-3.5 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
              ติดตั้งเป็นแอป PWA เรียบร้อยแล้ว
            </span>
          ) : canInstallPwa ? (
            <button
              type="button"
              onClick={onInstallPwa}
              className="sand-pill-btn px-5 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              ติดตั้ง Nativa ลงหน้าจอหลัก
            </button>
          ) : (
            <p className="text-xs text-[#606D61]">
              บน Safari iOS: กดปุ่มแชร์ (Share) แล้วเลือก “เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)”
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#5D7360]/12 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRetakePlacement}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#E8EFE7] hover:bg-[#DCE7DB] text-[#3B4B3D] cursor-pointer"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            ทำแบบทดสอบวัดระดับใหม่
          </button>

          <button
            type="button"
            onClick={handleExportBackup}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-[#5D7360]/18 hover:bg-[#F3F6F2] text-[#3B4B3D] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            สำรองข้อมูล (JSON)
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#8C5044] hover:bg-[#F5E7E4] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              รีเซ็ตความคืบหน้า
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetAll();
                }}
                className="px-3.5 py-2 rounded-full text-xs font-bold bg-[#B65645] text-white cursor-pointer"
              >
                ยืนยันล้างข้อมูลทั้งหมด
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-full text-xs font-semibold bg-white text-[#525E53] cursor-pointer"
              >
                ยกเลิก
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
