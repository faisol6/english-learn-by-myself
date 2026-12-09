import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mic, Play, Square, Volume2 } from 'lucide-react';
import type { AccentId } from '../types';
import {
  evaluateSpokenMatch,
  isSpeechRecognitionSupported,
  speakText,
  startSpeechRecognition,
  stopSpeaking,
  type SpeakingEvaluation,
  type SpeechRecognitionController,
} from '../utils/speech';

interface SpeakingStudioCardProps {
  targetText: string;
  spokenCue: string;
  ipa?: string;
  meaningTh: string;
  tipTh?: string;
  accent: AccentId;
  defaultRate?: number;
  onScored?: (score: number) => void;
}

export function SpeakingStudioCard({
  targetText,
  spokenCue,
  ipa,
  meaningTh,
  tipTh,
  accent,
  defaultRate = 0.96,
  onScored,
}: SpeakingStudioCardProps) {
  const [isPlayingModel, setIsPlayingModel] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [evaluation, setEvaluation] = useState<SpeakingEvaluation | null>(null);
  const [errorTh, setErrorTh] = useState<string | null>(null);
  const [selfAudioUrl, setSelfAudioUrl] = useState<string | null>(null);
  const [selfPracticed, setSelfPracticed] = useState(false);

  const recRef = useRef<SpeechRecognitionController | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // Reset state when target sentence changes
    setEvaluation(null);
    setInterimText('');
    setErrorTh(null);
    setSelfPracticed(false);
    setSelfAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    return () => {
      recRef.current?.stop();
      stopSpeaking();
      mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [targetText]);

  const stopRecordingMedia = () => {
    if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') {
      try {
        mediaRecRef.current.stop();
      } catch {
        // ignore
      }
    }
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
  };

  const handlePlayModel = (rate: number) => {
    speakText(targetText, {
      accent,
      rate,
      onStart: () => setIsPlayingModel(true),
      onEnd: () => setIsPlayingModel(false),
    });
  };

  const handleToggleMic = async () => {
    if (isListening) {
      recRef.current?.stop();
      stopRecordingMedia();
      setIsListening(false);
      return;
    }

    stopSpeaking();
    setErrorTh(null);
    setInterimText('');

    // Optional self-voice recording via MediaRecorder so user can compare
    if (navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined') {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        chunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        recorder.onstop = () => {
          if (chunksRef.current.length > 0) {
            const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
            const url = URL.createObjectURL(blob);
            setSelfAudioUrl((prev) => {
              if (prev) URL.revokeObjectURL(prev);
              return url;
            });
          }
        };
        recorder.start();
        mediaRecRef.current = recorder;
      } catch {
        // Proceed with speech recognition even if MediaRecorder isn't available
      }
    }

    const controller = startSpeechRecognition({
      accent,
      onInterim: (text) => setInterimText(text),
      onResult: (finalText) => {
        const result = evaluateSpokenMatch(targetText, finalText);
        setEvaluation(result);
        setInterimText('');
        onScored?.(result.score);
      },
      onError: (msg) => {
        setErrorTh(msg);
        setIsListening(false);
        stopRecordingMedia();
      },
      onEnd: () => {
        setIsListening(false);
        stopRecordingMedia();
      },
    });

    if (controller) {
      recRef.current = controller;
      setIsListening(true);
    } else {
      stopRecordingMedia();
    }
  };

  const handlePlaySelf = () => {
    if (!selfAudioUrl) return;
    const audio = new Audio(selfAudioUrl);
    audio.play().catch(() => {
      // ignore autoplay block
    });
  };

  const handleSelfCheck = () => {
    setSelfPracticed(true);
    onScored?.(85);
  };

  const recognitionAvailable = isSpeechRecognitionSupported();

  return (
    <div className="rounded-[24px] bg-[#F7F8F5] border border-[#5D7360]/15 p-5 sm:p-6 space-y-4 shadow-sm">
      {/* Target Sentence */}
      <div>
        <p className="font-display text-lg sm:text-xl font-bold text-[#2B302A] leading-snug">
          “{targetText}”
        </p>
        <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#557058] tracking-wide">
          จังหวะเสียง Native: {spokenCue}
        </p>
        {ipa && <p className="text-xs text-[#738074] font-mono mt-0.5">{ipa}</p>}
        <p className="text-xs sm:text-sm text-[#576358] mt-2">{meaningTh}</p>
      </div>

      {tipTh && (
        <div className="rounded-xl bg-[#EDF2EC] px-3.5 py-2.5 text-xs text-[#4A584B] leading-relaxed">
          <span className="font-semibold text-[#3C513E]">เคล็ดลับออกเสียง: </span>
          {tipTh}
        </div>
      )}

      {/* Audio Playback Row */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handlePlayModel(defaultRate)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#68806B] hover:bg-[#576E5A] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <Volume2 className={`w-4 h-4 ${isPlayingModel ? 'animate-pulse' : ''}`} />
          <span>ฟังเสียง Native</span>
        </button>

        <button
          type="button"
          onClick={() => handlePlayModel(0.74)}
          className="px-3.5 py-2.5 rounded-full bg-white hover:bg-[#EEF2ED] text-xs font-semibold text-[#475448] border border-[#5D7360]/18 cursor-pointer"
        >
          ฟังช้า 0.75x
        </button>

        {selfAudioUrl && (
          <button
            type="button"
            onClick={handlePlaySelf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#F3DFCC] hover:bg-[#ECCEB4] text-xs font-semibold text-[#3B2E22] cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>ฟังเสียงตัวเอง</span>
          </button>
        )}
      </div>

      {/* Speaking Action Area */}
      <div className="pt-2 border-t border-[#5D7360]/12 flex flex-col items-center text-center gap-3">
        <div className="relative">
          {isListening && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-[#D28962]/45 animate-gentle-pulse"
            />
          )}
          <button
            type="button"
            onClick={handleToggleMic}
            className={`relative z-10 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-sm transition-all cursor-pointer ${
              isListening
                ? 'bg-[#C46A47] text-white shadow-md'
                : 'sand-pill-btn'
            }`}
          >
            {isListening ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>กำลังฟังเสียงพูด... แตะเพื่อหยุด</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>แตะแล้วพูดตาม (Shadowing)</span>
              </>
            )}
          </button>
        </div>

        {interimText && (
          <p className="text-xs italic text-[#5B685C]">กำลังจับเสียง: “{interimText}”</p>
        )}

        {errorTh && (
          <p className="text-xs text-[#A3543E] bg-[#F7EAE6] px-3.5 py-2 rounded-xl max-w-md">
            {errorTh}
          </p>
        )}

        {/* Word-by-word evaluation */}
        {evaluation && (
          <div className="w-full rounded-2xl bg-white border border-[#5D7360]/14 p-4 text-left space-y-2.5 animate-fade-up">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#556356]">ความแม่นยำการออกเสียง</span>
              <span
                className={`font-display text-lg font-extrabold ${
                  evaluation.score >= 80
                    ? 'text-[#48714D]'
                    : evaluation.score >= 55
                      ? 'text-[#B2763F]'
                      : 'text-[#AE5543]'
                }`}
              >
                {evaluation.score}%
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {evaluation.wordResults.map((w, i) => (
                <span
                  key={`${w.word}-${i}`}
                  className={`px-2 py-0.5 rounded-lg text-sm font-semibold ${
                    w.matched
                      ? 'bg-[#E1EFE1] text-[#355A39]'
                      : 'bg-[#F6E4DB] text-[#9E4F33]'
                  }`}
                >
                  {w.word}
                </span>
              ))}
            </div>

            <p className="text-xs text-[#59655A]">
              เสียงที่จับได้: <span className="italic">“{evaluation.transcript}”</span>
            </p>
            <p className="text-xs font-medium text-[#3F5342]">{evaluation.feedbackTh}</p>
          </div>
        )}

        {/* Graceful self-practice fallback */}
        {!evaluation && (
          <button
            type="button"
            onClick={handleSelfCheck}
            className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
              selfPracticed
                ? 'text-[#426A47] font-semibold'
                : 'text-[#667367] hover:text-[#2B302A] underline underline-offset-4'
            }`}
          >
            {selfPracticed ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>บันทึกการฝึกออกเสียงด้วยตัวเองแล้ว</span>
              </>
            ) : (
              <span>
                {recognitionAvailable
                  ? 'ไม่สะดวกใช้ไมค์ตอนนี้? แตะเพื่อยืนยันว่าฝึกพูดตามแล้ว'
                  : 'ฝึกพูดออกเสียงตามแล้ว (โหมดไม่มีไมค์)'}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
