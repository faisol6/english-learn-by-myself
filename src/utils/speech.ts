import type { AccentId } from '../types';

export interface WordMatchResult {
  word: string;
  matched: boolean;
}

export interface SpeakingEvaluation {
  transcript: string;
  score: number;
  wordResults: WordMatchResult[];
  feedbackTh: string;
}

let activeUtterance: SpeechSynthesisUtterance | null = null;

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

function pickBestVoice(accent: AccentId): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferredKeywords =
    accent === 'en-US'
      ? ['Google US English', 'Samantha', 'Aria', 'Jenny', 'Natural', 'en-US', 'en_US']
      : ['Google UK English Female', 'Google UK English Male', 'Daniel', 'Sonia', 'Libby', 'Natural', 'en-GB', 'en_GB'];

  for (const kw of preferredKeywords) {
    const exact = voices.find(
      (v) =>
        (v.name.toLowerCase().includes(kw.toLowerCase()) || v.lang.toLowerCase().includes(kw.toLowerCase())) &&
        v.lang.toLowerCase().startsWith(accent.toLowerCase().slice(0, 5))
    );
    if (exact) return exact;
  }

  const sameLocale = voices.find((v) => v.lang.toLowerCase().startsWith(accent.toLowerCase()));
  if (sameLocale) return sameLocale;

  return voices.find((v) => v.lang.toLowerCase().startsWith('en')) ?? null;
}

export function stopSpeaking(): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.cancel();
  activeUtterance = null;
}

export function speakText(
  text: string,
  options?: {
    accent?: AccentId;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (!isSpeechSynthesisSupported()) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();
  const accent = options?.accent ?? 'en-US';
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = accent;
  utterance.rate = options?.rate ?? 0.96;
  utterance.pitch = 1.0;

  const voice = pickBestVoice(accent);
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => {
    activeUtterance = null;
    options?.onEnd?.();
  };
  utterance.onerror = () => {
    activeUtterance = null;
    options?.onEnd?.();
  };

  activeUtterance = utterance;
  // Ensure voices are loaded cleanly
  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      const loadedVoice = pickBestVoice(accent);
      if (loadedVoice && activeUtterance) {
        activeUtterance.voice = loadedVoice;
      }
    };
  }
  window.speechSynthesis.speak(utterance);
}

function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/[^a-z0-9']/g, '');
}

const EQUIVALENT_FORMS: Record<string, string[]> = {
  "i'm": ['im', 'i', 'am'],
  "don't": ['dont', 'do', 'not'],
  "can't": ['cant', 'cannot'],
  "won't": ['wont', 'will', 'not'],
  "it's": ['its', 'it', 'is'],
  "that's": ['thats', 'that', 'is'],
  "you're": ['youre', 'you', 'are'],
  "we're": ['were', 'we', 'are'],
  "they're": ['theyre', 'they', 'are'],
  "what's": ['whats', 'what', 'is'],
  "there's": ['theres', 'there', 'is'],
  "didn't": ['didnt', 'did', 'not'],
  "couldn't": ['couldnt', 'could', 'not'],
  "wouldn't": ['wouldnt', 'would', 'not'],
  "haven't": ['havent', 'have', 'not'],
  "i've": ['ive', 'i', 'have'],
  "i'd": ['id', 'i', 'would'],
  "i'll": ['ill', 'i', 'will'],
  "you'd": ['youd', 'you', 'would'],
  "let's": ['lets', 'let', 'us'],
  wanna: ['want', 'to'],
  gonna: ['going', 'to'],
  gotta: ['got', 'to'],
  kinda: ['kind', 'of'],
  sorta: ['sort', 'of'],
};

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function evaluateSpokenMatch(target: string, spoken: string): SpeakingEvaluation {
  const rawTargetWords = target.split(/\s+/).filter(Boolean);
  const spokenNormalized = spoken
    .split(/\s+/)
    .map(normalizeWord)
    .filter(Boolean);

  const spokenPool = new Set<string>(spokenNormalized);
  // Also expand contractions in spoken transcript for fair evaluation
  for (const w of spokenNormalized) {
    const eq = EQUIVALENT_FORMS[w];
    if (eq) eq.forEach((e) => spokenPool.add(e));
  }

  let matchedCount = 0;
  const wordResults: WordMatchResult[] = rawTargetWords.map((raw) => {
    const clean = normalizeWord(raw);
    if (!clean) return { word: raw, matched: true };

    let matched = spokenPool.has(clean);
    if (!matched && EQUIVALENT_FORMS[clean]) {
      matched = EQUIVALENT_FORMS[clean].some((part) => spokenPool.has(part));
    }
    if (!matched && clean.length >= 4) {
      for (const s of spokenNormalized) {
        if (Math.abs(s.length - clean.length) <= 1 && levenshtein(s, clean) <= 1) {
          matched = true;
          break;
        }
      }
    }

    if (matched) matchedCount += 1;
    return { word: raw, matched };
  });

  const score = rawTargetWords.length
    ? Math.round((matchedCount / rawTargetWords.length) * 100)
    : 0;

  let feedbackTh = 'ลองฟังเสียงต้นแบบอีกรอบแล้วพูดตามจังหวะช้าๆ นะครับ';
  if (score >= 90) {
    feedbackTh = 'ยอดเยี่ยมมาก! จังหวะและการออกเสียงชัดใกล้เคียงเจ้าของภาษาเลย';
  } else if (score >= 75) {
    feedbackTh = 'ดีมาก! พูดได้เป็นธรรมชาติแล้ว ลองเน้นคำสีส้มอ่อนอีกนิดจะเป๊ะเลย';
  } else if (score >= 50) {
    feedbackTh = 'มาถูกทางแล้ว ลองกดฟังแบบ 0.75x แล้วพูดเชื่อมคำที่ยังตกหล่นดูนะครับ';
  }

  return {
    transcript: spoken,
    score,
    wordResults,
    feedbackTh,
  };
}

export interface SpeechRecognitionController {
  stop: () => void;
}

export function startSpeechRecognition(options: {
  accent: AccentId;
  onInterim?: (text: string) => void;
  onResult: (finalText: string) => void;
  onError: (reasonTh: string) => void;
  onEnd?: () => void;
}): SpeechRecognitionController | null {
  if (!isSpeechRecognitionSupported()) {
    options.onError('เบราว์เซอร์นี้ยังไม่รองรับระบบรู้จำเสียงพูด แนะนำ Chrome / Edge หรือใช้ปุ่มฝึกพูดแบบตรวจสอบด้วยตัวเอง');
    return null;
  }

  const w = window as unknown as Record<string, new () => {
    lang: string;
    interimResults: boolean;
    continuous: boolean;
    maxAlternatives: number;
    onresult: ((e: {
      results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
    }) => void) | null;
    onerror: ((e: { error: string }) => void) | null;
    onend: (() => void) | null;
    start: () => void;
    stop: () => void;
  }>;

  const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
  const recognition = new SpeechRec();
  recognition.lang = options.accent;
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;

  let finalTranscript = '';

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = 0; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) {
        finalTranscript += (finalTranscript ? ' ' : '') + res[0].transcript;
      } else {
        interim += res[0].transcript;
      }
    }
    if (interim) options.onInterim?.(interim.trim());
    if (finalTranscript) options.onResult(finalTranscript.trim());
  };

  recognition.onerror = (event) => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      options.onError('กรุณาอนุญาตการใช้ไมโครโฟนที่แถบ URL ของเบราว์เซอร์ก่อนนะครับ');
    } else if (event.error === 'no-speech') {
      options.onError('ยังไม่ได้ยินเสียงพูด ลองกดอัดแล้วพูดใกล้ไมค์อีกทีครับ');
    } else {
      options.onError(`เกิดข้อผิดพลาดในการฟังเสียง (${event.error}) ลองใหม่อีกครั้งนะครับ`);
    }
  };

  recognition.onend = () => {
    options.onEnd?.();
  };

  try {
    recognition.start();
  } catch {
    options.onError('ไม่สามารถเริ่มรับเสียงได้ในขณะนี้');
    return null;
  }

  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    },
  };
}
