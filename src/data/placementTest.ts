import type { LevelId, PlacementQuestion } from '../types';

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pq-1',
    targetLevel: 'A1',
    category: 'phrasing',
    categoryLabelTh: 'การทักทายพื้นฐาน',
    promptTh: 'เมื่อเพื่อนต่างชาติถามว่า "How’s it going?" คำตอบแบบธรรมชาติที่สุดคือข้อไหน?',
    options: [
      { label: 'Pretty good, thanks! How about you?', detail: 'สบายดี ขอบคุณนะ แล้วคุณล่ะ?' },
      { label: 'It is going to the office.', detail: 'กำลังไปที่ออฟฟิศ' },
      { label: 'Yes, I go very fine.', detail: 'ใช่ ฉันไปดีมาก' },
    ],
    correctIndex: 0,
    weight: 1,
  },
  {
    id: 'pq-2',
    targetLevel: 'A2',
    category: 'listening',
    categoryLabelTh: 'ฟังจับใจความ (Audio)',
    promptTh: 'กดฟังเสียง แล้วเลือกความหมายที่เจ้าของภาษาต้องการสื่อ',
    audioText: "Hey, wanna grab a quick coffee before the meeting?",
    options: [
      { label: 'ชวนไปซื้อกาแฟดื่มเร็วๆ ก่อนเข้าประชุม' },
      { label: 'บอกว่าลืมแก้วกาแฟไว้ในห้องประชุม' },
      { label: 'ถามว่ากาแฟในห้องประชุมอร่อยไหม' },
    ],
    correctIndex: 0,
    weight: 1.2,
  },
  {
    id: 'pq-3',
    targetLevel: 'A2',
    category: 'connected-speech',
    categoryLabelTh: 'การเชื่อมเสียง (Connected Speech)',
    promptTh: 'เวลาเจ้าของภาษาพูดเร็วๆ ว่า "Didja eat yet?" เขากำลังพูดประโยคไหน?',
    audioText: 'Did you eat yet?',
    options: [
      { label: 'Did you eat yet?' },
      { label: 'Do you need it?' },
      { label: 'Did they meet yet?' },
    ],
    correctIndex: 0,
    weight: 1.4,
  },
  {
    id: 'pq-4',
    targetLevel: 'B1',
    category: 'phrasing',
    categoryLabelTh: 'สำนวนสนทนาประจำวัน',
    promptTh: 'เพื่อนถามว่าอยากกินอะไรเย็นนี้ คุณอยากบอกว่า "อะไรก็ได้เลย แล้วแต่เลย" แบบ Native ควรพูดว่า?',
    options: [
      { label: "I'm down for whatever." },
      { label: 'Everything is up to your eating.' },
      { label: 'I can eat any kind of food no problem.' },
    ],
    correctIndex: 0,
    weight: 1.6,
  },
  {
    id: 'pq-5',
    targetLevel: 'B2',
    category: 'nuance',
    categoryLabelTh: 'การพูดให้สุภาพและนุ่มนวล',
    promptTh: 'ในการประชุม คุณอยากแย้งไอเดียเพื่อนร่วมงานอย่างสุภาพและมืออาชีพแบบเจ้าของภาษา ควรเปิดประโยคยังไง?',
    options: [
      { label: "I see where you're coming from, though one snag we might hit is..." },
      { label: 'Your idea is wrong because there is a problem with...' },
      { label: 'Excuse me, I disagree with everything you said.' },
    ],
    correctIndex: 0,
    weight: 1.8,
  },
  {
    id: 'pq-6',
    targetLevel: 'B2',
    category: 'listening',
    categoryLabelTh: 'ฟังสำนวนในบริบทจริง (Audio)',
    promptTh: 'ฟังประโยคนี้แล้วเลือกความหมายที่ถูกต้องที่สุด',
    audioText: "Let's play it by ear this weekend and see how the weather holds up.",
    options: [
      { label: 'รอดูสถานการณ์หน้างานสุดสัปดาห์นี้ก่อน ค่อยตัดสินใจตามสภาพอากาศ' },
      { label: 'ชวนไปฟังดนตรีสดกลางแจ้งช่วงสุดสัปดาห์' },
      { label: 'บอกว่าได้ยินพยากรณ์อากาศว่าฝนจะตกหนักแน่นอน' },
    ],
    correctIndex: 0,
    weight: 2.0,
  },
  {
    id: 'pq-7',
    targetLevel: 'C1',
    category: 'nuance',
    categoryLabelTh: 'ความหมายแฝงระดับสูง (C1)',
    promptTh: 'ถ้าหัวหน้าพูดว่า "To put it mildly, the launch didn’t quite go as planned." เขาหมายความว่าอย่างไร?',
    options: [
      { label: 'พูดแบบถนอมน้ำใจคือ การเปิดตัวมีปัญหาหนักมาก / ไม่เป็นไปตามแผนเลย' },
      { label: 'การเปิดตัวราบรื่นและน่าประทับใจมาก' },
      { label: 'เขาอยากให้ทุกคนพูดเสียงเบาลงในงานเปิดตัว' },
    ],
    correctIndex: 0,
    weight: 2.2,
  },
  {
    id: 'pq-8',
    targetLevel: 'C2',
    category: 'nuance',
    categoryLabelTh: 'ลีลาแบบเจ้าของภาษา (C2 Native)',
    promptTh: 'เมื่อคุณเผลอทำเรื่องเปิ่นๆ แล้วอยากพูดติดตลกแบบถ่อมตัว (Understatement) เหมือน Native แท้ๆ ประโยคไหนเป๊ะที่สุด?',
    audioText: "Well, let's just say that wasn't my finest hour.",
    options: [
      { label: "Well, let's just say that wasn't my finest hour." },
      { label: 'I did a very foolish mistake in that one hour.' },
      { label: 'That time was extremely bad quality for me.' },
    ],
    correctIndex: 0,
    weight: 2.5,
  },
];

export function evaluatePlacement(answers: Record<string, number>): {
  level: LevelId;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  summaryTh: string;
} {
  let earned = 0;
  let totalWeight = 0;
  let correctCount = 0;

  for (const q of PLACEMENT_QUESTIONS) {
    totalWeight += q.weight;
    if (answers[q.id] === q.correctIndex) {
      earned += q.weight;
      correctCount += 1;
    }
  }

  const ratio = totalWeight > 0 ? earned / totalWeight : 0;
  const scorePercent = Math.round(ratio * 100);

  let level: LevelId = 'A1';
  let summaryTh = 'เริ่มปูฐานจากจังหวะเสียงและประโยคสั้นๆ ที่ใช้ได้จริงทุกวัน แล้วค่อยๆ ต่อยอดอย่างมั่นคงครับ';

  if (scorePercent >= 92) {
    level = 'C2';
    summaryTh = 'พื้นฐานและเซ้นส์ภาษาของคุณเฉียบคมมาก! พร้อมขัดเกลาลีลา ความละเอียดอ่อน และจังหวะพูดระดับ Native Mastery';
  } else if (scorePercent >= 78) {
    level = 'C1';
    summaryTh = 'คุณสื่อสารคล่องตัวและเข้าใจความหมายแฝงได้ดีแล้ว มาต่อยอดสำนวน ลีลา และการเชื่อมเสียงให้เนียนระดับ Native กันครับ';
  } else if (scorePercent >= 62) {
    level = 'B2';
    summaryTh = 'คุณมีพื้นฐานที่แข็งแรงพร้อมลุยบทสนทนาจริงและภาษาทำงาน มาอัปเกรดการพูดให้ลื่นไหลและนุ่มนวลยิ่งขึ้นครับ';
  } else if (scorePercent >= 45) {
    level = 'B1';
    summaryTh = 'คุณเริ่มสื่อสารเรื่องรอบตัวได้แล้ว ขั้นต่อไปคือฝึกเชื่อมประโยค เล่าเรื่อง และฟังเสียงเชื่อมแบบเจ้าของภาษาครับ';
  } else if (scorePercent >= 25) {
    level = 'A2';
    summaryTh = 'คุณคุ้นเคยกับคำศัพท์และประโยคพื้นฐานแล้ว มาฝึกพูดเป็นก้อนคำ (Chunks) ให้โต้ตอบชีวิตประจำวันได้ทันใจกันครับ';
  }

  return {
    level,
    scorePercent,
    correctCount,
    totalCount: PLACEMENT_QUESTIONS.length,
    summaryTh,
  };
}
