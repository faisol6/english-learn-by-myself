import type { Lesson, LevelId, TierId } from '../types';

export const LEVEL_ORDER: LevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export interface TierMeta {
  id: TierId;
  range: string;
  labelTh: string;
  taglineTh: string;
  descriptionTh: string;
  image: string;
  levels: LevelId[];
}

export const TIERS: TierMeta[] = [
  {
    id: 'beginner',
    range: 'A1–A2',
    labelTh: 'ระดับเริ่มต้น',
    taglineTh: 'วางรากฐานเสียงและประโยคธรรมชาติ',
    descriptionTh: 'เลิกแปลทีละคำ เริ่มฟัง-พูดเป็นก้อนวลีที่ใช้จริงในชีวิตประจำวัน',
    image: `${import.meta.env.BASE_URL}images/level-beginner.jpg`,
    levels: ['A1', 'A2'],
  },
  {
    id: 'intermediate',
    range: 'B1–B2',
    labelTh: 'ระดับกลาง',
    taglineTh: 'สร้างสมดุลความคล่องและการเชื่อมเสียง',
    descriptionTh: 'เล่าเรื่อง โต้ตอบ แสดงความเห็นอย่างสุภาพ และพูดได้ลื่นไหลในที่ทำงาน',
    image: `${import.meta.env.BASE_URL}images/level-intermediate.jpg`,
    levels: ['B1', 'B2'],
  },
  {
    id: 'advanced',
    range: 'C1–C2',
    labelTh: 'ระดับสูง',
    taglineTh: 'สำนวน ลีลา และจังหวะแบบ Native',
    descriptionTh: 'สื่อสารความหมายแฝง อารมณ์ขัน การโน้มน้าว และพูดโต้ตอบได้เฉียบคมเป็นธรรมชาติ',
    image: `${import.meta.env.BASE_URL}images/level-advanced.jpg`,
    levels: ['C1', 'C2'],
  },
];

export const LEVEL_META: Record<
  LevelId,
  {
    tier: TierId;
    nameEn: string;
    nameTh: string;
    goalTh: string;
  }
> = {
  A1: {
    tier: 'beginner',
    nameEn: 'Foundation',
    nameTh: 'ก้าวแรกอย่างเป็นธรรมชาติ',
    goalTh: 'ทักทาย แนะนำตัว และสั่งอาหารด้วยน้ำเสียงที่เป็นกันเอง',
  },
  A2: {
    tier: 'beginner',
    nameEn: 'Everyday Flow',
    nameTh: 'สื่อสารชีวิตประจำวันลื่นไหล',
    goalTh: 'นัดหมาย ชวนเพื่อน และตอบรับบทสนทนาได้อย่างทันใจ',
  },
  B1: {
    tier: 'intermediate',
    nameEn: 'Conversational Bridge',
    nameTh: 'เล่าเรื่องและเชื่อมความคิด',
    goalTh: 'เล่าประสบการณ์และแสดงความเห็นต่างอย่างนุ่มนวล',
  },
  B2: {
    tier: 'intermediate',
    nameEn: 'Confident Fluency',
    nameTh: 'คล่องแคล่วในงานและสังคม',
    goalTh: 'ประชุม เสนอไอเดีย และต่อรองอย่างมืออาชีพแบบ Native',
  },
  C1: {
    tier: 'advanced',
    nameEn: 'Nuance & Rhetoric',
    nameTh: 'สำนวน ลีลา และความหมายแฝง',
    goalTh: 'ใช้สำนวนธรรมชาติ โน้มน้าวใจ และอ่านนัยยะระหว่างบรรทัด',
  },
  C2: {
    tier: 'advanced',
    nameEn: 'Native Mastery',
    nameTh: 'พูดได้เป็นธรรมชาติระดับเจ้าของภาษา',
    goalTh: 'ปรับระดับภาษา อารมณ์ขันแบบถ่อมตัว และโต้ตอบฉับพลันได้ไร้รอยต่อ',
  },
};

export const LESSONS: Lesson[] = [
  // ==================== A1 ====================
  {
    id: 'a1-1',
    level: 'A1',
    tier: 'beginner',
    stepNumber: 1,
    title: 'Warm Natural Greetings',
    titleTh: 'ทักทายและเปิดบทสนทนาแบบไม่เกร็ง',
    subtitleTh: 'เปลี่ยนจาก "I am fine, thank you" มาใช้คำทักทายที่เจ้าของภาษาพูดกันทุกวัน',
    focusTag: 'Natural Openers',
    durationMin: 6,
    xp: 60,
    contrasts: [
      {
        id: 'c-a1-1-1',
        textbook: 'How are you? — I am fine, thank you, and you?',
        native: "How's it going? — Pretty good, thanks! How about you?",
        spokenForm: 'How-zit GO-ing? — PRET-ty good, thanks! How-bout YOU?',
        ipa: '/haʊz ɪt ˈɡoʊɪŋ/ — /ˈprɪɾi ɡʊd θæŋks/',
        meaningTh: 'เป็นไงบ้าง? — สบายดีเลย ขอบคุณนะ แล้วคุณล่ะ?',
        linkingTipTh:
          'เชื่อม "How’s + it" เป็น "How-zit" และลด "How about" เหลือ "How-bout" จะฟังดูเป็นกันเองทันที',
      },
      {
        id: 'c-a1-1-2',
        textbook: 'My hobby is listening to music.',
        native: "I'm really into indie music and coffee.",
        spokenForm: "I'm REAL-ly IN-to IN-die MU-sic an' COF-fee.",
        ipa: '/aɪm ˈrɪəli ˈɪntuː ˈɪndi ˈmjuːzɪk/',
        meaningTh: 'ช่วงนี้ฉันอินกับเพลงอินดี้และกาแฟมาก',
        linkingTipTh:
          'Native แทบไม่พูดคำว่า "My hobby is..." ในชีวิตจริง แต่จะใช้ "I’m really into..." แทน สั้นและเป็นธรรมชาติกว่ามาก',
      },
    ],
    listening: {
      promptTh: 'ฟังเสียงทักทายแล้วเลือกคำตอบที่เข้ากับจังหวะที่สุด',
      audioText: "Hey! Good to see you. How's it going?",
      contextTh: 'เพื่อนร่วมงานทักคุณตอนเช้าหน้าลิฟต์',
      options: [
        'Pretty good, thanks! How about you?',
        'Yes, I am going to my desk now.',
        'Good morning, my hobby is coffee.',
      ],
      correctIndex: 0,
      explanationTh:
        '"How’s it going?" เป็นคำทักทายแปลว่า "เป็นไงบ้าง" ตอบสั้นๆ ว่า "Pretty good, thanks! How about you?" คือจังหวะมาตรฐานของ Native',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "ช่วงนี้ฉันอินกับการทำอาหารมาก"',
      situationTh: 'เล่าความชอบให้เพื่อนใหม่ฟังแบบเป็นกันเอง',
      targetSentence: "I'm really into cooking lately.",
      chunks: ["I'm", 'really into', 'cooking', 'lately.'],
      hintTh: 'เริ่มด้วย I’m → ตามด้วยก้อนคำ really into → สิ่งที่ชอบ → ช่วงนี้ (lately)',
    },
    speakingDrills: [
      {
        id: 'sd-a1-1-1',
        text: "Pretty good, thanks! How about you?",
        spokenCue: 'PRET-ty good, thanks! How‿bout YOU?',
        ipa: '/ˈprɪɾi ɡʊd θæŋks haʊbaʊt juː/',
        meaningTh: 'สบายดีเลย ขอบคุณนะ แล้วคุณล่ะ?',
        tipTh: 'ยกเสียงสูงเล็กน้อยตรงคำว่า YOU? เพื่อโยนบทสนทนากลับไปให้คู่สนทนา',
      },
      {
        id: 'sd-a1-1-2',
        text: "I'm really into photography and travel.",
        spokenCue: "I'm REAL-ly IN-to pho-TOG-ra-phy an' TRA-vel.",
        ipa: '/aɪm ˈrɪəli ˈɪntuː fəˈtɑːɡrəfi/',
        meaningTh: 'ฉันชอบการถ่ายรูปและการท่องเที่ยวมากเลย',
        tipTh: 'ลงน้ำหนักที่ REAL-ly และ pho-TOG-ra-phy ส่วนคำว่า and ออกเสียงสั้นเบาเป็น "an’"',
      },
    ],
    roleplay: [
      {
        partnerName: 'Maya',
        partnerRole: 'เพื่อนใหม่ในคลาสเวิร์กชอป',
        partnerLine: "Hey! I'm Maya. Good to meet you — how's it going?",
        partnerLineTh: 'หวัดดี! ฉันมายา ยินดีที่ได้รู้จักนะ เป็นไงบ้าง?',
        promptTh: 'เลือกวิธีตอบกลับที่เป็นธรรมชาติที่สุด',
        options: [
          {
            text: "Hey Maya! Pretty good, thanks — good to meet you too.",
            tone: 'native',
            feedbackTh: 'เป๊ะเลย! สั้น อบอุ่น และรับส่งจังหวะเหมือนเจ้าของภาษา',
          },
          {
            text: 'Hello Maya. I am fine, thank you very much.',
            tone: 'textbook',
            feedbackTh: 'สุภาพและถูกต้อง แต่ฟังดูแข็งเหมือนอ่านจากตำรา ลองใช้ "Pretty good, thanks" จะเป็นกันเองกว่า',
          },
          {
            text: 'I am going to the workshop right now.',
            tone: 'unnatural',
            feedbackTh: '"How’s it going?" ไม่ได้ถามว่าจะไปไหน แต่แปลว่า "สบายดีไหม/เป็นไงบ้าง"',
          },
        ],
      },
      {
        partnerName: 'Maya',
        partnerRole: 'เพื่อนใหม่ในคลาสเวิร์กชอป',
        partnerLine: 'So what do you like doing outside of work?',
        partnerLineTh: 'แล้วนอกจากเรื่องงาน ชอบทำอะไรเวลาว่างเหรอ?',
        promptTh: 'ตอบเรื่องงานอดิเรกแบบ Native',
        options: [
          {
            text: "Lately, I'm really into specialty coffee and running.",
            tone: 'native',
            feedbackTh: 'ยอดเยี่ยม! ใช้ "Lately, I’m really into..." ฟังดูมีชีวิตชีวาและเปิดทางให้คุยต่อได้ง่าย',
          },
          {
            text: 'My hobby is drinking coffee and running.',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้ แต่คำว่า "My hobby is..." ไม่ค่อยถูกใช้ในบทสนทนาจริงของเจ้าของภาษา',
          },
        ],
      },
    ],
  },
  {
    id: 'a1-2',
    level: 'A1',
    tier: 'beginner',
    stepNumber: 2,
    title: 'Ordering Like a Local',
    titleTh: 'สั่งกาแฟและอาหารให้เป๊ะแบบเจ้าถิ่น',
    subtitleTh: 'ด่านเลื่อนระดับ A1 → A2: สั่งอาหาร สุภาพ กระชับ และฟังคำถามหน้าเคาน์เตอร์ทัน',
    focusTag: 'Gate A1 → A2',
    durationMin: 7,
    xp: 80,
    isGate: true,
    contrasts: [
      {
        id: 'c-a1-2-1',
        textbook: 'I want one iced americano, please.',
        native: 'Could I grab an iced americano, please?',
        spokenForm: 'Cou-dI gra-ba-niced a-me-ri-CA-no, please?',
        ipa: '/kʊdaɪ ɡræb ən aɪst əˌmerɪˈkɑːnoʊ/',
        meaningTh: 'ขอสั่งอเมริกาโน่เย็นแก้วนึงครับ/ค่ะ',
        linkingTipTh:
          'ใช้ "Could I grab..." หรือ "Can I get..." แทน "I want..." จะสุภาพและเป็นธรรมชาติมาก เชื่อม grab + an + iced เข้าด้วยกัน',
      },
      {
        id: 'c-a1-2-2',
        textbook: 'I will eat it inside the shop.',
        native: "For here, please. And could I get oat milk?",
        spokenForm: 'For HERE, please. An’ cou-dI ge-doat milk?',
        ipa: '/fɚ hɪr pliːz/',
        meaningTh: 'ทานที่ร้านครับ แล้วก็ขอเปลี่ยนเป็นนมโอ๊ตด้วยนะครับ',
        linkingTipTh:
          'เวลาบาริสต้าถาม "For here or to go?" แค่ตอบสั้นๆ ว่า "For here, please" หรือ "To go, please" ได้เลย',
      },
    ],
    listening: {
      promptTh: 'ฟังคำถามของพนักงานร้านกาแฟ แล้วเลือกคำตอบที่ถูกต้อง',
      audioText: 'Sure thing! Anything else for you today, or is that everything?',
      contextTh: 'คุณเพิ่งสั่งลาเต้เย็นไป 1 แก้ว',
      options: [
        "That's all for now, thanks!",
        'I am everything, thank you.',
        'Yes, it is a nice day.',
      ],
      correctIndex: 0,
      explanationTh:
        'พนักงานถามว่า "รับอะไรเพิ่มไหม หรือแค่นี้ครับ?" ตอบแบบ Native สั้นๆ ว่า "That’s all for now, thanks!" หรือ "That’ll be all, thanks!"',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยคสั่งกาแฟแบบเจ้าถิ่น: "ขอลาเต้เย็นใส่นมโอ๊ตแก้วนึงครับ"',
      situationTh: 'ยืนอยู่หน้าเคาน์เตอร์ร้านกาแฟในลอนดอนหรือนิวยอร์ก',
      targetSentence: 'Could I get an iced latte with oat milk?',
      chunks: ['Could I get', 'an iced latte', 'with oat milk?'],
      hintTh: 'เปิดด้วย Could I get → ชื่อเมนู → รายละเอียดเพิ่มเติม',
    },
    speakingDrills: [
      {
        id: 'sd-a1-2-1',
        text: 'Could I grab an iced latte to go, please?',
        spokenCue: 'Cou-dI GRAB‿an iced LAT-te to GO, please?',
        ipa: '/kʊdaɪ ɡræb ən aɪst ˈlɑːteɪ tə ɡoʊ/',
        meaningTh: 'ขอลาเต้เย็นกลับบ้านแก้วนึงนะครับ',
        tipTh: 'เชื่อมเสียง Could-I และ grab-an ให้ไหลต่อกันแบบไม่ต้องหยุดเว้นวรรค',
      },
      {
        id: 'sd-a1-2-2',
        text: "That'll be all for today, thank you.",
        spokenCue: "THA-t'll be ALL for t'day, THANK you.",
        ipa: '/ˈðæɾəl biː ɔːl fɚ təˈdeɪ/',
        meaningTh: 'วันนี้เอาแค่นี้ครับ ขอบคุณมาก',
        tipTh: 'ออกเสียง That’ll เป็น "แด็ท-เทิล" สั้นๆ เบาๆ แล้วค่อยเน้นคำว่า ALL',
      },
    ],
    roleplay: [
      {
        partnerName: 'Liam',
        partnerRole: 'Barista',
        partnerLine: 'Morning! What can I get started for you today?',
        partnerLineTh: 'สวัสดีตอนเช้าครับ รับอะไรดีครับวันนี้?',
        promptTh: 'สั่งเครื่องดื่มด้วยประโยคที่สุภาพและเป็นธรรมชาติ',
        options: [
          {
            text: 'Morning! Could I get a medium iced latte with oat milk?',
            tone: 'native',
            feedbackTh: 'เยี่ยมมาก! ทักกลับก่อนแล้วใช้ "Could I get..." ฟังดูเหมือนอยู่ต่างประเทศมาหลายปี',
          },
          {
            text: 'Give me one iced latte with oat milk.',
            tone: 'unnatural',
            feedbackTh: '"Give me..." ฟังดูเหมือนสั่งการและค่อนข้างห้วนในภาษาอังกฤษ ใช้ "Could I get..." ดีกว่ามากครับ',
          },
        ],
      },
      {
        partnerName: 'Liam',
        partnerRole: 'Barista',
        partnerLine: 'Awesome. For here or to go?',
        partnerLineTh: 'ได้เลยครับ ทานที่ร้านหรือรับกลับดีครับ?',
        promptTh: 'บอกว่าขอกลับบ้าน',
        options: [
          {
            text: 'To go, please. Thanks so much!',
            tone: 'native',
            feedbackTh: 'ผ่านด่าน A1 → A2 สวยงาม! สั้น กระชับ และเป็นกันเอง',
          },
          {
            text: 'I want to bring it outside.',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้แต่ไม่ธรรมชาติ ใช้แค่ "To go, please" (US) หรือ "Takeaway, please" (UK) ก็เป๊ะเลย',
          },
        ],
      },
    ],
  },

  // ==================== A2 ====================
  {
    id: 'a2-1',
    level: 'A2',
    tier: 'beginner',
    stepNumber: 3,
    title: 'Casual Plans & Invitations',
    titleTh: 'ชวนเพื่อน นัดเจอ และตอบรับแบบไม่เป็นทางการ',
    subtitleTh: 'ฝึกใช้ wanna, I’m down, play it by ear เพื่อคุยแผนเที่ยวและกินข้าวให้ลื่นไหล',
    focusTag: 'Reductions',
    durationMin: 7,
    xp: 75,
    contrasts: [
      {
        id: 'c-a2-1-1',
        textbook: 'Do you want to eat dinner with me tonight?',
        native: 'Wanna grab a bite after work?',
        spokenForm: 'WAN-na gra-ba BITE af-ter WORK?',
        ipa: '/ˈwɑːnə ɡræb ə baɪt ˈæftɚ wɝːk/',
        meaningTh: 'หลังเลิกงานไปหาอะไรกินกันไหม?',
        linkingTipTh:
          '"grab a bite" แปลว่าไปหาอะไรกินแบบชิลๆ ไม่พิธีรีตอง และ "want to" ย่อเสียงเป็น "wanna" ในการพูดกับเพื่อน',
      },
      {
        id: 'c-a2-1-2',
        textbook: 'Yes, I agree to go. Anything is okay.',
        native: "I'm totally down! Let's play it by ear.",
        spokenForm: "I'm TO-tally DOWN! Let's play-it by EAR.",
        ipa: '/aɪm ˈtoʊɾəli daʊn/',
        meaningTh: 'เอาด้วยสุดๆ! เดี๋ยวค่อยดูหน้างานอีกทีนะ',
        linkingTipTh:
          '"I’m down" (US) หรือ "I’m up for it" (UK/US) คือวิธีตอบตกลงที่ Native ใช้แทบทุกวัน',
      },
    ],
    listening: {
      promptTh: 'ฟังเสียงชวนแล้วเลือกคำตอบที่แสดงว่า "ไปด้วยได้แน่นอน"',
      audioText: 'Hey, a few of us are grabbing Thai food around seven. You in?',
      contextTh: 'เพื่อนชวนไปกินข้าวเย็นกับกลุ่มเพื่อนตอนทุ่มนึง',
      options: [
        "Count me in! I'll see you guys at seven.",
        'Yes, I am inside the Thai food.',
        'I will count seven Thai foods.',
      ],
      correctIndex: 0,
      explanationTh:
        'เมื่อเพื่อนถามสั้นๆ ว่า "You in?" (= ไปด้วยไหม?) คำตอบที่เท่และธรรมชาติคือ "Count me in!" หรือ "I’m in!"',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "หลังเลิกงานไปหาอะไรกินกันไหม?"',
      situationTh: 'ทักชวนเพื่อนสนิทช่วงบ่ายวันศุกร์',
      targetSentence: 'Do you wanna grab a bite after work?',
      chunks: ['Do you wanna', 'grab a bite', 'after work?'],
      hintTh: 'Do you wanna → grab a bite → ช่วงเวลา',
    },
    speakingDrills: [
      {
        id: 'sd-a2-1-1',
        text: 'Hey, wanna grab a bite after work?',
        spokenCue: 'Hey, WAN-na gra-ba BITE af-ter WORK?',
        ipa: '/heɪ ˈwɑːnə ɡræb ə baɪt ˈæftɚ wɝːk/',
        meaningTh: 'เฮ้ หลังเลิกงานไปหาอะไรกินกันไหม?',
        tipTh: 'เชื่อม "grab a" เป็น "gra-ba" เบาๆ เร็วๆ',
      },
      {
        id: 'sd-a2-1-2',
        text: "Count me in! I'm down for whatever.",
        spokenCue: "COUNT me IN! I'm DOWN for wha-TE-ver.",
        ipa: '/kaʊnt miː ɪn aɪm daʊn fɚ wʌˈtevɚ/',
        meaningTh: 'นับฉันไปด้วยเลย! กินอะไรก็ได้หมด',
        tipTh: 'เน้นจังหวะที่ COUNT, IN และ DOWN',
      },
    ],
    roleplay: [
      {
        partnerName: 'Noah',
        partnerRole: 'เพื่อนร่วมทีม',
        partnerLine: "Hey, we're thinking of checking out that new ramen spot tonight. You in?",
        partnerLineTh: 'เฮ้ คืนนี้พวกเรากะจะไปลองร้านราเมงเปิดใหม่กัน ไปด้วยไหม?',
        promptTh: 'ตอบตกลงแบบเป็นกันเอง',
        options: [
          {
            text: "For sure! Count me in — what time are we heading over?",
            tone: 'native',
            feedbackTh: 'ลื่นมาก! "heading over" (= ออกเดินทางไปที่นั่น) เป็น phrasal verb ที่เจ้าของภาษาใช้ประจำ',
          },
          {
            text: 'Yes, I am in. What time do we walk to the shop?',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้ชัดเจน ลองเปลี่ยน "walk to the shop" เป็น "head over" จะธรรมชาติขึ้นอีกขั้น',
          },
        ],
      },
      {
        partnerName: 'Noah',
        partnerRole: 'เพื่อนร่วมทีม',
        partnerLine: 'Maybe around 7, depending on traffic. Sound good?',
        partnerLineTh: 'น่าจะราวๆ 1 ทุ่ม แล้วแต่รถติด โอเคไหม?',
        promptTh: 'บอกว่าโอเค เดี๋ยวดูหน้างานกันอีกที',
        options: [
          {
            text: "Sounds great! Let's play it by ear and text closer to seven.",
            tone: 'native',
            feedbackTh: 'เนียนกริบ! ทั้ง "Sounds great" และ "play it by ear" ใช้ในบริบทนี้ได้เป๊ะมาก',
          },
          {
            text: 'It has a good sound. We will look at the situation.',
            tone: 'unnatural',
            feedbackTh: 'อย่าแปล "ฟังดูดี" เป็น "has a good sound" นะครับ ใช้แค่ "Sounds great!" พอเลย',
          },
        ],
      },
    ],
  },
  {
    id: 'a2-2',
    level: 'A2',
    tier: 'beginner',
    stepNumber: 4,
    title: 'Reacting Like a Native',
    titleTh: 'ตอบสนองอารมณ์และเลี้ยงบทสนทนาไม่ให้เดดแอร์',
    subtitleTh: 'ด่านเลื่อนระดับ A2 → B1: ใช้คำอุทานและประโยคแสดงความเห็นอกเห็นใจแบบเจ้าของภาษา',
    focusTag: 'Gate A2 → B1',
    durationMin: 7,
    xp: 90,
    isGate: true,
    contrasts: [
      {
        id: 'c-a2-2-1',
        textbook: 'Really? That is very good news for you.',
        native: 'No way! Good for you — you earned it!',
        spokenForm: 'NO way! GOOD for you — you EARN-dit!',
        ipa: '/noʊ weɪ ɡʊd fɚ juː juː ˈɝːnd ɪt/',
        meaningTh: 'จริงดิ! ดีใจด้วยนะ คุณสมควรได้รับมันแล้ว!',
        linkingTipTh:
          '"No way!" ใช้ได้ทั้งตอนตกใจและตอนดีใจสุดๆ ขึ้นอยู่กับน้ำเสียงที่สดใสและยกโทนขึ้น',
      },
      {
        id: 'c-a2-2-2',
        textbook: 'I feel sorry because your day was difficult.',
        native: "Ugh, that sounds rough. I've been there.",
        spokenForm: "That sounds ROUGH. I've BEEN there.",
        ipa: '/ðæt saʊndz rʌf aɪv bɪn ðer/',
        meaningTh: 'โห ฟังดูหนักเอาเรื่องเลย เข้าใจความรู้สึกเลย เคยผ่านจุดนั้นมาเหมือนกัน',
        linkingTipTh:
          '"I’ve been there" (= ฉันเคยเจอมาแล้ว เข้าใจเลย) เป็นประโยคสร้างความเชื่อมโยงที่อบอุ่นมาก',
      },
    ],
    listening: {
      promptTh: 'ฟังเรื่องที่เพื่อนเล่า แล้วเลือกคำตอบรับที่เหมาะกับอารมณ์ที่สุด',
      audioText: 'My flight got delayed four hours and they lost my suitcase.',
      contextTh: 'เพื่อนโทรมาบ่นหลังลงเครื่องบิน',
      options: [
        "Oh no, that sounds rough! Are you holding up okay?",
        'No way! Good for you!',
        'That makes a lot of sense, congratulations!',
      ],
      correctIndex: 0,
      explanationTh:
        'เมื่อเพื่อนเจอเรื่องแย่ ใช้ "That sounds rough!" หรือ "What a nightmare!" ตามด้วยถามไถ่ "Are you holding up okay?"',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยคแสดงความยินดี: "จริงดิ! ดีใจด้วยมากเลยนะ!"',
      situationTh: 'เพื่อนเพิ่งบอกว่าได้เลื่อนตำแหน่ง',
      targetSentence: 'No way! Good for you, seriously!',
      chunks: ['No way!', 'Good for you,', 'seriously!'],
      hintTh: 'อุทานประหลาดใจ → ชม/ยินดี → เน้นความจริงใจท้ายประโยค',
    },
    speakingDrills: [
      {
        id: 'sd-a2-2-1',
        text: 'No way! Good for you, you totally earned it.',
        spokenCue: 'NO way! GOOD for you, you TO-tally EARN-dit.',
        ipa: '/noʊ weɪ ɡʊd fɚ juː juː ˈtoʊɾəli ˈɝːnd ɪt/',
        meaningTh: 'จริงเหรอ! ดีใจด้วยนะ คุณคู่ควรกับมันสุดๆ',
        tipTh: 'เชื่อม "earned it" เป็น "EARN-dit" และพูดด้วยน้ำเสียงสดใส',
      },
      {
        id: 'sd-a2-2-2',
        text: "That sounds rough. I've totally been there.",
        spokenCue: "That sounds ROUGH. I've TO-tally BEEN there.",
        ipa: '/ðæt saʊndz rʌf aɪv ˈtoʊɾəli bɪn ðer/',
        meaningTh: 'ฟังดูหนักเลยนะ ฉันเข้าใจเลย เคยผ่านมาก่อนเหมือนกัน',
        tipTh: 'ลดโทนเสียงลงเล็กน้อยตรง ROUGH และ BEEN เพื่อสื่อความเห็นใจจริงใจ',
      },
    ],
    roleplay: [
      {
        partnerName: 'Chloe',
        partnerRole: 'เพื่อนสนิท',
        partnerLine: 'Guess what? I finally got accepted into the design program in Melbourne!',
        partnerLineTh: 'ทายซิ! ในที่สุดฉันก็สอบติดคอร์สดีไซน์ที่เมลเบิร์นแล้ว!',
        promptTh: 'ตอบรับข่าวดีอย่างตื่นเต้นและเป็นธรรมชาติ',
        options: [
          {
            text: 'No way! Good for you, Chloe — you worked so hard for this!',
            tone: 'native',
            feedbackTh: 'อบอุ่นและเป็นธรรมชาติมาก! นี่แหละการตอบสนองแบบเจ้าของภาษาตัวจริง',
          },
          {
            text: 'Really? That is very good news.',
            tone: 'textbook',
            feedbackTh: 'ถูกต้องแต่ฟังดูเรียบไปนิดสำหรับข่าวดีใหญ่ขนาดนี้',
          },
        ],
      },
      {
        partnerName: 'Chloe',
        partnerRole: 'เพื่อนสนิท',
        partnerLine: "Thanks! I'm excited, though packing up my whole apartment is stressing me out.",
        partnerLineTh: 'ขอบคุณนะ! ตื่นเต้นมาก แต่เรื่องเก็บของย้ายห้องทั้งห้องทำเอาเครียดเหมือนกัน',
        promptTh: 'แสดงความเข้าใจและเสนอตัวช่วยแบบ Native',
        options: [
          {
            text: "Tell me about it — moving is brutal! Let me know if you need a hand.",
            tone: 'native',
            feedbackTh: 'สุดยอด! ผ่านด่านสู่ระดับ B1 แล้ว! "Tell me about it" (= เข้าใจดีเลย/ไม่ต้องพูดถึงเลย) และ "need a hand" (= ต้องการคนช่วย) เนียนมาก',
          },
          {
            text: 'Please tell me more about packing boxes. I have two hands.',
            tone: 'unnatural',
            feedbackTh: 'ระวังการแปลตรงตัวนะ "need a hand" เป็นสำนวนแปลว่าต้องการความช่วยเหลือครับ',
          },
        ],
      },
    ],
  },

  // ==================== B1 ====================
  {
    id: 'b1-1',
    level: 'B1',
    tier: 'intermediate',
    stepNumber: 5,
    title: 'Natural Storytelling Flow',
    titleTh: 'เล่าเรื่องให้ชวนฟังด้วยคำเชื่อมแบบเจ้าของภาษา',
    subtitleTh: 'เลิกใช้แค่ "And then... and then..." มาใช้ ended up, long story short, out of nowhere',
    focusTag: 'Storytelling',
    durationMin: 8,
    xp: 95,
    contrasts: [
      {
        id: 'c-b1-1-1',
        textbook: 'Finally, after everything, we stayed at a small cafe.',
        native: 'Long story short, we ended up hanging out at this tiny cafe.',
        spokenForm: 'LONG story SHORT, we EN-de-dup HANG-ing out a-this TI-ny ca-FE.',
        ipa: '/lɔːŋ ˈstɔːri ʃɔːrt wiː ˈendɪd ʌp ˈhæŋɪŋ aʊt/',
        meaningTh: 'สรุปสั้นๆ คือ สุดท้ายเราก็ไปนั่งชิลกันที่คาเฟ่เล็กๆ แห่งหนึ่ง',
        linkingTipTh:
          '"ended up + V-ing" ใช้เล่าผลลัพธ์ที่ไม่ได้วางแผนไว้ตอนแรก และเชื่อม "ended up" เป็น "EN-de-dup"',
      },
      {
        id: 'c-b1-1-2',
        textbook: 'Suddenly, without warning, it started to rain heavily.',
        native: 'Out of nowhere, it just started pouring.',
        spokenForm: 'OU-da NO-where, it just STAR-ted POUR-ing.',
        ipa: '/ˈaʊɾə ˈnoʊwer ɪt dʒʌst ˈstɑːrtɪd ˈpɔːrɪŋ/',
        meaningTh: 'อยู่ดีๆ ฝนก็เทลงมาหนักเฉยเลย',
        linkingTipTh:
          '"Out of" ในภาษาพูดลดเสียงเป็น "OU-da" และใช้ "pouring" แทน "raining very heavily" จะเห็นภาพทันที',
      },
    ],
    listening: {
      promptTh: 'ฟังเรื่องสั้นนี้แล้วจับใจความว่า "สุดท้ายเกิดอะไรขึ้น?"',
      audioText: 'We meant to go hiking, but out of nowhere it started pouring, so we ended up grabbing ramen instead.',
      contextTh: 'เพื่อนเล่าเรื่องทริปวันอาทิตย์ให้ฟัง',
      options: [
        'ฝนตกหนักกะทันหัน สุดท้ายเลยเปลี่ยนไปกินราเมงแทนการเดินป่า',
        'พวกเขาเดินป่าจนถึงร้านราเมงบนยอดเขาตอนฝนหยุด',
        'พวกเขาลืมร่มไว้ที่ร้านราเมงก่อนไปเดินป่า',
      ],
      correctIndex: 0,
      explanationTh:
        '"meant to" = ตั้งใจไว้ว่า, "out of nowhere" = อยู่ดีๆ ก็, "ended up" = ลงเอยด้วยการ...',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "สรุปสั้นๆ คือสุดท้ายเราพลาดรถไฟเที่ยวสุดท้าย"',
      situationTh: 'เล่าเหตุการณ์เมื่อคืนให้เพื่อนที่ออฟฟิศฟัง',
      targetSentence: 'Long story short, we ended up missing the last train.',
      chunks: ['Long story short,', 'we ended up', 'missing', 'the last train.'],
      hintTh: 'เกริ่นสรุป → ended up → กริยา -ing → กรรม',
    },
    speakingDrills: [
      {
        id: 'sd-b1-1-1',
        text: 'Long story short, we ended up staying till midnight.',
        spokenCue: 'LONG story SHORT, we EN-de-dup STAY-ing till MID-night.',
        ipa: '/lɔːŋ ˈstɔːri ʃɔːrt wiː ˈendɪd ʌp ˈsteɪɪŋ/',
        meaningTh: 'เอาสั้นๆ เลยคือ สุดท้ายเรานั่งกันยาวถึงเที่ยงคืน',
        tipTh: 'พักลมหายใจสั้นๆ หลังคำว่า short เพื่อสร้างจังหวะการเล่าเรื่องที่น่าติดตาม',
      },
      {
        id: 'sd-b1-1-2',
        text: 'Out of nowhere, he showed up with coffee for everyone.',
        spokenCue: 'OU-da NO-where, he SHOW-dup with COF-fee for EV-ry-one.',
        ipa: '/ˈaʊɾə ˈnoʊwer hiː ʃoʊd ʌp/',
        meaningTh: 'อยู่ดีๆ เขาก็โผล่มาพร้อมกาแฟให้ทุกคนเลย',
        tipTh: 'เชื่อม "showed up" เป็น "SHOW-dup" ให้เสียงไหลต่อเนื่อง',
      },
    ],
    roleplay: [
      {
        partnerName: 'Ben',
        partnerRole: 'เพื่อนร่วมงานตอนพักเที่ยง',
        partnerLine: 'Wait, how did your weekend trip go? Did you make it to the beach?',
        partnerLineTh: 'เออ ทริปสุดสัปดาห์เป็นไงบ้าง ไปถึงทะเลไหม?',
        promptTh: 'เล่าสรุปสั้นๆ ว่าฝนตกหนักเลยเปลี่ยนแผนไปคาเฟ่แทน',
        options: [
          {
            text: 'Long story short, it started pouring out of nowhere, so we ended up café-hopping instead.',
            tone: 'native',
            feedbackTh: 'เลิศมาก! ใช้ทั้ง 3 สำนวนเชื่อมร้อยเป็นเรื่องเดียวได้เนียนเหมือนเจ้าของภาษาเล่าเอง',
          },
          {
            text: 'The rain was very heavy suddenly. And then we went to coffee shops.',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้แต่จังหวะการเล่าเรื่องยังขาดสีสัน ลองใช้ "ended up + V-ing" ดูนะครับ',
          },
        ],
      },
      {
        partnerName: 'Ben',
        partnerRole: 'เพื่อนร่วมงานตอนพักเที่ยง',
        partnerLine: 'Honestly, that still sounds like a pretty chill weekend!',
        partnerLineTh: 'เอาจริงนะ แบบนั้นก็ฟังดูเป็นวันหยุดที่ชิลดีเหมือนกัน!',
        promptTh: 'ตอบรับและปิดท้ายอย่างเป็นธรรมชาติ',
        options: [
          {
            text: "Right? It actually turned out way better than I expected.",
            tone: 'native',
            feedbackTh: 'ยอดเยี่ยม! "turned out" (= ผลออกมาว่า...) และ "way better" (= ดีกว่าเยอะเลย) คือภาษาพูดระดับ B1-B2 ที่ดีมาก',
          },
          {
            text: 'Yes, the result was more good than my expectation.',
            tone: 'textbook',
            feedbackTh: 'โครงสร้างเป็นภาษาเขียนเกินไป ใช้ "turned out way better" จะฟังดูลื่นกว่ามาก',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-2',
    level: 'B1',
    tier: 'intermediate',
    stepNumber: 6,
    title: 'Polite Pushback & Softening',
    titleTh: 'ปฏิเสธและเห็นต่างอย่างนุ่มนวลไม่เสียความรู้สึก',
    subtitleTh: 'ด่านเลื่อนระดับ B1 → B2: เทคนิคการลดความแข็งกร้าว (Softeners) ที่เจ้าของภาษาใช้เป็นประจำ',
    focusTag: 'Gate B1 → B2',
    durationMin: 8,
    xp: 110,
    isGate: true,
    contrasts: [
      {
        id: 'c-b1-2-1',
        textbook: 'I do not agree with your plan.',
        native: "I see where you're coming from, though I'm not sure that'll work for us.",
        spokenForm: "I SEE where you're COM-ing from, though I'm not SURE tha-t'll WORK for us.",
        ipa: '/aɪ siː wer jʊr ˈkʌmɪŋ frʌm/',
        meaningTh: 'ฉันเข้าใจมุมมองของคุณนะ แต่ไม่แน่ใจว่าวิธีนั้นจะเวิร์กกับทีมเราไหม',
        linkingTipTh:
          'เจ้าของภาษามัก "รับรองมุมมองอีกฝ่ายก่อน" ด้วย "I see where you’re coming from" แล้วค่อยเชื่อมด้วย "though" แทน "but" เพื่อให้นุ่มนวลขึ้น',
      },
      {
        id: 'c-b1-2-2',
        textbook: 'Can we move the meeting to tomorrow?',
        native: 'Would you mind if we pushed the meeting to tomorrow?',
        spokenForm: 'Would-ja MIND if we PUSHED the MEE-ting to t’mor-row?',
        ipa: '/wʊdʒə maɪnd ɪf wiː pʊʃt/',
        meaningTh: 'คุณจะสะดวกไหมถ้าเราขอเลื่อนประชุมไปพรุ่งนี้แทน?',
        linkingTipTh:
          'ใช้ "push (a meeting)" แปลว่าเลื่อนออกไป และ "Would you mind if + Past simple" ให้ความสุภาพระดับมืออาชีพ',
      },
    ],
    listening: {
      promptTh: 'ฟังคำขอของเพื่อนร่วมงาน แล้วเลือกความหมายที่แท้จริง',
      audioText: 'Hey, any chance we could push our sync to Thursday? Things got a bit hectic today.',
      contextTh: 'เพื่อนร่วมงานส่งข้อความเสียงมาหาคุณ',
      options: [
        'ขอเลื่อนประชุมไปวันพฤหัส เพราะวันนี้ตารางค่อนข้างยุ่ง',
        'อยากเพิ่มการประชุมในวันพฤหัสอีกหนึ่งรอบ',
        'อยากให้ช่วยจัดการตารางงานวันนี้ให้หน่อย',
      ],
      correctIndex: 0,
      explanationTh:
        '"Any chance we could..." เป็นวิธีเกริ่นขอร้องที่สุภาพและไม่กดดัน ส่วน "hectic" แปลว่ายุ่งวุ่นวายมาก',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยคแย้งอย่างสุภาพ: "ฉันเข้าใจมุมมองของคุณนะ แต่ฉันมองต่างออกไปนิดหน่อย"',
      situationTh: 'คุยสรุปแผนงานกับเพื่อนร่วมทีม',
      targetSentence: "I see where you're coming from, though I see it a bit differently.",
      chunks: ["I see where you're coming from,", 'though', 'I see it', 'a bit differently.'],
      hintTh: 'ยอมรับมุมมองเขา → though → เสนอมุมเราแบบนุ่มนวล (a bit differently)',
    },
    speakingDrills: [
      {
        id: 'sd-b1-2-1',
        text: "I see where you're coming from, though we might need more time.",
        spokenCue: "I SEE where you're COM-ing from, though we might NEED more TIME.",
        ipa: '/aɪ siː wer jʊr ˈkʌmɪŋ frʌm ðoʊ wiː maɪt niːd/',
        meaningTh: 'ฉันเข้าใจมุมมองคุณนะ แต่เราอาจต้องใช้เวลาเพิ่มอีกหน่อย',
        tipTh: 'เน้นคำว่า SEE และ NEED ใช้โทนเสียงนุ่มนวล ไม่รีบตัดบท',
      },
      {
        id: 'sd-b1-2-2',
        text: 'Any chance we could push this to tomorrow morning?',
        spokenCue: 'A-ny CHANCE we could PUSH this to t’mor-row MOR-ning?',
        ipa: '/ˈeni tʃæns wiː kʊd pʊʃ ðɪs/',
        meaningTh: 'พอจะมีทางเลื่อนเรื่องนี้ไปพรุ่งนี้เช้าได้ไหมครับ?',
        tipTh: 'ยกเสียงขึ้นเบาๆ ท้ายประโยคคำถามเพื่อเปิดโอกาสให้อีกฝ่ายตอบอย่างสบายใจ',
      },
    ],
    roleplay: [
      {
        partnerName: 'Sarah',
        partnerRole: 'Product Lead',
        partnerLine: 'I think we should launch the redesign this Friday so we hit our monthly target.',
        partnerLineTh: 'ฉันว่าเราควรปล่อยดีไซน์ใหม่วันศุกร์นี้เลย จะได้ถึงเป้าเดือนนี้',
        promptTh: 'แย้งอย่างสุภาพว่าทีม QA ยังเทสต์ไม่ครบ ควรเลื่อนไปวันจันทร์',
        options: [
          {
            text: "I totally see where you're coming from, though QA hasn't wrapped up yet. Any chance we could push it to Monday?",
            tone: 'native',
            feedbackTh: 'มืออาชีพสุดๆ! รับฟังเหตุผลก่อน บอกข้อจำกัดด้วย "wrapped up" แล้วเสนอทางออกอย่างสุภาพ',
          },
          {
            text: 'No, I disagree. Friday is impossible because QA is not finished.',
            tone: 'textbook',
            feedbackTh: 'ตรงประเด็นแต่ฟังดูแข็งในวัฒนธรรมการทำงานตะวันตก การใช้ softener จะช่วยให้คุยง่ายขึ้นมาก',
          },
        ],
      },
      {
        partnerName: 'Sarah',
        partnerRole: 'Product Lead',
        partnerLine: 'Fair point — better safe than sorry. Monday morning works for me.',
        partnerLineTh: 'มีเหตุผลเลย กันไว้ดีกว่าแก้ วันจันทร์เช้าฉันสะดวกนะ',
        promptTh: 'ขอบคุณและสรุปปิดอย่างมั่นใจ',
        options: [
          {
            text: "Appreciate you being flexible! I'll keep you posted once QA signs off.",
            tone: 'native',
            feedbackTh: 'ผ่านด่านสู่ระดับ B2 อย่างสง่างาม! "Appreciate you...", "keep you posted" และ "signs off" คือคำทองในออฟฟิศระดับสากล',
          },
          {
            text: 'Thank you for saying yes. I will tell you when QA says okay.',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้แต่ยังดูพื้นฐาน ลองจำวลี "keep you posted" ไว้ใช้บ่อยๆ นะครับ',
          },
        ],
      },
    ],
  },

  // ==================== B2 ====================
  {
    id: 'b2-1',
    level: 'B2',
    tier: 'intermediate',
    stepNumber: 7,
    title: 'Thinking Out Loud at Work',
    titleTh: 'ซื้อเวลาคิดและสื่อสารในที่ประชุมอย่างมือโปร',
    subtitleTh: 'ใช้ Off the top of my head, touch base, loop you in เพื่อพูดคล่องแม้ถูกถามกะทันหัน',
    focusTag: 'Workplace Fluency',
    durationMin: 8,
    xp: 115,
    contrasts: [
      {
        id: 'c-b2-1-1',
        textbook: 'Wait, let me remember the number right now without notes.',
        native: "Off the top of my head, I'd say it's around thirty percent.",
        spokenForm: "OFF the to-pov my HEAD, I'd SAY it's a-ROUND THIR-ty per-cent.",
        ipa: '/ɔːf ðə tɑːp əv maɪ hed aɪd seɪ/',
        meaningTh: 'เอาเท่าที่นึกออกตอนนี้เลย ฉันว่าน่าจะราวๆ 30 เปอร์เซ็นต์นะ',
        linkingTipTh:
          '"Off the top of my head" ช่วยซื้อเวลาคิด 2 วินาทีและบอกเป็นนัยว่าตัวเลขเป็นการประมาณคร่าวๆ ไม่ต้องกดดันว่าต้องเป๊ะ',
      },
      {
        id: 'c-b2-1-2',
        textbook: 'I will include you in the email and talk to you briefly later.',
        native: "I'll loop you in on the thread, and let's touch base tomorrow.",
        spokenForm: "I'll LOOP you IN on the thread, an' let's touch BASE t'mor-row.",
        ipa: '/aɪl luːp juː ɪn ɑːn ðə θred/',
        meaningTh: 'เดี๋ยวฉันใส่ชื่อคุณเข้าอีเมลด้วย แล้วพรุ่งนี้เรามาอัปเดตกันสั้นๆ นะ',
        linkingTipTh:
          '"loop someone in" = ดึงเข้ามาร่วมรับรู้ข้อมูล, "touch base" = คุยอัปเดตสั้นๆ',
      },
    ],
    listening: {
      promptTh: 'ฟังสิ่งที่ผู้จัดการพูดในประชุม แล้วเลือกสรุปที่ถูกต้อง',
      audioText: "Off the top of my head, we're slightly over budget, but let me double-check and circle back before noon.",
      contextTh: 'ประชุมอัปเดตประจำสัปดาห์กับทีมบริหาร',
      options: [
        'เท่าที่จำได้ตอนนี้งบเกินมานิดหน่อย แต่จะขอเช็กให้ชัวร์แล้วกลับมาแจ้งก่อนเที่ยง',
        'เขามั่นใจว่างบยังเหลือเยอะ และจะปิดประชุมตอนเที่ยง',
        'เขาอยากให้ทุกคนช่วยคิดแผนงบประมาณใหม่ตั้งแต่ต้น',
      ],
      correctIndex: 0,
      explanationTh:
        '"circle back" แปลว่า กลับมาคุยหรือกลับมาแจ้งคำตอบทีหลัง ใช้บ่อยมากในที่ทำงานระดับสากล',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "เอาเท่าที่นึกออกตอนนี้ ฉันว่าเราน่าจะเสร็จทันสัปดาห์หน้า"',
      situationTh: 'ลูกค้าถาม Timeline กลางวงประชุมโดยไม่ทันตั้งตัว',
      targetSentence: "Off the top of my head, we should wrap up by next week.",
      chunks: ['Off the top of my head,', 'we should', 'wrap up', 'by next week.'],
      hintTh: 'วลีซื้อเวลาคิด → we should → เสร็จสิ้น (wrap up) → กำหนดเวลา',
    },
    speakingDrills: [
      {
        id: 'sd-b2-1-1',
        text: "Off the top of my head, I'd say it'll take about two weeks.",
        spokenCue: "OFF the to-pov my HEAD, I'd SAY i-t'll take-a-bout TWO weeks.",
        ipa: '/ɔːf ðə tɑːp əv maɪ hed aɪd seɪ/',
        meaningTh: 'เท่าที่กะดูคร่าวๆ ตอนนี้ ฉันว่าน่าจะใช้เวลาราวๆ สองสัปดาห์ครับ',
        tipTh: 'พูด "Off the top of my head" เป็นก้อนเดียวไหลๆ เหมือนคำหนึ่งคำยาวๆ',
      },
      {
        id: 'sd-b2-1-2',
        text: "Let me double-check and circle back with you by noon.",
        spokenCue: 'Let me DOU-ble-check an’ CIR-cle BACK with you by NOON.',
        ipa: '/let miː ˈdʌbəl tʃek ænd ˈsɝːkəl bæk/',
        meaningTh: 'ขอฉันเช็กซ้ำให้ชัวร์แล้วจะกลับมาแจ้งคุณก่อนเที่ยงนะ',
        tipTh: 'เน้น DOU-ble, CIR-cle, BACK, NOON ให้จังหวะชัดและมั่นใจ',
      },
    ],
    roleplay: [
      {
        partnerName: 'David',
        partnerRole: 'Client Stakeholder',
        partnerLine: 'Quick question — roughly how many active users did we see after the campaign?',
        partnerLineTh: 'ถามสั้นๆ หน่อย หลังแคมเปญนี้มีผู้ใช้งานแอ็กทีฟประมาณกี่คนนะ?',
        promptTh: 'ตอบประมาณการคร่าวๆ พร้อมบอกว่าจะเช็กตัวเลขเป๊ะๆ แล้วกลับมาแจ้ง',
        options: [
          {
            text: "Off the top of my head, around twelve thousand — let me double-check the dashboard and circle back this afternoon.",
            tone: 'native',
            feedbackTh: 'เฉียบมาก! คุมจังหวะประชุมได้อยู่หมัด ดูน่าเชื่อถือและโปรสุดๆ',
          },
          {
            text: 'Wait, I forgot the exact number. Maybe twelve thousand. I will email you later.',
            tone: 'textbook',
            feedbackTh: 'เลี่ยงคำว่า "I forgot" ในประชุมกับลูกค้านะครับ ใช้ "Off the top of my head... let me double-check" ดูมั่นใจกว่าเยอะ',
          },
        ],
      },
      {
        partnerName: 'David',
        partnerRole: 'Client Stakeholder',
        partnerLine: 'Sounds good. Could you include Marcus from analytics too?',
        partnerLineTh: 'ดีเลย ใส่ชื่อมาร์คัสจากทีม Analytics ไปด้วยได้ไหม?',
        promptTh: 'รับปากว่าจะใส่ชื่อมาร์คัสในอีเมลด้วย',
        options: [
          {
            text: "Will do! I'll loop Marcus in on the thread right away.",
            tone: 'native',
            feedbackTh: 'เป๊ะ! "Will do!" เป็นคำรับปากสั้นๆ ที่กระชับและเป็นมิตรมาก',
          },
          {
            text: 'Yes, I will put Marcus inside the email list.',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้ แต่ "loop Marcus in on the thread" ฟังดูเป็นธรรมชาติในที่ทำงานมากกว่าครับ',
          },
        ],
      },
    ],
  },
  {
    id: 'b2-2',
    level: 'B2',
    tier: 'intermediate',
    stepNumber: 8,
    title: 'Diplomacy, Hedging & Nuance',
    titleTh: 'ชี้จุดเสี่ยงและต่อรองอย่างมีชั้นเชิง',
    subtitleTh: 'ด่านเลื่อนระดับ B2 → C1: เทคนิค Hedging และ Devil’s advocate ให้ฟังดูฉลาดและน่าฟัง',
    focusTag: 'Gate B2 → C1',
    durationMin: 9,
    xp: 125,
    isGate: true,
    contrasts: [
      {
        id: 'c-b2-2-1',
        textbook: 'There is a big problem with this strategy.',
        native: 'One potential snag we might run into is the onboarding cost.',
        spokenForm: 'ONE po-TEN-tial SNAG we might ru-NIN-to is the ON-boar-ding cost.',
        ipa: '/wʌn pəˈtenʃəl snæɡ wiː maɪt rʌn ˈɪntuː/',
        meaningTh: 'อุปสรรคเล็กๆ ที่เราอาจเจอคือเรื่องต้นทุนช่วงเริ่มต้น',
        linkingTipTh:
          'เปลี่ยนคำว่า "big problem" ที่ฟังดูตื่นตระหนก เป็น "potential snag" หรือ "bottle-neck" จะช่วยให้ทีมเปิดใจรับฟังมากขึ้น',
      },
      {
        id: 'c-b2-2-2',
        textbook: 'Let me argue against your idea to test it.',
        native: "Just to play devil's advocate for a second, what if users skip that step?",
        spokenForm: "Just to play DE-vil's AD-vo-cate for-a SE-cond...",
        ipa: '/dʒʌst tə pleɪ ˈdevəlz ˈædvəkət/',
        meaningTh: 'ขอลองตั้งคำถามสวนกระแสดูแป๊บนึงนะ ถ้าผู้ใช้ข้ามขั้นตอนนี้ไปจะเป็นยังไง?',
        linkingTipTh:
          '"play devil’s advocate" เป็นเกราะป้องกันทางภาษาที่บอกว่า "ฉันไม่ได้ขัดแย้งส่วนตัวนะ แค่ช่วยทดสอบจุดอ่อนให้แผนแข็งแรงขึ้น"',
      },
    ],
    listening: {
      promptTh: 'ฟังประโยคในห้องประชุม แล้ววิเคราะห์เจตนาของผู้พูด',
      audioText: "Just to play devil's advocate here, are we sure our support team can handle that volume?",
      contextTh: 'กำลังวางแผนโปรโมชันใหญ่ช่วงสิ้นปี',
      options: [
        'ช่วยตั้งคำถามมุมกลับเพื่อเช็กว่าทีมซัพพอร์ตจะรับมือปริมาณงานไหวไหม',
        'ไม่เห็นด้วยกับทีมซัพพอร์ตและอยากเปลี่ยนทีมใหม่',
        'ยืนยันว่าทีมซัพพอร์ตพร้อมรับมือแน่นอนร้อยเปอร์เซ็นต์',
      ],
      correctIndex: 0,
      explanationTh:
        'ผู้พูดใช้ "Just to play devil’s advocate" เพื่อหยิบยกความเสี่ยงขึ้นมาถกอย่างสร้างสรรค์โดยไม่ให้ใครรู้สึกถูกโจมตี',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "อุปสรรคอย่างหนึ่งที่เราอาจเจอคือเรื่องเวลาที่กระชั้นชิด"',
      situationTh: 'ให้ฟีดแบ็กแผนเปิดตัวสินค้าใหม่อย่างสร้างสรรค์',
      targetSentence: 'One snag we might run into is the tight timeline.',
      chunks: ['One snag', 'we might run into', 'is the tight timeline.'],
      hintTh: 'One snag → ที่เราอาจเจอ (we might run into) → สิ่งที่เป็นประเด็น',
    },
    speakingDrills: [
      {
        id: 'sd-b2-2-1',
        text: "Just to play devil's advocate, what if demand doubles overnight?",
        spokenCue: "Just to play DE-vil's AD-vo-cate, wha-dif de-MAND DOU-bles o-ver-NIGHT?",
        ipa: '/dʒʌst tə pleɪ ˈdevəlz ˈædvəkət/',
        meaningTh: 'ขอลองมองมุมกลับดูนะ ถ้าความต้องการพุ่งเป็นสองเท่าข้ามคืนจะเกิดอะไรขึ้น?',
        tipTh: 'เชื่อม "what if" เป็น "wha-dif" ด้วยเสียง Flap T นุ่มๆ',
      },
      {
        id: 'sd-b2-2-2',
        text: 'One minor snag we might run into is the licensing fee.',
        spokenCue: 'One MI-nor SNAG we might ru-NIN-to is the LI-cen-sing fee.',
        ipa: '/wʌn ˈmaɪnɚ snæɡ wiː maɪt rʌn ˈɪntuː/',
        meaningTh: 'จุดติดขัดเล็กๆ ที่อาจเจอคือเรื่องค่าไลเซนส์ครับ',
        tipTh: 'เชื่อม "run into" เป็น "ru-NIN-to" และใช้โทนเสียงเรียบเย็นเป็นกลาง',
      },
    ],
    roleplay: [
      {
        partnerName: 'Elena',
        partnerRole: 'Engineering Manager',
        partnerLine: 'If we drop the free tier completely, our revenue per user shoots up right away.',
        partnerLineTh: 'ถ้าเราตัดแพ็กเกจฟรีทิ้งหมดเลย รายได้ต่อผู้ใช้จะพุ่งขึ้นทันทีนะ',
        promptTh: 'ลองตั้งคำถามมุมกลับอย่างสุภาพเรื่องยอดผู้ใช้ใหม่ที่อาจลดลง',
        options: [
          {
            text: "Just to play devil's advocate for a second, one snag we might run into is a sharp drop in word-of-mouth signups.",
            tone: 'native',
            feedbackTh: 'เฉียบคมระดับ C1! น้ำเสียงสร้างสรรค์ มีเหตุผล และใช้ศัพท์ธุรกิจได้เป๊ะมาก',
          },
          {
            text: 'No, that will kill our new users. That is a huge mistake.',
            tone: 'unnatural',
            feedbackTh: 'ตรงเกินไปจนอาจทำให้วงประชุมตึงเครียด ลองใช้ hedging เพื่อเปิดบทสนทนาดีกว่าครับ',
          },
        ],
      },
      {
        partnerName: 'Elena',
        partnerRole: 'Engineering Manager',
        partnerLine: "Good catch. Maybe we keep a lighter free tier instead of cutting it cold turkey.",
        partnerLineTh: 'จับจุดได้ดีมาก งั้นเราอาจคงแพ็กเกจฟรีแบบจำกัดไว้แทนที่จะตัดขาดทีเดียว',
        promptTh: 'เห็นด้วยกับทางสายกลางแบบเจ้าของภาษา',
        options: [
          {
            text: "That strikes a really nice balance — we get the upside without losing our funnel.",
            tone: 'native',
            feedbackTh: 'ยอดเยี่ยม! ผ่านด่านสู่ระดับ C1 แล้ว! "strikes a nice balance" เป็นวลีระดับสูงที่ไพเราะและทรงพลังมาก',
          },
          {
            text: 'Yes, that is middle and good for both sides.',
            tone: 'textbook',
            feedbackTh: 'สื่อความหมายได้ แต่ "strikes a really nice balance" จะยกระดับภาษาขึ้นทันที',
          },
        ],
      },
    ],
  },

  // ==================== C1 ====================
  {
    id: 'c1-1',
    level: 'C1',
    tier: 'advanced',
    stepNumber: 9,
    title: 'Idioms & Effortless Metaphors',
    titleTh: 'ใช้สำนวนและอุปมาแบบไม่ฝืนเหมือนเจ้าของภาษา',
    subtitleTh: 'รู้จักใช้ It goes without saying, on the same wavelength, a tough pill to swallow ให้ถูกจังหวะ',
    focusTag: 'Native Idioms',
    durationMin: 9,
    xp: 130,
    contrasts: [
      {
        id: 'c-c1-1-1',
        textbook: 'We think in the exact same way and understand each other easily.',
        native: "We're totally on the same wavelength.",
        spokenForm: "We're TO-tally on the SAME WAVE-length.",
        ipa: '/wɪr ˈtoʊɾəli ɑːn ðə seɪm ˈweɪvleŋθ/',
        meaningTh: 'เราคลื่นตรงกันมาก คิดเหมือนกันเป๊ะเลย',
        linkingTipTh:
          '"on the same wavelength" เห็นภาพเหมือนคลื่นวิทยุที่จูนตรงกัน ใช้ได้ทั้งเรื่องงานและเพื่อนสนิท',
      },
      {
        id: 'c-c1-1-2',
        textbook: 'That truth was very painful and hard to accept.',
        native: 'Honestly, that feedback was a tough pill to swallow at first.',
        spokenForm: 'HO-nestly, that FEED-back wa-za TOUGH pill to SWA-llow at FIRST.',
        ipa: '/ə tʌf pɪl tə ˈswɑːloʊ/',
        meaningTh: 'เอาจริงนะ ฟีดแบ็กนั้นตอนแรกทำใจยอมรับยากเหมือนกัน',
        linkingTipTh:
          '"a tough pill to swallow" ให้ความรู้สึกจริงใจและเป็นผู้ใหญ่เมื่อยอมรับความจริงที่เจ็บปวด',
      },
    ],
    listening: {
      promptTh: 'ฟังประโยคนี้แล้วเลือกความหมายที่ถูกต้อง',
      audioText: 'It goes without saying that customer trust comes first, even if it slows us down in the short run.',
      contextTh: 'ผู้บริหารกล่าวปิดการประชุมเรื่องนโยบายความปลอดภัยข้อมูล',
      options: [
        'เป็นที่เข้าใจตรงกันอยู่แล้วว่าความเชื่อใจลูกค้าต้องมาก่อน แม้ระยะสั้นจะช้าลงบ้าง',
        'เราไม่ควรพูดเรื่องความเชื่อใจลูกค้าในที่ประชุมนี้',
        'ลูกค้าจะไม่พูดอะไรถ้าเราทำงานช้าลงเล็กน้อย',
      ],
      correctIndex: 0,
      explanationTh:
        '"It goes without saying that..." = ไม่ต้องพูดก็รู้กันอยู่แล้ว / แน่นอนอยู่แล้วว่า... เป็นวลีระดับ C1 ที่ทรงพลังมาก',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "ไม่ต้องพูดก็รู้กันอยู่แล้วว่าคุณภาพต้องมาก่อน"',
      situationTh: 'ย้ำหลักการสำคัญของทีมในการประชุม',
      targetSentence: 'It goes without saying that quality comes first.',
      chunks: ['It goes without saying', 'that quality', 'comes first.'],
      hintTh: 'วลีเปิด "เป็นที่แน่นอนว่า" → that + ประธาน → comes first',
    },
    speakingDrills: [
      {
        id: 'sd-c1-1-1',
        text: "I love working with her — we're always on the same wavelength.",
        spokenCue: "I LOVE WORK-ing with-er — we're AL-ways on the SAME WAVE-length.",
        ipa: '/wɪr ˈɔːlweɪz ɑːn ðə seɪm ˈweɪvleŋθ/',
        meaningTh: 'ฉันชอบทำงานกับเธอมาก เราคลื่นตรงกันตลอดเลย',
        tipTh: 'ลดเสียง H ใน "with her" เป็น "with-er" ให้ไหลลื่นแบบ Native',
      },
      {
        id: 'sd-c1-1-2',
        text: 'Losing that account was a tough pill to swallow, no doubt.',
        spokenCue: 'LO-sing tha-da-COUNT wa-za TOUGH pill to SWA-llow, no DOUBT.',
        ipa: '/ə tʌf pɪl tə ˈswɑːloʊ noʊ daʊt/',
        meaningTh: 'การเสียลูกค้ารายนั้นไปทำใจยากมากจริงๆ ไม่ต้องสงสัยเลย',
        tipTh: 'เชื่อม "was a" เป็น "wa-za" และเน้นหนักที่ TOUGH',
      },
    ],
    roleplay: [
      {
        partnerName: 'Julian',
        partnerRole: 'Creative Director',
        partnerLine: "I feel like we've barely talked for ten minutes and we already want the exact same direction.",
        partnerLineTh: 'รู้สึกเหมือนเพิ่งคุยกันไม่ถึงสิบนาที แต่เราอยากได้ทิศทางเดียวกันเป๊ะเลย',
        promptTh: 'ตอบรับด้วยสำนวน C1 ว่าเราคลื่นตรงกันมาก',
        options: [
          {
            text: "Right? We're clearly on the same wavelength — this is going to be a breeze.",
            tone: 'native',
            feedbackTh: 'ธรรมชาติระดับสูง! เสริมด้วย "going to be a breeze" (= จะราบรื่นง่ายดาย) ยิ่งฟังดูคล่องมาก',
          },
          {
            text: 'Yes, our brains have identical thoughts and it will be easy.',
            tone: 'textbook',
            feedbackTh: 'ฟังดูเหมือนแปลตรงตัวเกินไป ใช้ "on the same wavelength" จะมีเสน่ห์กว่ามาก',
          },
        ],
      },
      {
        partnerName: 'Julian',
        partnerRole: 'Creative Director',
        partnerLine: 'Still, convincing the board to drop the old tagline might take some work.',
        partnerLineTh: 'แต่การโน้มน้าวบอร์ดให้ทิ้งสโลแกนเก่าคงต้องออกแรงหน่อยนะ',
        promptTh: 'ยอมรับว่าอาจทำใจยอมรับยากตอนแรก แต่ถ้ามีข้อมูลรองรับก็จะผ่านไปได้',
        options: [
          {
            text: "True, it might be a tough pill to swallow at first, but once they see the data, they'll come around.",
            tone: 'native',
            feedbackTh: 'สุดยอดมาก! "come around" (= ยอมเปลี่ยนใจเห็นด้วยในที่สุด) จับคู่กับ "tough pill to swallow" ได้ลงตัวสุดๆ',
          },
          {
            text: 'Yes, it will be hard to accept, but data will make them agree.',
            tone: 'textbook',
            feedbackTh: 'ชัดเจนแต่ยังเรียบไปนิด ลองเก็บวลี "come around" ไว้ใช้ในบริบทนี้ครับ',
          },
        ],
      },
    ],
  },
  {
    id: 'c1-2',
    level: 'C1',
    tier: 'advanced',
    stepNumber: 10,
    title: 'Persuasion, Framing & Subtext',
    titleTh: 'การโน้มน้าว การวางกรอบความคิด และความหมายแฝง',
    subtitleTh: 'ด่านเลื่อนระดับ C1 → C2: สื่อสารอย่างมีน้ำหนักด้วย window of opportunity และ to put it mildly',
    focusTag: 'Gate C1 → C2',
    durationMin: 9,
    xp: 145,
    isGate: true,
    contrasts: [
      {
        id: 'c-c1-2-1',
        textbook: 'We must act now because this good chance will disappear soon.',
        native: "We've got a narrow window of opportunity here, and it'd be a shame to miss it.",
        spokenForm: "We've go-da NA-rrow WIN-dow of op-por-TU-ni-ty here...",
        ipa: '/ə ˈnæroʊ ˈwɪndoʊ əv ˌɑːpɚˈtuːnəɾi/',
        meaningTh: 'เรามีช่วงจังหวะโอกาสที่สั้นมากตรงนี้ คงน่าเสียดายถ้าปล่อยให้หลุดมือไป',
        linkingTipTh:
          'แทนที่จะกดดันตรงๆ ว่า "You must act now" การใช้ "it’d be a shame to miss it" โน้มน้าวใจได้ทรงพลังกว่ามาก',
      },
      {
        id: 'c-c1-2-2',
        textbook: 'To say it politely, the result was terrible.',
        native: "To put it mildly, the rollout didn't quite go according to plan.",
        spokenForm: "To pu-dit MILD-ly, the ROLL-out di-dn't quite go a-COR-ding to PLAN.",
        ipa: '/tə pʊɾ ɪt ˈmaɪldli/',
        meaningTh: 'พูดแบบถนอมน้ำใจที่สุดคือ การเปิดตัวไม่ค่อยเป็นไปตามแผนเลย',
        linkingTipTh:
          '"To put it mildly" เป็นลีลาการพูดแบบถนอมคำ (Understatement) ที่เจ้าของภาษาระดับสูงใช้แทนคำด่าแรงๆ',
      },
    ],
    listening: {
      promptTh: 'ฟังคำพูดแล้วจับ "นัยยะแฝง (Subtext)" ที่แท้จริง',
      audioText: "Let's be honest — the feedback from beta testers was lukewarm, to put it mildly.",
      contextTh: 'รีวิวผลทดสอบแอปเวอร์ชัน Beta',
      options: [
        'ฟีดแบ็กจากผู้ทดสอบค่อนข้างแย่และไม่ประทับใจเลย',
        'ผู้ทดสอบชอบฟีเจอร์บางส่วนมากจนอยากซื้อทันที',
        'อุณหภูมิในห้องทดสอบไม่ร้อนไม่หนาวเกินไป',
      ],
      correctIndex: 0,
      explanationTh:
        '"lukewarm" (อุ่นๆ ไม่ร้อนแรง) + "to put it mildly" (พูดแบบเบาๆ) แปลเป็นนัยว่า ผลตอบรับจืดชืด/ค่อนข้างแย่เลยทีเดียว',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "พูดแบบถนอมน้ำใจคือ ไทม์ไลน์นี้ค่อนข้างทะเยอทะยานไปหน่อย"',
      situationTh: 'เตือนผู้บริหารอย่างสุภาพว่าเดดไลน์กระชั้นเกินจริง',
      targetSentence: 'To put it mildly, this timeline is a little ambitious.',
      chunks: ['To put it mildly,', 'this timeline is', 'a little ambitious.'],
      hintTh: 'วลีเกริ่นถนอมคำ → this timeline is → a little ambitious (= โหด/แทบเป็นไปไม่ได้)',
    },
    speakingDrills: [
      {
        id: 'sd-c1-2-1',
        text: "There's a narrow window of opportunity here if we move quickly.",
        spokenCue: "There's a NA-rrow WIN-dow of op-por-TU-ni-ty here if we MOVE QUICK-ly.",
        ipa: '/ðerz ə ˈnæroʊ ˈwɪndoʊ əv ˌɑːpɚˈtuːnəɾi/',
        meaningTh: 'เรามีช่วงจังหวะโอกาสสั้นๆ ตรงนี้ถ้าเราขยับตัวเร็วพอ',
        tipTh: 'รักษาจังหวะให้หนักแน่นตรง NA-rrow, WIN-dow และ MOVE QUICK-ly',
      },
      {
        id: 'sd-c1-2-2',
        text: "To put it mildly, the transition was anything but smooth.",
        spokenCue: 'To pu-dit MILD-ly, the tran-SI-tion was A-ny-thing but SMOOTH.',
        ipa: '/tə pʊɾ ɪt ˈmaɪldli ðə trænˈzɪʃən wʌz ˈeniθɪŋ bʌt smuːð/',
        meaningTh: 'พูดแบบเบาๆ เลยคือ ช่วงเปลี่ยนผ่านไม่ราบรื่นเอาเสียเลย',
        tipTh: '"anything but + adj" แปลว่า ตรงกันข้ามกับคำนั้นโดยสิ้นเชิง เน้นคำว่า A-ny-thing และ SMOOTH',
      },
    ],
    roleplay: [
      {
        partnerName: 'Victoria',
        partnerRole: 'VP of Strategy',
        partnerLine: 'How did the pilot launch in Singapore land? Be straight with me.',
        partnerLineTh: 'การเปิดตัวทดลองที่สิงคโปร์เป็นยังไงบ้าง บอกกันตรงๆ เลย',
        promptTh: 'รายงานตามจริงด้วยลีลาสุภาพแต่ชัดเจนระดับ C1',
        options: [
          {
            text: "To put it mildly, it was anything but smooth — checkout latency cost us conversions, though we've already pinpointed the fix.",
            tone: 'native',
            feedbackTh: 'ระดับผู้บริหารตัวจริง! ใช้ understatement บอกปัญหาตรงๆ แล้วจบด้วยทางออกอย่างมั่นใจ',
          },
          {
            text: 'It was a disaster and very bad. Our website was slow.',
            tone: 'textbook',
            feedbackTh: 'แม้เขาจะบอกว่า "Be straight with me" แต่การใช้ framing แบบ C1 จะทำให้คุณดูคุมสถานการณ์อยู่',
          },
        ],
      },
      {
        partnerName: 'Victoria',
        partnerRole: 'VP of Strategy',
        partnerLine: 'Should we wait until Q3 to relaunch, or fix it and push next month?',
        partnerLineTh: 'เราควรรอเปิดตัวใหม่ไตรมาส 3 หรือแก้แล้วลุยเดือนหน้าเลยดี?',
        promptTh: 'โน้มน้าวให้ลุยเดือนหน้าเพราะจังหวะตลาดกำลังเปิด',
        options: [
          {
            text: "I'd push next month — we've got a real window of opportunity before competitors roll out theirs.",
            tone: 'native',
            feedbackTh: 'ผ่านด่านสู่ระดับ C2 Native Mastery! ชัดเจน คมคาย และโน้มน้าวใจได้อย่างเป็นธรรมชาติ',
          },
          {
            text: 'Next month is better because competitors will come soon.',
            tone: 'textbook',
            feedbackTh: 'เข้าใจได้ แต่ยังขาดน้ำหนักการโน้มน้าวแบบ C1-C2 ครับ',
          },
        ],
      },
    ],
  },

  // ==================== C2 ====================
  {
    id: 'c2-1',
    level: 'C2',
    tier: 'advanced',
    stepNumber: 11,
    title: 'Wit, Understatement & Pragmatics',
    titleTh: 'อารมณ์ขันแบบถ่อมตัวและลีลาเจ้าของภาษาชั้นสูง',
    subtitleTh: 'สัมผัสเสน่ห์ภาษาแบบ Native แท้ๆ ด้วย not my finest hour, far be it from me, you’re telling me',
    focusTag: 'Native Wit',
    durationMin: 10,
    xp: 160,
    contrasts: [
      {
        id: 'c-c2-1-1',
        textbook: 'I made a very embarrassing mistake during the presentation.',
        native: "Let's just say that presentation wasn't my finest hour.",
        spokenForm: "Let's just SAY that pre-sen-TA-tion WA-sn't my FI-nest HOUR.",
        ipa: '/lets dʒʌst seɪ ðæt ˈwʌzənt maɪ ˈfaɪnɪst aʊɚ/',
        meaningTh: 'เอาเป็นว่าพรีเซนเทชันรอบนั้นไม่ใช่ชั่วโมงที่เฉิดฉายที่สุดของฉันเท่าไหร่ (พูดติดตลกว่าพังมาก)',
        linkingTipTh:
          'อารมณ์ขันแบบถ่อมตัว (Self-deprecating understatement) เป็นเอกลักษณ์ของ Native ที่ทำให้คนฟังยิ้มและลดความตึงเครียดได้ทันที',
      },
      {
        id: 'c-c2-1-2',
        textbook: 'I completely agree with your complaint about the traffic.',
        native: "You're telling me! I sat at that intersection for twenty minutes.",
        spokenForm: "YOU'RE tel-ling ME! I sa-dat tha-din-ter-SEC-tion for TWEN-ty MI-nutes.",
        ipa: '/jʊr ˈtelɪŋ miː/',
        meaningTh: 'ไม่ต้องบอกก็รู้ซึ้งเลย! ฉันติดอยู่ตรงแยกนั้นตั้งยี่สิบนาที',
        linkingTipTh:
          'เน้นเสียงที่คำว่า YOU’RE และ ME พร้อมน้ำเสียงอินร่วม จะแปลว่า "ฉันเจอมาหนักกว่าหรือพอๆ กับคุณเลย เข้าใจสุดๆ!"',
      },
    ],
    listening: {
      promptTh: 'ฟังบทสนทนาแล้วตีความอารมณ์ของผู้พูด',
      audioText: "I accidentally hit reply-all on a draft email to the entire company. Let's just say it wasn't my finest hour.",
      contextTh: 'เพื่อนเล่าเรื่องเปิ่นที่ออฟฟิศแบบขำๆ',
      options: [
        'เขาเล่าเรื่องพลาดน่าอายของตัวเองด้วยน้ำเสียงติดตลกและถ่อมตัว',
        'เขาภูมิใจที่ส่งอีเมลให้ทั้งบริษัทได้ภายในหนึ่งชั่วโมง',
        'เขากำลังโกรธเพื่อนร่วมงานที่ส่งอีเมลผิด',
      ],
      correctIndex: 0,
      explanationTh:
        '"wasn’t my finest hour" เป็น understatement ที่สุภาพและมีอารมณ์ขันในการยอมรับเรื่องเปิ่นของตัวเอง',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "เอาเป็นว่ามันไม่ใช่ชั่วโมงที่สวยงามที่สุดของฉันละกัน"',
      situationTh: 'เล่าเรื่องทำเค้กไหม้ทั้งก้อนให้เพื่อนฟังแบบขำๆ',
      targetSentence: "Let's just say it wasn't my finest hour.",
      chunks: ["Let's just say", "it wasn't", 'my finest hour.'],
      hintTh: 'วลีเกริ่นแบบมีเลศนัย → it wasn’t → my finest hour',
    },
    speakingDrills: [
      {
        id: 'sd-c2-1-1',
        text: "Let's just say that wasn't my finest hour.",
        spokenCue: "Let's just SAY that WA-sn't my FI-nest HOUR.",
        ipa: '/lets dʒʌst seɪ ðæt ˈwʌzənt maɪ ˈfaɪnɪst aʊɚ/',
        meaningTh: 'เอาเป็นว่าตอนนั้นไม่ใช่ช่วงเวลาที่ดีที่สุดของฉันเท่าไหร่',
        tipTh: 'เว้นจังหวะสั้นๆ หลัง SAY แล้วค่อยปล่อยประโยคหลังพร้อมรอยยิ้มในน้ำเสียง',
      },
      {
        id: 'sd-c2-1-2',
        text: "You're telling me! It's been non-stop since Monday.",
        spokenCue: "YOU'RE tel-ling ME! It's been NON-stop since MON-day.",
        ipa: '/jʊr ˈtelɪŋ miː ɪts bɪn nɑːn stɑːp/',
        meaningTh: 'ไม่ต้องพูดถึงเลย! ยุ่งไม่หยุดมาตั้งแต่วันจันทร์แล้ว',
        tipTh: 'เน้นน้ำหนักที่ YOU’RE และ ME ให้ชัดเจนเพื่อส่งอารมณ์ร่วม',
      },
    ],
    roleplay: [
      {
        partnerName: 'Oliver',
        partnerRole: 'เพื่อนสนิทชาวลอนดอน',
        partnerLine: 'Did you seriously try assembling that wardrobe without reading the manual?',
        partnerLineTh: 'นี่นายลองประกอบตู้เสื้อผ้าเองโดยไม่อ่านคู่มือจริงๆ เหรอ?',
        promptTh: 'ตอบแบบติดตลกถ่อมตัวสไตล์ Native',
        options: [
          {
            text: "Let's just say it wasn't my finest hour — I somehow ended up with four extra screws.",
            tone: 'native',
            feedbackTh: 'ฮาและเนียนมาก! จังหวะการตบมุกด้วย "somehow ended up with..." ระดับเจ้าของภาษาแท้ๆ',
          },
          {
            text: 'Yes, I failed and I feel embarrassed about the screws.',
            tone: 'textbook',
            feedbackTh: 'ตรงไปตรงมา แต่ขาดอารมณ์ขันแบบธรรมชาติ ลองใช้ "wasn’t my finest hour" จะมีเสน่ห์ขึ้นมาก',
          },
        ],
      },
      {
        partnerName: 'Oliver',
        partnerRole: 'เพื่อนสนิทชาวลอนดอน',
        partnerLine: 'This week has felt like a whole month, hasn’t it?',
        partnerLineTh: 'อาทิตย์นี้รู้สึกยาวเหมือนทั้งเดือนเลยเนอะ ว่าไหม?',
        promptTh: 'ตอบเห็นพ้องด้วยอารมณ์ร่วมสุดๆ',
        options: [
          {
            text: "You're telling me! I could use a three-day weekend right about now.",
            tone: 'native',
            feedbackTh: 'เป๊ะทุกจังหวะ! "I could use..." (= ตอนนี้อยากได้...มากเลย) + "right about now" เป็นธรรมชาติแบบ C2 สุดๆ',
          },
          {
            text: 'Yes, I agree. I want three days of holiday now.',
            tone: 'textbook',
            feedbackTh: 'ใช้ "I could use..." แทน "I want..." จะฟังดูนุ่มและเป็น Native ขึ้นทันทีครับ',
          },
        ],
      },
    ],
  },
  {
    id: 'c2-2',
    level: 'C2',
    tier: 'advanced',
    stepNumber: 12,
    title: 'Native Mastery Capstone',
    titleTh: 'บทพิสูจน์การพูดคล่องไร้รอยต่อระดับ Native',
    subtitleTh: 'ด่านจบหลักสูตร C2: ปรับน้ำเสียง จังหวะ และโต้ตอบสดอย่างมั่นใจเป็นธรรมชาติทุกบริบท',
    focusTag: 'Native Capstone',
    durationMin: 10,
    xp: 200,
    isGate: true,
    contrasts: [
      {
        id: 'c-c2-2-1',
        textbook: 'I do not want to criticize, so you decide, but maybe think carefully.',
        native: "Far be it from me to tell you what to do, though it might be worth sleeping on it.",
        spokenForm: 'FAR be-it from ME to tell-ya wha-t’do, though it might be WORTH SLEE-ping on-it.',
        ipa: '/fɑːr biː ɪt frʌm miː tə tel juː/',
        meaningTh: 'ฉันคงไม่กล้าไปสั่งหรอกนะ แต่เรื่องนี้อาจจะคุ้มที่จะลองเก็บไปนอนคิดสักคืนดูก่อน',
        linkingTipTh:
          '"sleep on it" = เก็บไปคิดสักคืนก่อนตัดสินใจ จับคู่กับ "Far be it from me..." ให้ความสุภาพเหนือชั้นแบบเจ้าของภาษา',
      },
      {
        id: 'c-c2-2-2',
        textbook: 'In the end, everything depends on what matters most to you.',
        native: 'At the end of the day, it all boils down to what feels right for you.',
        spokenForm: 'At the EN-dov the DAY, i-tall BOILS down to what feels RIGHT for you.',
        ipa: '/æt ði end əv ðə deɪ ɪt ɔːl bɔɪlz daʊn tuː/',
        meaningTh: 'ท้ายที่สุดแล้ว ทุกอย่างก็สรุปรวมอยู่ที่ว่าอะไรที่ใช่สำหรับคุณที่สุด',
        linkingTipTh:
          '"it all boils down to..." (= สุดท้ายแล้วแก่นสำคัญอยู่ที่...) เชื่อม "it all" เป็น "i-tall" ให้จังหวะคมชัดและน่าเชื่อถือ',
      },
    ],
    listening: {
      promptTh: 'ฟังคำแนะนำระดับ Native แล้วเลือกสรุปแก่นความคิดที่ถูกต้อง',
      audioText: "At the end of the day, it all boils down to whether you're excited by the work itself — might be worth sleeping on it.",
      contextTh: 'รุ่นพี่ให้คำปรึกษาเรื่องการย้ายงาน',
      options: [
        'แก่นสำคัญอยู่ที่ว่าคุณตื่นเต้นกับเนื้องานจริงๆ ไหม แนะนำให้ลองกลับไปนอนคิดสักคืนก่อนตัดสินใจ',
        'งานนี้ต้องทำถึงดึกจนไม่ได้นอน ดังนั้นควรปฏิเสธทันที',
        'เขาบอกว่าไม่จำเป็นต้องคิดมาก ให้เซ็นสัญญาภายในวันนี้เลย',
      ],
      correctIndex: 0,
      explanationTh:
        '"boils down to" = สาระสำคัญอยู่ที่ และ "worth sleeping on it" = คุ้มค่าที่จะลองเก็บไปคิดทบทวนสักคืน',
    },
    chunkBuild: {
      promptTh: 'ประกอบประโยค: "ท้ายที่สุดแล้ว ทุกอย่างก็อยู่ที่ความสม่ำเสมอ"',
      situationTh: 'แบ่งปันเคล็ดลับการเรียนภาษาอังกฤษให้พูดได้เหมือนเจ้าของภาษา',
      targetSentence: 'At the end of the day, it all boils down to consistency.',
      chunks: ['At the end of the day,', 'it all boils down to', 'consistency.'],
      hintTh: 'At the end of the day, → it all boils down to → consistency.',
    },
    speakingDrills: [
      {
        id: 'sd-c2-2-1',
        text: 'At the end of the day, it all boils down to showing up every day.',
        spokenCue: 'At the EN-dov the DAY, i-tall BOILS down to SHOW-ing up EV-ry day.',
        ipa: '/æt ði end əv ðə deɪ ɪt ɔːl bɔɪlz daʊn tuː/',
        meaningTh: 'ท้ายที่สุดแล้ว ทุกอย่างก็อยู่ที่การลงมือทำอย่างสม่ำเสมอทุกวัน',
        tipTh: 'คุมจังหวะให้ผ่อนคลาย เหมือนคุยกับเพื่อนสนิทพร้อมกาแฟสักแก้ว',
      },
      {
        id: 'sd-c2-2-2',
        text: "Might be worth sleeping on it before making the final call.",
        spokenCue: 'MIGHT be worth SLEE-ping on-it be-FORE MA-king the FI-nal call.',
        ipa: '/maɪt biː wɝːθ ˈsliːpɪŋ ɑːn ɪt/',
        meaningTh: 'อาจคุ้มที่จะลองเก็บไปนอนคิดสักคืนก่อนตัดสินใจขั้นสุดท้ายนะ',
        tipTh: 'ละคำว่า "It" ข้างหน้า (Might be worth...) เป็นลีลาการพูดแบบ Native ที่เป็นธรรมชาติมาก',
      },
    ],
    roleplay: [
      {
        partnerName: 'Hannah',
        partnerRole: 'เพื่อนสนิทกำลังลังเลเรื่องย้ายไปทำงานต่างประเทศ',
        partnerLine: "I got the offer in Berlin! The pay is great, though I'm torn about leaving everyone behind.",
        partnerLineTh: 'ฉันได้ออฟเฟอร์ที่เบอร์ลินแล้ว! เงินดีมาก แต่ก็ลังเลใจเรื่องต้องห่างจากทุกคนที่นี่',
        promptTh: 'ให้คำแนะนำอย่างอบอุ่นและลุ่มลึกสไตล์ Native',
        options: [
          {
            text: "Huge congrats! Far be it from me to sway you, though it might be worth sleeping on it — at the end of the day, it all boils down to what excites you most.",
            tone: 'native',
            feedbackTh: 'งดงามและเป็นธรรมชาติระดับ Native Mastery แท้ๆ! ทั้งอบอุ่น ไม่ชี้นำ และจังหวะภาษาสมบูรณ์แบบ',
          },
          {
            text: 'Congratulations. You should sleep tonight and think carefully about your feeling.',
            tone: 'textbook',
            feedbackTh: 'สื่อความหมายได้ดี แต่การผสานสำนวน C2 จะทำให้น้ำเสียงอบอุ่นและลุ่มลึกกว่ามาก',
          },
        ],
      },
      {
        partnerName: 'Hannah',
        partnerRole: 'เพื่อนสนิทกำลังลังเลเรื่องย้ายไปทำงานต่างประเทศ',
        partnerLine: "You always know just what to say. Honestly, talking it through already makes it feel clearer.",
        partnerLineTh: 'เธอรู้จังหวะพูดที่ใช่เสมอเลย เอาจริงแค่ได้คุยระบายออกมาก็รู้สึกชัดขึ้นเยอะแล้ว',
        promptTh: 'ปิดท้ายอย่างเป็นธรรมชาติและอบอุ่น',
        options: [
          {
            text: "Anytime! Whatever call you make, I've got your back.",
            tone: 'native',
            feedbackTh: 'ยินดีด้วย! คุณพิชิตครบทุกขั้นตั้งแต่ A1 ถึง C2 Native Mastery แล้ว! "Whatever call you make, I’ve got your back." อบอุ่นและ Native 100%',
          },
          {
            text: 'You are welcome. I will support your decision always.',
            tone: 'textbook',
            feedbackTh: 'สุภาพและดี แต่ "Anytime! I’ve got your back." ฟังดูจริงใจและเป็นกันเองแบบเจ้าของภาษาแท้ๆ',
          },
        ],
      },
    ],
  },
];

export function getLessonsByLevel(level: LevelId): Lesson[] {
  return LESSONS.filter((l) => l.level === level);
}

export function getLevelIndex(level: LevelId): number {
  return LEVEL_ORDER.indexOf(level);
}
