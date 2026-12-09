import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Mic,
  Plus,
  RotateCw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { LEVEL_ORDER } from '../data/curriculum';
import { MASTER_VOCABULARY, VOCAB_CATEGORY_META } from '../data/vocabulary';
import type { AccentId, LevelId, SavedPhrase, VocabCategory, VocabEntry } from '../types';
import { speakText } from '../utils/speech';
import { SpeakingStudioCard } from './SpeakingStudioCard';

interface PhraseVaultViewProps {
  phrases: SavedPhrase[];
  accent: AccentId;
  speechRate: number;
  onSaveVocab: (entry: VocabEntry) => void;
  onAddVocabPack: (levels: LevelId[], packNameTh: string) => void;
  onReviewPhrase: (id: string, quality: 'again' | 'good' | 'easy') => void;
  onDeletePhrase: (id: string) => void;
  onPracticeMinutes: (mins: number, xp: number) => void;
}

export function PhraseVaultView({
  phrases,
  accent,
  speechRate,
  onSaveVocab,
  onAddVocabPack,
  onReviewPhrase,
  onDeletePhrase,
  onPracticeMinutes,
}: PhraseVaultViewProps) {
  const [mode, setMode] = useState<'lexicon' | 'srs'>('lexicon');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<LevelId | 'ALL'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<VocabCategory | 'ALL'>('ALL');
  const [shadowVocab, setShadowVocab] = useState<VocabEntry | null>(null);

  // SRS Flashcard state
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const savedIds = useMemo(() => new Set(phrases.map((p) => p.id)), [phrases]);

  const filteredVocab = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MASTER_VOCABULARY.filter((item) => {
      if (selectedLevel !== 'ALL' && item.level !== selectedLevel) return false;
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaningTh.toLowerCase().includes(q) ||
        item.exampleEn.toLowerCase().includes(q) ||
        (item.basicAlternative?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [searchQuery, selectedLevel, selectedCategory]);

  const now = Date.now();
  const duePhrases = phrases.filter((p) => new Date(p.nextReviewAt).getTime() <= now);
  const reviewQueue = duePhrases.length > 0 ? duePhrases : phrases;
  const activeCard = reviewQueue[0];

  const handleGrade = (quality: 'again' | 'good' | 'easy') => {
    if (!activeCard) return;
    onReviewPhrase(activeCard.id, quality);
    setFlipped(false);
    if (reviewQueue.length <= 1) {
      setIsReviewMode(false);
    }
  };

  return (
    <div className="space-y-6 pb-8 animate-fade-up">
      {/* Header */}
      <section className="matte-card rounded-[28px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5E7060]">
              Master Vocabulary & SRS Vault
            </p>
            <h1 className="text-2xl font-bold text-[#2B302A] mt-1">
              คลังคำศัพท์ A1 → C2 Advance & ระบบทบทวน
            </h1>
            <p className="text-xs sm:text-sm text-[#586559] mt-1">
              รวม {MASTER_VOCABULARY.length} คำศัพท์แกนหลัก, Phrasal Verbs, ศัพท์ทำงาน และคำ Advance C1–C2 พร้อมเทียบคำพื้นฐาน→คำโปร และฝึกพูดสด
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex p-1 rounded-full bg-[#E8EFE7] border border-[#5D7360]/12">
          <button
            type="button"
            onClick={() => setMode('lexicon')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mode === 'lexicon'
                ? 'bg-[#68806B] text-white shadow-sm'
                : 'text-[#4F5D50] hover:text-[#2B302A]'
            }`}
          >
            คลังคำศัพท์ทั้งหมด ({MASTER_VOCABULARY.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('srs')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mode === 'srs'
                ? 'bg-[#68806B] text-white shadow-sm'
                : 'text-[#4F5D50] hover:text-[#2B302A]'
            }`}
          >
            ชุดทบทวน SRS ของฉัน ({phrases.length})
          </button>
        </div>
      </section>

      {/* ==================== MODE 1: MASTER LEXICON ==================== */}
      {mode === 'lexicon' && (
        <div className="space-y-5">
          {/* Active Speaking Drawer for selected vocab */}
          {shadowVocab && (
            <section className="space-y-2 animate-fade-up">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#465E49]">
                  ฝึกพูดคำว่า “{shadowVocab.word}” ในประโยคจริง ({shadowVocab.level})
                </span>
                <button
                  type="button"
                  onClick={() => setShadowVocab(null)}
                  className="text-xs font-semibold text-[#606D61] hover:text-[#2B302A] underline cursor-pointer"
                >
                  ซ่อนห้องฝึก
                </button>
              </div>
              <SpeakingStudioCard
                targetText={shadowVocab.exampleEn}
                spokenCue={`${shadowVocab.word} ${shadowVocab.ipa}`}
                ipa={shadowVocab.ipa}
                meaningTh={shadowVocab.exampleTh}
                tipTh={shadowVocab.usageTipTh}
                accent={accent}
                defaultRate={speechRate}
                onScored={() => onPracticeMinutes(2, 15)}
              />
            </section>
          )}

          {/* Search & Filters */}
          <section className="matte-card rounded-[24px] p-4 sm:p-5 space-y-3.5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#738074] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาคำศัพท์ ไทย/อังกฤษ หรือคำพื้นฐานที่อยากอัปเกรด (เช่น important, busy, pivotal)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/90 border border-[#5D7360]/18 text-sm text-[#2B302A] placeholder:text-[#869287] focus:outline-none focus:border-[#68806B]"
              />
            </div>

            {/* CEFR Level Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-[#606D61] mr-1">ระดับ:</span>
              <button
                type="button"
                onClick={() => setSelectedLevel('ALL')}
                className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                  selectedLevel === 'ALL'
                    ? 'bg-[#2F372E] text-white'
                    : 'bg-[#EEF2ED] text-[#4F5D50] hover:bg-[#E1E9E0]'
                }`}
              >
                ทั้งหมด
              </button>
              {LEVEL_ORDER.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`font-display px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    selectedLevel === lvl
                      ? 'bg-[#68806B] text-white'
                      : 'bg-[#EEF2ED] text-[#4F5D50] hover:bg-[#E1E9E0]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-[#606D61] mr-1">หมวด:</span>
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  selectedCategory === 'ALL'
                    ? 'bg-[#2F372E] text-white'
                    : 'bg-white/80 text-[#526053] border border-[#5D7360]/14'
                }`}
              >
                ทุกหมวด
              </button>
              {(Object.keys(VOCAB_CATEGORY_META) as VocabCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#ECCEB4] text-[#2B302A]'
                      : 'bg-white/80 text-[#526053] border border-[#5D7360]/14 hover:bg-white'
                  }`}
                >
                  {VOCAB_CATEGORY_META[cat].shortTh}
                </button>
              ))}
            </div>

            {/* Quick Bulk Pack Buttons */}
            <div className="pt-2 border-t border-[#5D7360]/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#606D61]">
                แสดง <span className="font-bold text-[#2B302A]">{filteredVocab.length}</span> รายการ
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onAddVocabPack(['A1', 'A2'], 'ชุดเบสิค A1–A2')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EAF1E9] hover:bg-[#DCE8DA] text-[11px] font-bold text-[#3D5740] cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  เก็บชุดเบสิค A1–A2 เข้า SRS
                </button>
                <button
                  type="button"
                  onClick={() => onAddVocabPack(['C1', 'C2'], 'ชุด Advance C1–C2')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F3DFCC] hover:bg-[#EAD0B8] text-[11px] font-bold text-[#664120] cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" />
                  เก็บชุด Advance C1–C2 เข้า SRS
                </button>
              </div>
            </div>
          </section>

          {/* Vocab Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredVocab.map((item) => {
              const isSaved = savedIds.has(item.id);
              const isAdvanced = item.level === 'C1' || item.level === 'C2';
              return (
                <article
                  key={item.id}
                  className="matte-card rounded-[22px] p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    {/* Top badges */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`font-display text-[11px] font-extrabold px-2.5 py-0.5 rounded-md ${
                            isAdvanced
                              ? 'bg-[#68806B] text-white'
                              : 'bg-[#E4EDE3] text-[#3F5342]'
                          }`}
                        >
                          {item.level}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#EEF2ED] text-[#5B685C]">
                          {item.pos}
                        </span>
                        <span className="text-[11px] text-[#707D71]">
                          {VOCAB_CATEGORY_META[item.category].shortTh}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSaveVocab(item)}
                        className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#E2EFE2] text-[#355E39]'
                            : 'text-[#7A877B] hover:bg-[#EDF2EC] hover:text-[#2B302A]'
                        }`}
                        aria-label={isSaved ? 'เก็บในชุดทบทวนแล้ว' : 'เพิ่มเข้าชุดทบทวน SRS'}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Word + IPA */}
                    <div>
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <h3 className="font-display font-extrabold text-xl text-[#2B302A]">
                          {item.word}
                        </h3>
                        <span className="font-mono text-xs text-[#728073]">{item.ipa}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#415743] mt-0.5">
                        {item.meaningTh}
                      </p>
                    </div>

                    {/* Basic → Advanced Upgrade Pill */}
                    {item.basicAlternative && (
                      <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-xl bg-[#F6ECE1] text-[#664A2F]">
                        <span className="opacity-80">อัปเกรดจาก:</span>
                        <span className="line-through">{item.basicAlternative}</span>
                        <ArrowRight className="w-3 h-3" />
                        <span className="font-bold text-[#3D2B18]">{item.word}</span>
                      </div>
                    )}

                    {/* Example Sentence */}
                    <div className="rounded-xl bg-white/80 border border-[#5D7360]/10 p-3 space-y-1">
                      <p className="font-display text-xs sm:text-sm font-semibold text-[#2B302A] leading-snug">
                        “{item.exampleEn}”
                      </p>
                      <p className="text-xs text-[#5E6B5F]">{item.exampleTh}</p>
                    </div>

                    <p className="text-xs text-[#546255] leading-relaxed">
                      <span className="font-bold text-[#3D523F]">ทิปใช้จริง: </span>
                      {item.usageTipTh}
                    </p>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="pt-2 border-t border-[#5D7360]/10 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakText(item.word, { accent, rate: 0.9 })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E8EFE7] hover:bg-[#DAE6D9] text-xs font-semibold text-[#3C513E] cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>ฟังคำ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(item.exampleEn, { accent, rate: speechRate })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E8EFE7] hover:bg-[#DAE6D9] text-xs font-semibold text-[#3C513E] cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>ฟังประโยค</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShadowVocab(item)}
                      className="ml-auto inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#ECCEB4] hover:bg-[#E2BD9E] text-xs font-bold text-[#2B302A] cursor-pointer"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>ฝึกพูด</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== MODE 2: PERSONAL SRS FLASHCARDS ==================== */}
      {mode === 'srs' && (
        <div className="space-y-5">
          {phrases.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs font-semibold text-[#556356]">
                มี {phrases.length} รายการในคลัง · ถึงรอบทบทวน {duePhrases.length} รายการ
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsReviewMode((v) => !v);
                  setFlipped(false);
                }}
                className="sand-pill-btn px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
                <span>
                  {isReviewMode
                    ? 'กลับไปดูรายการทั้งหมด'
                    : duePhrases.length > 0
                      ? `เริ่มทบทวนแฟลชการ์ด (${duePhrases.length})`
                      : `ฝึกทบทวนทั้งหมด (${phrases.length})`}
                </span>
              </button>
            </div>
          )}

          {phrases.length === 0 && (
            <section className="matte-card rounded-[28px] p-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E5EEE4] flex items-center justify-center text-[#556E58]">
                <Bookmark className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-[#2B302A]">ยังไม่มีคำศัพท์ในชุดทบทวน SRS</h2>
                <p className="text-xs sm:text-sm text-[#5D6A5E] mt-1 max-w-md mx-auto">
                  กดไอคอนบุ๊กมาร์กที่คำศัพท์ในคลัง หรือโหลดชุดคำศัพท์เริ่มต้นลงชุดทบทวนได้เลยครับ
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onAddVocabPack(['A1', 'A2'], 'ชุดเบสิค A1–A2')}
                  className="sand-pill-btn px-5 py-3 rounded-full font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>เพิ่มชุดเบสิค A1–A2</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAddVocabPack(['C1', 'C2'], 'ชุด Advance C1–C2')}
                  className="px-5 py-3 rounded-full bg-[#68806B] hover:bg-[#576E5A] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>เพิ่มชุด Advance C1–C2</span>
                </button>
              </div>
            </section>
          )}

          {/* Active Flashcard Review */}
          {phrases.length > 0 && isReviewMode && activeCard && (
            <section className="matte-card rounded-[28px] p-6 sm:p-8 text-center space-y-5 animate-fade-up">
              <div className="flex items-center justify-between text-xs font-semibold text-[#5B685C]">
                <span className="font-display px-2.5 py-0.5 rounded-full bg-[#E3EBE2] text-[#3F5342]">
                  {activeCard.level}
                </span>
                <span>เหลืออีก {reviewQueue.length} ใบ</span>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#6B786C]">
                  ลองนึกและพูดคำ/ประโยคภาษาอังกฤษสำหรับความหมายนี้:
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#2B302A]">
                  “{activeCard.meaningTh}”
                </h2>
              </div>

              {!flipped ? (
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(true);
                    speakText(activeCard.native, { accent, rate: speechRate });
                  }}
                  className="sand-pill-btn px-8 py-3.5 rounded-full font-bold text-sm cursor-pointer"
                >
                  เฉลยและฟังเสียง Native
                </button>
              ) : (
                <div className="space-y-4 animate-fade-up">
                  <div className="rounded-2xl bg-[#EAF1E9] border border-[#68806B]/25 p-5 text-left space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-bold text-lg sm:text-xl text-[#262C26]">
                        {activeCard.native}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakText(activeCard.native, { accent, rate: speechRate })}
                        className="p-2.5 rounded-full bg-[#68806B] text-white shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#4B684E]">{activeCard.spokenForm}</p>
                    <p className="text-xs text-[#556356] leading-relaxed">{activeCard.tipTh}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleGrade('again')}
                      className="py-3 rounded-2xl bg-[#F6E5DE] hover:bg-[#F0D6CB] text-xs font-bold text-[#8E4630] cursor-pointer"
                    >
                      ยังไม่คล่อง (ทวนอีก)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('good')}
                      className="py-3 rounded-2xl bg-[#E3EEE2] hover:bg-[#D5E6D4] text-xs font-bold text-[#3C5C40] cursor-pointer"
                    >
                      จำได้แล้ว (+{Math.max(1, activeCard.intervalDays * 2)} วัน)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('easy')}
                      className="py-3 rounded-2xl bg-[#68806B] hover:bg-[#576E5A] text-xs font-bold text-white cursor-pointer"
                    >
                      ติดปากแล้ว!
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Saved List */}
          {phrases.length > 0 && !isReviewMode && (
            <div className="space-y-3">
              {phrases.map((item) => {
                const isDue = new Date(item.nextReviewAt).getTime() <= now;
                return (
                  <div
                    key={item.id}
                    className="matte-card rounded-[22px] p-4 sm:p-5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#E4EDE3] text-[#3F5342]">
                          {item.level}
                        </span>
                        {isDue ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E5F2D]">
                            <Sparkles className="w-3 h-3" />
                            ถึงรอบทบทวน
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#557058]">
                            <CheckCircle2 className="w-3 h-3" />
                            ทวนแล้ว {item.reviewCount} ครั้ง
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-display font-bold text-base text-[#2B302A]">
                        {item.native}
                      </p>
                      <p className="text-xs font-medium text-[#4F6B52] mt-0.5">{item.spokenForm}</p>
                      <p className="text-xs text-[#5E6B5F] mt-1">{item.meaningTh}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakText(item.native, { accent, rate: speechRate })}
                        aria-label="ฟังเสียง"
                        className="p-2.5 rounded-full bg-[#E8EFE7] hover:bg-[#DAE6D9] text-[#3F5342] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePhrase(item.id)}
                        aria-label="ลบรายการ"
                        className="p-2.5 rounded-full hover:bg-[#F5E6E1] text-[#8E6F67] hover:text-[#9F4834] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
