import type { ConnectedSpeechRule, PhrasingLadder } from '../types';

export const CONNECTED_SPEECH_RULES: ConnectedSpeechRule[] = [
  {
    id: 'cs-linking',
    title: 'Consonant → Vowel Linking',
    titleTh: 'เชื่อมเสียงพยัญชนะท้ายเข้าสระคำถัดไป',
    level: 'A1',
    summaryTh:
      'เจ้าของภาษาไม่ได้พูดหยุดทีละคำเหมือนอ่านหนังสือ แต่จะลากเสียงพยัญชนะท้ายคำหน้าไปชนกับเสียงสระของคำหลังให้ไหลเป็นคลื่นเดียวกัน',
    examples: [
      {
        written: 'Pick it up.',
        spoken: 'Pi-ki-tup.',
        ipa: '/ˈpɪk.ɪ.tʌp/',
        meaningTh: 'หยิบมันขึ้นมา',
      },
      {
        written: 'Grab an iced latte.',
        spoken: 'Gra-ba-niced latte.',
        ipa: '/ɡræ.bən aɪst ˈlɑːteɪ/',
        meaningTh: 'สั่งลาเต้เย็นสักแก้ว',
      },
    ],
  },
  {
    id: 'cs-reductions',
    title: 'Natural Reductions (Wanna / Gonna)',
    titleTh: 'การย่อเสียงคำเชื่อมให้พูดได้เร็วขึ้น',
    level: 'A2',
    summaryTh:
      'คำโครงสร้างอย่าง want to, going to, got to มักไม่ถูกเน้นเสียง ทำให้ลดรูปเป็น wanna, gonna, gotta ในภาษาพูดทั่วไป (ไม่ใช้ในงานเขียนทางการ)',
    examples: [
      {
        written: 'Do you want to grab lunch?',
        spoken: 'D’ya wanna grab lunch?',
        ipa: '/dʒə ˈwɑːnə ɡræb lʌntʃ/',
        meaningTh: 'ไปหาอะไรกินมื้อเที่ยงกันไหม?',
      },
      {
        written: 'I am going to head out soon.',
        spoken: 'I’m gonna hea-dout soon.',
        ipa: '/aɪm ˈɡʌnə hed aʊt suːn/',
        meaningTh: 'เดี๋ยวฉันจะออกไปแล้วนะ',
      },
    ],
  },
  {
    id: 'cs-flap-t',
    title: 'The American Flap T',
    titleTh: 'เสียง T นุ่มแบบกึ่ง D ระหว่างสระ',
    level: 'B1',
    summaryTh:
      'ในสำเนียงอเมริกัน ตัว T ที่อยู่ระหว่างเสียงสระและไม่ได้เน้นหนัก จะแตะลิ้นเบาๆ คล้ายเสียง D นุ่มๆ (เช่น water, better, a lot of)',
    examples: [
      {
        written: 'A bottle of water, please.',
        spoken: 'A boddle-ov wadder, please.',
        ipa: '/ə ˈbɑːɾəl əv ˈwɔːɾɚ/',
        meaningTh: 'ขอน้ำเปล่าหนึ่งขวดครับ',
      },
      {
        written: 'What a great idea!',
        spoken: 'Whadda grea-didea!',
        ipa: '/ˈwʌɾə ɡreɪɾ aɪˈdiːə/',
        meaningTh: 'เป็นไอเดียที่เยี่ยมมาก!',
      },
    ],
  },
  {
    id: 'cs-schwa',
    title: 'Schwa /ə/ & Stress-Timed Rhythm',
    titleTh: 'จังหวะหนัก-เบาด้วยเสียงชวา /ə/',
    level: 'B2',
    summaryTh:
      'ภาษาอังกฤษเป็นภาษาที่ยึดจังหวะตาม "คำที่เน้น" (Content words) ส่วนคำเล็กๆ อย่าง to, for, of, can จะถูกบีบเสียงให้สั้นและเบาเป็นเสียง "เออะ" (/ə/)',
    examples: [
      {
        written: 'I can do it for you.',
        spoken: 'I k’n DO-it f’r-ya.',
        ipa: '/aɪ kən ˈduː ɪt fɚ jə/',
        meaningTh: 'เดี๋ยวฉันทำให้คุณเอง',
      },
      {
        written: 'What are you up to tonight?',
        spoken: 'Whaddaya UP to t’night?',
        ipa: '/ˈwʌɾəjə ˈʌp tə təˈnaɪt/',
        meaningTh: 'คืนนี้มีแพลนทำอะไรไหม?',
      },
    ],
  },
  {
    id: 'cs-intonation',
    title: 'Nuance Through Intonation',
    titleTh: 'เปลี่ยนความหมายและอารมณ์ด้วยโทนเสียง',
    level: 'C1',
    summaryTh:
      'เจ้าของภาษาใช้โทนเสียงขึ้น-ลง (Pitch contour) เพื่อสื่อความหมายแฝง เช่น การลังเล การถนอมน้ำใจ หรือการประชดเบาๆ โดยไม่ต้องเปลี่ยนคำศัพท์เลย',
    examples: [
      {
        written: 'That’s… interesting. (Fall-Rise)',
        spoken: 'That’s… IN-ter-es-ting ↘↗',
        ipa: '/ðæts ˈɪntrəstɪŋ/',
        meaningTh: 'ก็น่าสนใจดีนะ… (แต่แอบไม่ค่อยเห็นด้วยเท่าไหร่)',
      },
      {
        written: 'Sure, why not! (Bright Fall)',
        spoken: 'SURE, why NOT! ↗↘',
        ipa: '/ʃʊr waɪ nɑːt/',
        meaningTh: 'เอาสิ! ได้เลย!',
      },
    ],
  },
];

export const PHRASING_LADDERS: PhrasingLadder[] = [
  {
    id: 'ladder-tired',
    topicTh: 'บอกความรู้สึกเหนื่อยล้า',
    meaningTh: 'วันนี้เหนื่อยหมดแรงเลย',
    rungs: [
      {
        level: 'A1-A2',
        labelTh: 'สื่อสารชัด ตรงประเด็น',
        sentence: 'I am really tired today.',
        spokenCue: "I'm REAL-ly TIRED t'day.",
        noteTh: 'ใช้ได้ดีในชีวิตประจำวัน เข้าใจง่ายทันที',
      },
      {
        level: 'B1-B2',
        labelTh: 'เป็นธรรมชาติ มีน้ำหนักมากขึ้น',
        sentence: "I'm completely drained after work.",
        spokenCue: "I'm com-PLETE-ly DRAINED af-ter WORK.",
        noteTh: 'drained ให้ภาพเหมือนแบตหมด เกลี้ยงเลย',
      },
      {
        level: 'C1-C2',
        labelTh: 'ลีลาเจ้าของภาษาเต็มตัว',
        sentence: "I'm totally wiped out — today really took it out of me.",
        spokenCue: "I'm TO-tally wiped OUT — t'day REAL-ly too-ki-tout of me.",
        noteTh: 'สำนวน "took it out of me" เป็นคำที่ Native ใช้บ่อยมากเมื่อวันที่ผ่านมาสูบพลังไปหมด',
      },
    ],
  },
  {
    id: 'ladder-busy',
    topicTh: 'บอกว่ายุ่งมาก',
    meaningTh: 'ช่วงนี้งานรัดตัวสุดๆ',
    rungs: [
      {
        level: 'A1-A2',
        labelTh: 'พื้นฐานเข้าใจง่าย',
        sentence: 'I am very busy this week.',
        spokenCue: "I'm VE-ry BI-sy this WEEK.",
        noteTh: 'ชัดเจน ตรงตัว ใช้ได้ทุกสถานการณ์',
      },
      {
        level: 'B1-B2',
        labelTh: 'ภาษาพูดที่ลื่นไหล',
        sentence: "I've got a lot on my plate this week.",
        spokenCue: "I've go-da LOT on my PLATE this week.",
        noteTh: 'a lot on my plate ใช้ได้ทั้งกับเพื่อนและในที่ทำงาน',
      },
      {
        level: 'C1-C2',
        labelTh: 'Native สไตล์สุภาพและเห็นภาพ',
        sentence: "I'm completely swamped at the moment — barely coming up for air.",
        spokenCue: "I'm com-PLETE-ly SWAMPED at the MO-ment — BARE-ly com-ing UP for air.",
        noteTh: 'swamped + barely coming up for air สื่อว่ายุ่งจนแทบไม่มีเวลาหายใจแบบ Native แท้ๆ',
      },
    ],
  },
  {
    id: 'ladder-agree',
    topicTh: 'เห็นด้วยอย่างยิ่ง',
    meaningTh: 'เห็นด้วยสุดๆ คิดเหมือนกันเลย',
    rungs: [
      {
        level: 'A1-A2',
        labelTh: 'พื้นฐานเข้าใจง่าย',
        sentence: 'Yes, I agree with you.',
        spokenCue: 'YES, I a-GREE with you.',
        noteTh: 'ตรงไปตรงมา ใช้ได้เสมอ',
      },
      {
        level: 'B1-B2',
        labelTh: 'ตอบรับแบบเป็นกันเอง',
        sentence: 'Totally! You make a really good point.',
        spokenCue: 'TO-tally! You make-a REAL-ly good POINT.',
        noteTh: 'เสริมคำชมเล็กน้อยให้บทสนทนาไหลลื่นและเป็นมิตร',
      },
      {
        level: 'C1-C2',
        labelTh: 'จังหวะและอารมณ์แบบ Native',
        sentence: "Couldn't agree more — you took the words right out of my mouth.",
        spokenCue: "COULD-n't a-GREE more — you took the WORDS right ou-da my mouth.",
        noteTh: 'ละประธาน I ข้างหน้า (Couldn’t agree more) ทำให้ฟังดูคล่องและเป็นธรรมชาติสุดๆ',
      },
    ],
  },
  {
    id: 'ladder-understand',
    topicTh: 'บอกว่าเข้าใจแล้ว',
    meaningTh: 'เข้าใจแจ่มแจ้งเลย',
    rungs: [
      {
        level: 'A1-A2',
        labelTh: 'พื้นฐานชัดเจน',
        sentence: 'Okay, I understand now.',
        spokenCue: 'O-KAY, I un-der-STAND now.',
        noteTh: 'ชัดและสุภาพ',
      },
      {
        level: 'B1-B2',
        labelTh: 'ภาษาสนทนาที่เจ้าของภาษาใช้จริง',
        sentence: 'Got it, that makes a lot of sense.',
        spokenCue: 'GO-dit, that makes-a LOT of sense.',
        noteTh: 'makes sense เป็นวลีทองที่ใช้แทน I understand ได้เนียนมาก',
      },
      {
        level: 'C1-C2',
        labelTh: 'Native สั้น กระชับ มีเสน่ห์',
        sentence: 'Crystal clear — thanks for walking me through it.',
        spokenCue: 'CRYS-tal CLEAR — thanks for WALK-ing me through-it.',
        noteTh: 'walking someone through = อธิบายทีละขั้นอย่างชัดเจน นิยมมากในที่ทำงานระดับสากล',
      },
    ],
  },
];
