export interface MirrorVerb {
  id: string;
  v1: string;
  v1Third: string; // for He / She / It
  ving: string;
  v2: string;
  v3: string;
  meaningTh: string;
  irregular: boolean;
  objectEn: string;
  objectTh: string;
  routineKeyword: string;
  routineTh: string;
}

export type MirrorSubject = 'I' | 'You' | 'He' | 'She' | 'We' | 'They';

export const MIRROR_SUBJECTS: { id: MirrorSubject; labelTh: string; be: string; have: string; isThird: boolean }[] = [
  { id: 'I', labelTh: 'ฉัน', be: 'am', have: 'have', isThird: false },
  { id: 'You', labelTh: 'คุณ', be: 'are', have: 'have', isThird: false },
  { id: 'He', labelTh: 'เขา (ชาย)', be: 'is', have: 'has', isThird: true },
  { id: 'She', labelTh: 'เธอ (หญิง)', be: 'is', have: 'has', isThird: true },
  { id: 'We', labelTh: 'พวกเรา', be: 'are', have: 'have', isThird: false },
  { id: 'They', labelTh: 'พวกเขา', be: 'are', have: 'have', isThird: false },
];

export const TOP_20_VERBS: MirrorVerb[] = [
  {
    id: 'drink',
    v1: 'drink',
    v1Third: 'drinks',
    ving: 'drinking',
    v2: 'drank',
    v3: 'drunk',
    meaningTh: 'ดื่ม',
    irregular: true,
    objectEn: 'coffee',
    objectTh: 'กาแฟ',
    routineKeyword: 'every morning',
    routineTh: 'ทุกเช้า',
  },
  {
    id: 'eat',
    v1: 'eat',
    v1Third: 'eats',
    ving: 'eating',
    v2: 'ate',
    v3: 'eaten',
    meaningTh: 'กิน',
    irregular: true,
    objectEn: 'pad thai',
    objectTh: 'ผัดไทย',
    routineKeyword: 'every Friday',
    routineTh: 'ทุกวันศุกร์',
  },
  {
    id: 'go',
    v1: 'go',
    v1Third: 'goes',
    ving: 'going',
    v2: 'went',
    v3: 'gone',
    meaningTh: 'ไป',
    irregular: true,
    objectEn: 'to the gym',
    objectTh: 'ไปฟิตเนส',
    routineKeyword: 'every week',
    routineTh: 'ทุกสัปดาห์',
  },
  {
    id: 'work',
    v1: 'work',
    v1Third: 'works',
    ving: 'working',
    v2: 'worked',
    v3: 'worked',
    meaningTh: 'ทำงาน',
    irregular: false,
    objectEn: 'from home',
    objectTh: 'จากที่บ้าน',
    routineKeyword: 'usually',
    routineTh: 'เป็นประจำ',
  },
  {
    id: 'sleep',
    v1: 'sleep',
    v1Third: 'sleeps',
    ving: 'sleeping',
    v2: 'slept',
    v3: 'slept',
    meaningTh: 'นอนหลับ',
    irregular: true,
    objectEn: 'early',
    objectTh: 'เร็ว',
    routineKeyword: 'every night',
    routineTh: 'ทุกคืน',
  },
  {
    id: 'speak',
    v1: 'speak',
    v1Third: 'speaks',
    ving: 'speaking',
    v2: 'spoke',
    v3: 'spoken',
    meaningTh: 'พูด',
    irregular: true,
    objectEn: 'English out loud',
    objectTh: 'ภาษาอังกฤษออกเสียง',
    routineKeyword: 'every day',
    routineTh: 'ทุกวัน',
  },
  {
    id: 'buy',
    v1: 'buy',
    v1Third: 'buys',
    ving: 'buying',
    v2: 'bought',
    v3: 'bought',
    meaningTh: 'ซื้อ',
    irregular: true,
    objectEn: 'fresh fruit',
    objectTh: 'ผลไม้สด',
    routineKeyword: 'every weekend',
    routineTh: 'ทุกสุดสัปดาห์',
  },
  {
    id: 'see',
    v1: 'see',
    v1Third: 'sees',
    ving: 'seeing',
    v2: 'saw',
    v3: 'seen',
    meaningTh: 'เห็น / เจอ',
    irregular: true,
    objectEn: 'that movie',
    objectTh: 'หนังเรื่องนั้น',
    routineKeyword: 'often',
    routineTh: 'บ่อยๆ',
  },
  {
    id: 'take',
    v1: 'take',
    v1Third: 'takes',
    ving: 'taking',
    v2: 'took',
    v3: 'taken',
    meaningTh: 'หยิบ / ใช้เวลา / ขึ้นรถ',
    irregular: true,
    objectEn: 'the skytrain',
    objectTh: 'รถไฟฟ้า',
    routineKeyword: 'every morning',
    routineTh: 'ทุกเช้า',
  },
  {
    id: 'make',
    v1: 'make',
    v1Third: 'makes',
    ving: 'making',
    v2: 'made',
    v3: 'made',
    meaningTh: 'ทำ / สร้าง',
    irregular: true,
    objectEn: 'breakfast',
    objectTh: 'อาหารเช้า',
    routineKeyword: 'every day',
    routineTh: 'ทุกวัน',
  },
  {
    id: 'get',
    v1: 'get',
    v1Third: 'gets',
    ving: 'getting',
    v2: 'got',
    v3: 'gotten',
    meaningTh: 'ได้รับ / ซื้อ / ไปถึง',
    irregular: true,
    objectEn: 'iced matcha',
    objectTh: 'มัทฉะเย็น',
    routineKeyword: 'usually',
    routineTh: 'เป็นประจำ',
  },
  {
    id: 'have',
    v1: 'have',
    v1Third: 'has',
    ving: 'having',
    v2: 'had',
    v3: 'had',
    meaningTh: 'มี / กิน (มื้ออาหาร)',
    irregular: true,
    objectEn: 'lunch together',
    objectTh: 'มื้อเที่ยงด้วยกัน',
    routineKeyword: 'every Monday',
    routineTh: 'ทุกวันจันทร์',
  },
  {
    id: 'come',
    v1: 'come',
    v1Third: 'comes',
    ving: 'coming',
    v2: 'came',
    v3: 'come',
    meaningTh: 'มา',
    irregular: true,
    objectEn: 'home on time',
    objectTh: 'กลับบ้านตรงเวลา',
    routineKeyword: 'always',
    routineTh: 'เสมอ',
  },
  {
    id: 'give',
    v1: 'give',
    v1Third: 'gives',
    ving: 'giving',
    v2: 'gave',
    v3: 'given',
    meaningTh: 'ให้',
    irregular: true,
    objectEn: 'helpful feedback',
    objectTh: 'คำแนะนำที่เป็นประโยชน์',
    routineKeyword: 'always',
    routineTh: 'เสมอ',
  },
  {
    id: 'think',
    v1: 'think',
    v1Third: 'thinks',
    ving: 'thinking',
    v2: 'thought',
    v3: 'thought',
    meaningTh: 'คิด',
    irregular: true,
    objectEn: 'in English',
    objectTh: 'เป็นภาษาอังกฤษ',
    routineKeyword: 'every day',
    routineTh: 'ทุกวัน',
  },
  {
    id: 'meet',
    v1: 'meet',
    v1Third: 'meets',
    ving: 'meeting',
    v2: 'met',
    v3: 'met',
    meaningTh: 'พบ / เจอกัน',
    irregular: true,
    objectEn: 'new clients',
    objectTh: 'ลูกค้าใหม่',
    routineKeyword: 'every week',
    routineTh: 'ทุกสัปดาห์',
  },
  {
    id: 'leave',
    v1: 'leave',
    v1Third: 'leaves',
    ving: 'leaving',
    v2: 'left',
    v3: 'left',
    meaningTh: 'ออกจาก / ทิ้งไว้',
    irregular: true,
    objectEn: 'the office at six',
    objectTh: 'ออฟฟิศตอนหกโมง',
    routineKeyword: 'usually',
    routineTh: 'ปกติ',
  },
  {
    id: 'find',
    v1: 'find',
    v1Third: 'finds',
    ving: 'finding',
    v2: 'found',
    v3: 'found',
    meaningTh: 'หาเจอ / ค้นพบ',
    irregular: true,
    objectEn: 'great cafés',
    objectTh: 'คาเฟ่ดีๆ',
    routineKeyword: 'always',
    routineTh: 'เสมอ',
  },
  {
    id: 'tell',
    v1: 'tell',
    v1Third: 'tells',
    ving: 'telling',
    v2: 'told',
    v3: 'told',
    meaningTh: 'บอก / เล่า',
    irregular: true,
    objectEn: 'funny stories',
    objectTh: 'เรื่องตลก',
    routineKeyword: 'always',
    routineTh: 'เสมอ',
  },
  {
    id: 'feel',
    v1: 'feel',
    v1Third: 'feels',
    ving: 'feeling',
    v2: 'felt',
    v3: 'felt',
    meaningTh: 'รู้สึก',
    irregular: true,
    objectEn: 'more confident',
    objectTh: 'มั่นใจขึ้น',
    routineKeyword: 'every day',
    routineTh: 'ทุกวัน',
  },
];

export interface TensePictureCard {
  id: 'routine' | 'now' | 'past' | 'future' | 'experience';
  stepNum: string;
  pictureTitleTh: string;
  tenseEn: string;
  mentalImageTh: string;
  formulaShortTh: string;
  keywords: string[];
  sentenceEn: string;
  highlightedVerb: string;
  sentenceTh: string;
}

export function buildMirrorPictures(
  verb: MirrorVerb,
  subjectId: MirrorSubject
): TensePictureCard[] {
  const subj = MIRROR_SUBJECTS.find((s) => s.id === subjectId) ?? MIRROR_SUBJECTS[0];
  const presentVerb = subj.isThird ? verb.v1Third : verb.v1;

  const routineSentence =
    verb.routineKeyword === 'always' ||
    verb.routineKeyword === 'usually' ||
    verb.routineKeyword === 'often'
      ? `${subj.id} ${verb.routineKeyword} ${presentVerb} ${verb.objectEn}.`
      : `${subj.id} ${presentVerb} ${verb.objectEn} ${verb.routineKeyword}.`;

  return [
    {
      id: 'routine',
      stepNum: 'ภาพที่ 1',
      pictureTitleTh: 'ภาพของ “กิจวัตรและความจริง”',
      tenseEn: 'Present Simple',
      mentalImageTh: 'เรื่องที่ทำเป็นประจำ นิสัย หรือความจริงทั่วไป (ไม่เจาะจงว่ากำลังทำอยู่ตอนนี้)',
      formulaShortTh: subj.isThird
        ? `ประธาน ${subj.id} (คนเดียว) → กริยาเติม s/es (${presentVerb})`
        : `กริยาช่อง 1 ปกติได้เลย (${presentVerb})`,
      keywords: ['always (เสมอ)', 'usually (ปกติ)', 'every day (ทุกวัน)'],
      sentenceEn: routineSentence,
      highlightedVerb: presentVerb,
      sentenceTh: `${subj.labelTh}${verb.meaningTh}${verb.objectTh}${verb.routineTh}`,
    },
    {
      id: 'now',
      stepNum: 'ภาพที่ 2',
      pictureTitleTh: 'ภาพของ “กำลังทำอยู่ ณ วินาทีนี้”',
      tenseEn: 'Present Continuous',
      mentalImageTh: 'เหตุการณ์ที่กำลังเคลื่อนไหวอยู่ต่อหน้าต่อตาในขณะที่พูด (-ing = ภาพเคลื่อนไหว)',
      formulaShortTh: `${subj.id} ${subj.be} + กริยาเติม -ing (${subj.be} ${verb.ving})`,
      keywords: ['now (ตอนนี้)', 'right now (เดี๋ยวนี้)', 'at the moment (ขณะนี้)'],
      sentenceEn: `${subj.id} ${subj.be} ${verb.ving} ${verb.objectEn} right now.`,
      highlightedVerb: `${subj.be} ${verb.ving}`,
      sentenceTh: `${subj.labelTh}กำลัง${verb.meaningTh}${verb.objectTh}อยู่ตอนนี้เลย`,
    },
    {
      id: 'past',
      stepNum: 'ภาพที่ 3',
      pictureTitleTh: 'ภาพของ “จบไปแล้วในอดีต”',
      tenseEn: 'Past Simple',
      mentalImageTh: 'เหตุการณ์ที่เกิดขึ้นและจบลงไปแล้ว ไม่เกี่ยวกับปัจจุบันแล้ว',
      formulaShortTh: verb.irregular
        ? `กริยาช่อง 2 เปลี่ยนรูป: ${verb.v1} → ${verb.v2}`
        : `กริยาช่อง 2 เติม -ed: ${verb.v1} → ${verb.v2}`,
      keywords: ['yesterday (เมื่อวาน)', 'last night (เมื่อคืน)', 'ago (ที่ผ่านมา)'],
      sentenceEn: `${subj.id} ${verb.v2} ${verb.objectEn} yesterday.`,
      highlightedVerb: verb.v2,
      sentenceTh: `${subj.labelTh}${verb.meaningTh}${verb.objectTh}ไปเมื่อวาน`,
    },
    {
      id: 'future',
      stepNum: 'ภาพที่ 4',
      pictureTitleTh: 'ภาพของ “สิ่งที่จะทำในอนาคต”',
      tenseEn: 'Future (will / going to)',
      mentalImageTh: 'เรื่องที่ยังไม่เกิด แต่ตั้งใจหรือคาดว่าจะทำ (วาง will หรือ going to หน้าช่อง 1 ง่ายที่สุด!)',
      formulaShortTh: `will ${verb.v1} / ${subj.be} going to ${verb.v1} (ไม่ต้องเปลี่ยนรูปกริยาเลย!)`,
      keywords: ['tomorrow (พรุ่งนี้)', 'next week (สัปดาห์หน้า)', 'soon (เร็วๆ นี้)'],
      sentenceEn: `${subj.id} will ${verb.v1} ${verb.objectEn} tomorrow.`,
      highlightedVerb: `will ${verb.v1}`,
      sentenceTh: `${subj.labelTh}จะ${verb.meaningTh}${verb.objectTh}พรุ่งนี้`,
    },
    {
      id: 'experience',
      stepNum: 'ภาพพิเศษ +1',
      pictureTitleTh: 'ภาพของ “เคยทำ / ทำเรียบร้อยแล้ว”',
      tenseEn: 'Present Perfect (Have / Has)',
      mentalImageTh: 'ประสบการณ์ที่เคยทำ หรือเพิ่งทำเสร็จแล้วผลยังเชื่อมมาถึงตอนนี้',
      formulaShortTh: `${subj.id} ${subj.have} + ช่อง 3 (${subj.have} ${verb.v3})`,
      keywords: ['already (เรียบร้อยแล้ว)', 'ever (เคย)', 'since (ตั้งแต่)'],
      sentenceEn: `${subj.id} ${subj.have} already ${verb.v3} ${verb.objectEn}.`,
      highlightedVerb: `${subj.have} ... ${verb.v3}`,
      sentenceTh: `${subj.labelTh}${verb.meaningTh}${verb.objectTh}เรียบร้อยแล้ว`,
    },
  ];
}
