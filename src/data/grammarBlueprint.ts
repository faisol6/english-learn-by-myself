import type { GrammarModule } from '../types';

export const GRAMMAR_MODULES: GrammarModule[] = [
  // ==================== แก่นที่ 1 ====================
  {
    id: 'core-1-golden-rules',
    badge: 'แก่นที่ 1 · จุดกันพลาดอันดับหนึ่ง',
    shortTabLabel: '1. กฎเหล็ก 3 ข้อ',
    title: '3 Golden Rules for Every Sentence',
    titleTh: 'กฎเหล็ก 3 ข้อ กันตายทุกประโยค',
    whyNeededTh:
      'แค่จับหลัก 3 ข้อนี้ให้อยู่หมัด คุณจะประกอบประโยคพูดเองตอนประชุม สัมภาษณ์งาน หรือคุยเล่นเกมได้ทันทีโดยไม่เอาคำมาชนกันมั่วครับ',
    quickFormulaTh:
      'จำแค่ 3 ข้อนี้ ประกอบประโยคเองได้โดยไม่เอาคำมาชนกันมั่ว: (1) 1 คน/1 ชิ้น กริยาลงท้ายด้วย `s` (2) มีตัวช่วยเมื่อไหร่ กริยากลับเป็นร่างเดิมทันที (3) ห้ามกริยา 2 ตัวชนกันตรงๆ',
    rows: [
      {
        form: '1.1 ประธาน 1 คน / 1 ชิ้น → กริยาปัจจุบันลงท้ายด้วย `s`',
        meaningTh: 'แยกง่ายๆ แค่ "คนเดียว/ชิ้นเดียว" กับ "หลายคน"',
        whenToUseTh:
          'เวลาเล่าเรื่องปกติหรือความจริงในปัจจุบัน ให้ดูว่าตัวหลักของประโยคมีกี่คน/กี่ชิ้น แล้วเลือกเติม `s` ตามกลุ่มนี้ได้เลย:',
        bullets: [
          'กลุ่มลงท้ายด้วย `s` (`He`, `She`, `It`, `The app`, `My boss`): ใช้คำที่ลงท้ายด้วย `s` เสมอ เช่น `works`, `fixes`, `has`, `is`, `does`',
          'กลุ่มไม่เติม `s` (`I`, `You`, `We`, `They`, หลายคน): ใช้กริยาร่างเดิมเพียวๆ (จำง่ายๆ ว่า `I` กับ `You` เป็นข้อยกเว้นที่ให้เกียรติอยู่กลุ่มนี้)',
        ],
        exampleEn: 'It works. The app has a bug. I work and they fix it.',
        exampleTh: 'มันเวิร์ก แอปมีบั๊ก ส่วนผมทำงานและพวกเขาช่วยกันแก้มัน',
        rightExample: 'It works. / The app has a bug. / I work. / You play. / They fix it.',
        wrongExample: 'It work. / The app have a bug. / I works.',
        nativeNoteTh: 'เคล็ดลับจำ: จำแค่ "คนเดียว/ชิ้นเดียว เติม `s`" นอกนั้นปล่อยโล่งทั้งหมด',
      },
      {
        form: '1.2 มี "ตัวช่วย" โผล่มาเมื่อไหร่ → กริยาหลักกลับเป็นร่างเดิมทันที',
        meaningTh: 'ห้ามผันซ้ำสองรอบเด็ดขาด!',
        whenToUseTh:
          'ตัวช่วยคือแก๊ง `do` `does` `did` `don\'t` `doesn\'t` `didn\'t` และ `can` `could` `will` `would` `should` `have to` ทันทีที่มีคำพวกนี้นำหน้า กริยาตัวถัดไปห้ามเติม `s`, `ed`, `ing` เด็ดขาด ต้องถอดรูปกลับเป็นร่างเดิมทันที',
        exampleEn: "It doesn't work. I didn't fix it yet, but he can do it.",
        exampleTh: 'มันไม่เวิร์ก ผมยังไม่ได้แก้มันเลย แต่เขาทำได้นะ',
        rightExample: "It doesn't work. / I didn't fix it. / He can do it.",
        wrongExample: "It doesn't works. / I didn't fixed it. / He can does it.",
        nativeNoteTh:
          'จุดกันพลาด: เพราะตัวช่วยอย่าง `doesn\'t` หรือ `didn\'t` รับภาระบอกเวลาและ `s` ไปให้แล้ว กริยาข้างหลังเลยต้องพักผ่อนเป็นร่างเดิมครับ',
      },
      {
        form: '1.3 ห้ามเอากริยา 2 ตัวมาชนกันตรงๆ (`work as a` vs `am / is / are`)',
        meaningTh: 'แนะนำอาชีพตัวเองในการสัมภาษณ์งานแบบไม่พลาด',
        whenToUseTh:
          'คนไทยชอบแปลตรงตัวว่า "ทำงาน + เป็น" แล้วเผลอใส่ `work` ชนกับ `is/am/are` ซึ่งฝรั่งจะงงทันที ให้เลือกใช้ 1 ใน 2 สูตรนี้:',
        bullets: [
          'ถ้ามีคำว่า `work` (ทำงาน) อยู่แล้ว ห้ามใส่ `is` `am` `are` ตามหลัง ให้ใช้ `as a` (ในฐานะ) มาเชื่อมแทน',
          'ถ้าไม่มีคำว่า `work` แค่อยากบอกว่าตัวเองเป็นอะไร ค่อยใช้ `am` `is` `are` (หรือ `have been` ถ้าอยากบอกว่าทำมาตั้งแต่ปีนั้นจนถึงตอนนี้)',
        ],
        exampleEn: 'I work as a Frontend Developer. I have been a developer since 2019.',
        exampleTh: 'ผมทำงานในฐานะ Frontend Developer ผมเป็นนักพัฒนามาตั้งแต่ปี 2019 แล้ว',
        rightExample: 'I work as a Frontend Developer. / I am a developer. / I have been a developer since 2019.',
        wrongExample: 'I work is a Frontend Developer. / I am work a developer.',
        nativeNoteTh:
          'จำคู่ทองเวลาสัมภาษณ์งาน: "ทำงานในฐานะ..." = `work as a ...` | "ฉันเป็น..." = `I am a ...`',
      },
    ],
    quizzes: [
      {
        id: 'q-c1-1',
        promptTh: 'เทสต์ระบบแล้วปุ่มกดไม่ทำงาน จะรายงานทีมในประชุมว่ายังไงให้ถูกเป๊ะ?',
        sentenceWithBlank: 'The login button ___ right now.',
        options: ["doesn't works", "doesn't work", "don't work"],
        correctIndex: 1,
        explanationTh:
          'มีตัวช่วย `doesn\'t` โผล่มาแล้ว กริยาข้างหลังต้องกลับเป็นร่างเดิมคือ `work` ห้ามเติม `s` ซ้ำครับ (และปุ่มมี 1 ปุ่มเลยใช้ `doesn\'t`)',
      },
      {
        id: 'q-c1-2',
        promptTh: 'แนะนำตำแหน่งงานตัวเองในการสัมภาษณ์ ข้อไหนไม่เอากริยามาชนกัน?',
        sentenceWithBlank: 'Hi everyone, I ___ a Frontend Developer.',
        options: ['work is', 'work as', 'am work'],
        correctIndex: 1,
        explanationTh:
          'เมื่อมีคำว่า `work` อยู่แล้ว ห้ามใส่ `is` หรือ `am` ชนกันตรงๆ ให้ใช้ `as` (`work as a...`) เชื่อมแปลว่า "ทำงานในฐานะ..."',
      },
      {
        id: 'q-c1-3',
        promptTh: 'อยากบอกว่า "เมื่อวานผมไม่ได้แก้บั๊กนั้น" (มีตัวช่วย `didn\'t` อยู่ข้างหน้า)',
        sentenceWithBlank: "I didn't ___ that bug yesterday.",
        options: ['fixed', 'fixing', 'fix'],
        correctIndex: 2,
        explanationTh:
          'ทันทีที่มี `didn\'t` นำหน้า กริยาตัวถัดไปต้องกลับเป็นร่างเดิมล้วนๆ คือ `fix` ห้ามเติม `-ed` ซ้ำครับ',
      },
    ],
    speakingPractice: [
      {
        text: "I work as a Frontend Developer, and this feature doesn't work on iOS yet.",
        spokenCue: "I WORK az-a FRONT-end de-VE-lo-per, an' this FEA-ture DUH-zn't WORK on iOS yet.",
        meaningTh: 'ผมทำงานในฐานะ Frontend Developer และฟีเจอร์นี้ยังไม่เวิร์กบน iOS ครับ',
        tipTh: 'สังเกตการใช้ `work as a` และ `doesn\'t work` (ร่างเดิมไม่มี s) ฝึกพูดให้ไหลเป็นประโยคเดียว',
      },
      {
        text: "The app has a small bug, but he can fix it before the demo.",
        spokenCue: "The APP ha-za small BUG, but he k'n FIX-it be-FORE the DE-mo.",
        meaningTh: 'แอปมีบั๊กเล็กๆ อยู่ตัวนึง แต่เขาแก้มันทันก่อนเดโมได้ครับ',
        tipTh: 'แอปมี 1 แอปเลยใช้ `has` ส่วนหลังตัวช่วย `can` ใช้ร่างเดิมคือ `fix`',
      },
    ],
  },

  // ==================== แก่นที่ 2 ====================
  {
    id: 'core-2-have-has-had',
    badge: 'แก่นที่ 2 · อัปเดตงาน Standup คล่องปรื๋อ',
    shortTabLabel: '2. Have / Still / Yet',
    title: 'Have, Has, Had + Still, Already, Yet',
    titleTh: 'กลุ่ม `Have / Has / Had` ("มี" vs "ทำแล้ว") + `Still / Already / Yet`',
    whyNeededTh:
      'หลายคนเห็น `have` แล้วแปลว่า "มี" ตลอด จนงงเวลาฝรั่งพูดว่า "I have finished" — แค่ดู "สิ่งที่ตามหลัง" และเติม `still / already / yet` คุณจะรายงานสถานะงาน Daily Standup ได้คมเหมือนเจ้าของภาษา',
    quickFormulaTh:
      'อย่าแปล `have` ว่า "มี" เสมอไป! ดูคำที่ตามหลัง: ตามด้วย "สิ่งของ/ปัญหา" = **มี** | ตามด้วย "การกระทำ (ช่อง 3)" = **เคย... / ทำมาแล้ว / เสร็จแล้ว** และใช้ `still / already / yet` อัปเดตสถานะงาน',
    rows: [
      {
        form: '2.1 แยก 2 ร่างของ `Have / Has / Had` (ดูแค่คำที่ตามหลัง)',
        meaningTh: 'ดูคำที่ตามหลัง 1 วิ รู้ทันทีว่าแปลว่า "มี" หรือ "ทำมาแล้ว/เสร็จแล้ว"',
        whenToUseTh:
          'ความหมายของแก๊งนี้ขึ้นอยู่กับคำที่วางต่อท้าย และเลือกตัวใช้ตามตารางด้านล่างได้เลย:',
        bullets: [
          '**ร่าง 1** ตามด้วยสิ่งของ/คน/ปัญหา = **มี**: *"I have a bug. / The app has a problem. / I had a meeting yesterday."* (ผมมีบั๊ก / แอปมีปัญหา / เมื่อวานผมมีประชุม)',
          '**ร่าง 2** ตามด้วยการกระทำ (ช่อง 3) = **เคย... / ทำมาแล้ว (ยังมีผลถึงตอนนี้)**: *"I have worked here for 3 years. / I have finished the task."* (ทำงานที่นี่มา 3 ปีแล้ว ตอนนี้ยังทำอยู่ / ทำงานเสร็จแล้ว พร้อมส่งตอนนี้เลย)',
        ],
        table: {
          headers: ['คำที่ใช้', 'ช่วงเวลา', 'ใช้กับใคร'],
          rows: [
            ['`have`', 'ปัจจุบัน', '`I`, `You`, `We`, `They` (หลายคน)'],
            ['`has`', 'ปัจจุบัน', '`He`, `She`, `It`, `The app` (1 คน/1 ชิ้น ลงท้าย `s`)'],
            ['`had`', 'อดีต (จบแล้ว)', 'ใช้ได้กับทุกตัวเลย! ง่ายสุดไม่ต้องแยก'],
          ],
        },
        exampleEn: 'The app has a problem, so I had a meeting yesterday. Now I have finished the fix.',
        exampleTh: 'แอปมีปัญหา เมื่อวานผมเลยมีประชุม ตอนนี้ผมแก้เสร็จเรียบร้อยแล้ว',
        rightExample: 'The app has a problem. / I have finished the task. / I had a meeting yesterday.',
        wrongExample: 'The app have a problem. / I have work here for 3 years.',
        nativeNoteTh: 'เวลาพูดจริงฝรั่งมักย่อ `I have` เป็น `I\'ve` เช่น *"I\'ve finished the task."* ฟังดูลื่นและเป็นธรรมชาติมาก',
      },
      {
        form: '2.2 เทียบสถานะงาน (ทำไมไม่พูด ❌ `I do finished my work`)',
        meaningTh: 'เลือกประโยคให้ตรงกับสถานะงานจริงในห้องประชุม Standup',
        whenToUseTh:
          'ประโยคบอกเล่าธรรมดาห้ามใส่ `do` เข้ามาแทรกเด็ดขาด ให้เลือกหยิบใช้ตามสถานะงานจริง 4 แบบนี้:',
        bullets: [
          'กำลังทำอยู่ตอนนี้: *"I am working."* (หรือ *"I am doing my work."*)',
          'ทำเสร็จแล้ว ณ ตอนนี้ (พร้อมส่ง): *"I have finished my work."*',
          'ทำเสร็จเป็นปกติทุกวัน: *"I finish my work at 5 PM."*',
          'ทำเสร็จไปแล้วเมื่อวาน (จบแล้วในอดีต): *"I finished my work yesterday."*',
        ],
        exampleEn: 'I am working on the API now, and I have finished the login page.',
        exampleTh: 'ตอนนี้ผมกำลังทำ API อยู่ ส่วนหน้าล็อกอินผมทำเสร็จเรียบร้อยแล้วครับ',
        rightExample: 'I have finished my work. / I finished my work yesterday.',
        wrongExample: 'I do finished my work. / I am finish my work.',
        nativeNoteTh: 'จำไว้ให้ขึ้นใจ: ประโยคบอกเล่าธรรมดาไม่ต้องเรียก `do` มาช่วย ให้ใช้ `do` เฉพาะตอนถามหรือปฏิเสธ',
      },
      {
        form: '2.3 อัปเดตงานรายวันด้วย `Still / Already / Yet`',
        meaningTh: '3 คำจิ๋วที่ทำให้การอัปเดตงานใน Daily Standup ชัดเจนใน 1 ประโยค',
        whenToUseTh:
          'เลือก 3 คำนี้ให้ตรงกับความคืบหน้าของงานที่กำลังถืออยู่:',
        bullets: [
          '`Still` (ยังทำค้างอยู่): *"I\'m still working on it."* (ผมยังทำอันนี้อยู่เลย)',
          '`Already` (ทำเสร็จไปแล้ว): *"I already fixed it."* (ผมแก้ไปเรียบร้อยแล้ว)',
          '`Yet` (ยัง...เลย — วางท้ายประโยคปฏิเสธหรือคำถามเท่านั้น): *"I haven\'t tested it yet. / Did you fix it yet?"* (ผมยังไม่ได้เทสต์เลย / แก้ไปหรือยัง?)',
        ],
        exampleEn: "I already fixed the bug, but I haven't tested it yet — I'm still working on it.",
        exampleTh: 'ผมแก้บั๊กไปเรียบร้อยแล้ว แต่ยังไม่ได้เทสต์เลย ตอนนี้ยังทำค้างอยู่ครับ',
        rightExample: "I'm still working on it. / I already fixed it. / I haven't tested it yet.",
        wrongExample: "I yet haven't tested it. / I am already working on it yet.",
        nativeNoteTh: 'จำตำแหน่งง่ายๆ: `still` กับ `already` อยู่กลางประโยค ส่วน `yet` วิ่งไปอยู่ **ท้ายสุด** ของประโยคปฏิเสธหรือคำถามเสมอ!',
      },
    ],
    quizzes: [
      {
        id: 'q-c2-1',
        promptTh: 'อยากบอกว่า "แอปนี้มีปัญหากับการแจ้งเตือน" (แอปมี 1 ชิ้น ในปัจจุบัน)',
        sentenceWithBlank: 'The app ___ a problem with notifications.',
        options: ['have', 'has', 'had'],
        correctIndex: 1,
        explanationTh:
          '`The app` มี 1 ชิ้นและพูดถึงปัจจุบัน จึงต้องใช้ตัวที่ลงท้ายด้วย `s` คือ `has` ครับ',
      },
      {
        id: 'q-c2-2',
        promptTh: 'หัวหน้าถามอัปเดตงาน อยากบอกว่า "ผมทำเสร็จเรียบร้อยแล้วครับ (พร้อมส่งตอนนี้เลย)"',
        sentenceWithBlank: 'I ___ my work. Ready for review!',
        options: ['do finished', 'have finished', 'am finish'],
        correctIndex: 1,
        explanationTh:
          'ประโยคบอกเล่าห้ามใส่ `do` มาแทรก และถ้าจะสื่อว่า "ทำเสร็จแล้วพร้อมส่งตอนนี้" ใช้ `have` + การกระทำ (`have finished`) ครับ',
      },
      {
        id: 'q-c2-3',
        promptTh: 'อัปเดตใน Daily Standup ว่า "ผมยังไม่ได้เทสต์มันเลย" (วางท้ายประโยคปฏิเสธ)',
        sentenceWithBlank: "I haven't tested the new build ___.",
        options: ['still', 'already', 'yet'],
        correctIndex: 2,
        explanationTh:
          '`yet` วางไว้ท้ายประโยคปฏิเสธหรือคำถามเพื่อบอกว่า "ยัง...เลย" หรือ "...หรือยัง?" → `I haven\'t tested it yet.`',
      },
      {
        id: 'q-c2-4',
        promptTh: 'จะเล่าให้เพื่อนฟังว่า "เมื่อวานผมมีประชุมยาวมาก"',
        sentenceWithBlank: 'I ___ a really long meeting yesterday.',
        options: ['has', 'have', 'had'],
        correctIndex: 2,
        explanationTh:
          'มีคำว่า `yesterday` บอกว่าเป็นอดีต จึงใช้ `had` ซึ่งใช้ได้กับทุกประธานเลยครับ',
      },
    ],
    speakingPractice: [
      {
        text: "I already fixed the bug, but I haven't tested it on iOS yet — I'm still working on it.",
        spokenCue: "I al-RE-dy FIXED the BUG, bu-dI HA-vn't TES-te-dit on iOS YET — I'm STILL WORK-ing on-it.",
        meaningTh: 'ผมแก้บั๊กไปเรียบร้อยแล้ว แต่ยังไม่ได้เทสต์บน iOS เลย ตอนนี้ยังทำอยู่ครับ',
        tipTh: 'ฝึกใช้ครบทั้ง 3 ตัว (`already`, `yet`, `still`) ในประโยคอัปเดต Daily Standup จริง!',
      },
      {
        text: "I've worked here for three years, and we had a quick meeting yesterday about the login issue.",
        spokenCue: "I've WORKED here for THREE years, an' we ha-da QUICK MEE-ting YES-ter-day a-BOUT the LO-gin I-ssue.",
        meaningTh: 'ผมทำงานที่นี่มา 3 ปีแล้ว และเมื่อวานเรามีประชุมสั้นๆ กันเรื่องปัญหาล็อกอินครับ',
        tipTh: 'สังเกต `I\'ve worked` (ทำมาถึงตอนนี้) คู่กับ `had` (มีประชุมเมื่อวาน)',
      },
    ],
  },

  // ==================== แก่นที่ 3 ====================
  {
    id: 'core-3-past-future',
    badge: 'แก่นที่ 3 · อดีต vs อนาคตไม่สับสน',
    shortTabLabel: '3. อดีต vs อนาคต',
    title: 'Past (Was/Were & -ed) vs Future',
    titleTh: 'อดีต (`was / were` & ช่อง 2) vs อนาคต (`will` & `be going to`)',
    whyNeededTh:
      'เวลาเล่าเรื่องเมื่อวานกับบอกแผนพรุ่งนี้ ฝรั่งแยกชัดมากแค่ 2 คู่: อดีต "ไม่มีการกระทำ vs มีการกระทำ" และ อนาคต "เพิ่งคิดเดี๋ยวนี้ vs วางแผนไว้ล่วงหน้าแล้ว"',
    quickFormulaTh:
      'อดีตไม่มีการกระทำใช้ `was/were` (จำว่า `I` ใช้ `was`) มีการกระทำเติม `-ed` | อนาคต `will` = เพิ่งคิดเดี๋ยวนี้ ส่วน `be going to` = วางแผนไว้ล่วงหน้าแล้ว',
    rows: [
      {
        form: '3.1 อดีตแบบ "ไม่มีการกระทำ" ใช้ `was / were`',
        meaningTh: 'เล่าสภาพ/ความรู้สึก/สถานที่ที่จบไปแล้ว (เป็น / อยู่ / คือ / รู้สึก)',
        whenToUseTh:
          'ใช้เล่าเรื่องที่จบไปแล้ว (เมื่อวาน, อาทิตย์ก่อน, ที่ทำงานเก่า) เมื่อในประโยคไม่มีคำบอกการกระทำ แค่อยากบอกว่าตอนนั้นเป็นยังไงหรืออยู่ที่ไหน:',
        bullets: [
          '`was` = 1 คน/1 ชิ้น (`He`, `She`, `It`, `The server`) + **`I`** (จำง่ายๆ: ตัวเรามีคนเดียวเลยใช้ `was`!)',
          '`were` = หลายคน (`We`, `They`) + **`You`**',
        ],
        exampleEn: 'I was busy yesterday. They were at the office.',
        exampleTh: 'เมื่อวานผมยุ่งมาก เมื่อวานพวกเขาอยู่ที่ออฟฟิศ',
        rightExample: 'I was busy yesterday. / They were at the office.',
        wrongExample: 'I were busy yesterday. / I busy yesterday.',
        nativeNoteTh: 'จุดกันพลาด: ภาษาไทยพูดว่า "เมื่อวานผมยุ่ง" ได้เลย แต่ภาษาอังกฤษไม่มีการกระทำต้องใส่ `was/were` เสมอ ห้ามพูด `I busy yesterday`',
      },
      {
        form: '3.2 อดีตแบบ "มีการกระทำ" ใช้กริยาช่อง 2 (เติม `-ed`)',
        meaningTh: 'เล่าสิ่งที่ลงมือทำจบไปแล้วในอดีต',
        whenToUseTh:
          'ถ้ามีการกระทำจริง (แก้บั๊ก, ประชุม, ส่งไฟล์, เล่นเกม) ไม่ต้องใส่ `was/were` มาชนกัน ให้เปลี่ยนคำการกระทำเป็นช่อง 2 (ส่วนใหญ่เติม `-ed` หรือเปลี่ยนรูปอย่าง `go → went`, `see → saw`) ได้เลย',
        exampleEn: 'I fixed the bug yesterday and deployed the update last night.',
        exampleTh: 'เมื่อวานผมแก้บั๊กไปแล้ว และปล่อยอัปเดตไปเมื่อคืน',
        rightExample: 'I fixed the bug yesterday.',
        wrongExample: 'I was fixed the bug yesterday. / I fix the bug yesterday.',
        nativeNoteTh: 'ระวัง! อย่าเผลอใส่ `was` หน้ากริยาช่อง 2 (`was fixed` จะแปลว่า "ตัวผมถูกซ่อม" แทนที่จะแปลว่าผมเป็นคนซ่อม!)',
      },
      {
        form: '3.3 อนาคต `will` vs `be going to` (คิดไว้ก่อนหรือเพิ่งคิด)',
        meaningTh: 'ความต่างของอารมณ์ที่เจ้าของภาษาใช้แยกแผนกับคำรับปากสดๆ',
        whenToUseTh:
          'ทั้งสองตัวแปลว่า "จะ" เหมือนกัน แต่น้ำหนักความตั้งใจต่างกันชัดมาก:',
        bullets: [
          '`will` = เพิ่งคิดเดี๋ยวนี้ / รับปากช่วยทันทีตรงหน้า → เพื่อนทักมาบอกระบบล่ม: *"OK, I will check it now."*',
          '`be going to` (`am / is / are going to`) = วางแผนคิดไว้ล่วงหน้าแล้ว → *"I am going to deploy the app tomorrow."*',
        ],
        exampleEn: 'OK, I will check it now. I am going to deploy the app tomorrow.',
        exampleTh: 'โอเค เดี๋ยวผมเช็กให้เลย ส่วนพรุ่งนี้ผมวางแผนไว้ว่าจะปล่อยแอปขึ้นระบบ',
        rightExample: 'OK, I will check it now. / I am going to deploy the app tomorrow.',
        wrongExample: 'I going to deploy the app tomorrow. (ลืม am/is/are)',
        nativeNoteTh: 'เวลาพูดเร็วๆ ฝรั่งมักพูด `am going to` เป็น `I\'m gonna` เช่น "I\'m gonna deploy it tomorrow."',
      },
    ],
    quizzes: [
      {
        id: 'q-c3-1',
        promptTh: 'อยากเล่าให้เพื่อนฟังว่า "เมื่อวานผมยุ่งมาก" (ไม่มีการกระทำ ใช้กับ `I`)',
        sentenceWithBlank: 'I ___ really busy yesterday.',
        options: ['were', 'was', 'did'],
        correctIndex: 1,
        explanationTh:
          'อดีตแบบไม่มีการกระทำใช้ `was/were` และจำว่า `I` ตัวเรามีคนเดียวจึงใช้ `was` → `I was really busy yesterday.`',
      },
      {
        id: 'q-c3-2',
        promptTh: 'เพื่อนร่วมทีมทักมาสดๆ ว่า "เซิร์ฟเวอร์ล่ม!" คุณอยากรับปากทันทีว่า "โอเค เดี๋ยวผมเช็กให้เดี๋ยวนี้เลย"',
        sentenceWithBlank: 'OK, I ___ check it right now.',
        options: ['will', 'was', 'am going'],
        correctIndex: 0,
        explanationTh:
          'ตัดสินใจสดๆ เดี๋ยวนั้นเพื่อรับปากทันที ใช้ `will` → `OK, I will check it right now.`',
      },
      {
        id: 'q-c3-3',
        promptTh: 'เล่าให้ทีมฟังว่า "เมื่อวานผมแก้บั๊กหน้าจ่ายเงินไปแล้ว"',
        sentenceWithBlank: 'I ___ the checkout bug yesterday.',
        options: ['was fixed', 'fixed', 'fix'],
        correctIndex: 1,
        explanationTh:
          'มีการกระทำชัดเจนว่าเราเป็นคนแก้เอง ใช้กริยาช่อง 2 (`fixed`) ได้เลย ไม่ต้องใส่ `was` ข้างหน้าครับ',
      },
    ],
    speakingPractice: [
      {
        text: 'I was super busy yesterday, but I fixed the bug before going home.',
        spokenCue: 'I wuz SU-per BI-zy YES-ter-day, bu-dI FIXED the BUG be-FORE GO-ing home.',
        meaningTh: 'เมื่อวานผมยุ่งมากเลย แต่ผมก็แก้บั๊กเสร็จก่อนกลับบ้านครับ',
        tipTh: 'ฝึกสลับอดีตไม่มีการกระทำ (`I was busy`) กับอดีตมีการกระทำ (`I fixed`) ในประโยคเดียวกัน',
      },
      {
        text: "OK, I'll check the logs now, and I'm going to deploy the fix tomorrow.",
        spokenCue: "O-KAY, I'll CHECK the LOGS now, an' I'm GON-na de-PLOY the FIX t'mor-row.",
        meaningTh: 'โอเค เดี๋ยวผมเช็กล็อกให้ตอนนี้เลย และพรุ่งนี้ผมวางแผนจะปล่อยตัวแก้ขึ้นระบบ',
        tipTh: 'สังเกต `I\'ll` (รับปากทันที) คู่กับ `I\'m going to` (แผนที่ตั้งใจไว้พรุ่งนี้)',
      },
    ],
  },

  // ==================== แก่นที่ 4 ====================
  {
    id: 'core-4-do-does-did-not',
    badge: 'แก่นที่ 4 · ตั้งคำถามและปฏิเสธไม่ให้มึน',
    shortTabLabel: '4. Do / Does / Did & Not',
    title: 'Do, Does, Did vs Not & Don’t',
    titleTh: 'แก๊ง `Do / Does / Did` และวิธีแยก `don\'t` กับ `not`',
    whyNeededTh:
      'หลายคนสงสัยตลอดว่า `Do` ในคำถามแปลว่าอะไร และตอนไหนใช้ `not` ตอนไหนใช้ `don\'t` — เข้าใจภาพ "แก๊งตัวช่วยส่งสัญญาณ" หน้านี้จบความงงทันทีครับ',
    quickFormulaTh:
      '`do/does/did` (ร่างตัวช่วย) ไม่มีคำแปล แค่มายืนหน้าประโยคเพื่อส่งสัญญาณว่า "กำลังจะถามนะ" | แยก `not` กับ `don\'t`: ถ้ามี `is/am/are/can/will/have` อยู่แล้วแปะ `not` ได้เลย ถ้าเป็นการกระทำล้วนๆ ค่อยเรียก `don\'t`',
    rows: [
      {
        form: '4.1 2 หน้าที่ของ `do / does / did` และตารางเลือกใช้',
        meaningTh: 'ร่างกริยาหลัก (แปลว่า "ทำ") vs ร่างตัวช่วย (มาตั้งคำถามและปฏิเสธแทน)',
        whenToUseTh:
          'แก๊ง `do / does / did` มีแค่ 2 หน้าที่นี้ แยกออกแล้วจะไม่งงอีกเลย:',
        bullets: [
          '**หน้าที่ 1 กริยาหลัก (แปลว่า "ทำ")**: *"I do my work. / I did it."* (ผมทำงานของผม / ผมทำมันเอง)',
          '**หน้าที่ 2 ตัวช่วย (ไม่มีความหมาย)**: กริยาทั่วไป (`know`, `work`, `like`) ย้ายไปยืนหน้าสุดเพื่อถามเองไม่ได้ และแปะ `not` เองไม่ได้ ฝรั่งเลยส่งแก๊ง `do` มาทำหน้าที่แทน',
        ],
        table: {
          headers: ['เวลา / ประธาน', 'คำถาม', 'ปฏิเสธ', 'ตัวอย่าง'],
          rows: [
            ['ปัจจุบัน (`I, You, We, They`)', '`Do`', '`Don\'t`', '*"Do you understand? / I don\'t know."*'],
            ['ปัจจุบัน (`He, She, It` 1 คน)', '`Does`', '`Doesn\'t`', '*"It doesn\'t work."*'],
            ['อดีต (ใช้ได้ทุกตัว)', '`Did`', '`Didn\'t`', '*"Did you fix it? / I didn\'t see the message."*'],
          ],
        },
        exampleEn: "Do you understand? I don't know why it doesn't work, and I didn't see the message.",
        exampleTh: 'คุณเข้าใจไหม? ผมไม่รู้ว่าทำไมมันไม่เวิร์ก และผมไม่เห็นข้อความเมื่อกี้เลย',
        rightExample: "It doesn't work. / I didn't fix it.",
        wrongExample: "It doesn't works. / I didn't fixed it.",
        nativeNoteTh: 'ย้ำอีกครั้ง: พอมี `does / doesn\'t / did / didn\'t` แล้ว กริยาข้างหลังกลับเป็นร่างเดิมทันที (`work`, `fix`, `see`)',
      },
      {
        form: '4.2 ตำแหน่งการยืน & ทริคถามความต้องการ (`What do you need?`)',
        meaningTh: 'วางให้ถูกที่และเลือกคำถามให้สุภาพถูกกาละเทศะ',
        whenToUseTh:
          'แก๊ง `do/does/did` ยืนอยู่แค่ 3 ตำแหน่งนี้ในชีวิตจริง:',
        bullets: [
          'ยืนหน้าสุด = คำถามแบบตอบ ใช่/ไม่ใช่ (*"Do you play Valorant?"*)',
          'ยืนหลัง `What / Where / When / Why / How` = คำถามหาข้อมูล (*"What do you want?"*)',
          'ยืนตรงกลางประโยค = ปฏิเสธ (*"I don\'t know."*)',
        ],
        exampleEn: 'What do you need? Let me know if you need help.',
        exampleTh: 'คุณต้องการอะไรหรือขาดเหลืออะไรไหมครับ? บอกผมได้เลยถ้าให้ช่วย',
        rightExample: 'What do you need? (สุภาพพร้อมช่วยเหลือในที่ทำงาน) / What do you want?',
        wrongExample: 'What you want? (ห้ามใช้ในที่ทำงานหรือคุยกับลูกค้า)',
        nativeNoteTh:
          'เคล็ดลับใช้จริง: *"What you want?"* คือสแลงตัด `do` ใช้เฉพาะกับเพื่อนสนิทหรือในเกม ห้ามใช้ในที่ทำงาน และถ้าอยากถามแบบสุภาพพร้อมช่วยเหลือ ให้เปลี่ยนเป็น *"What do you need?"* (ต้องการอะไร/ขาดเหลืออะไรไหมครับ)',
      },
      {
        form: '4.3 วิธีแยก `not` vs `don\'t` ไม่ให้งง',
        meaningTh: 'เช็ก 1 วินาทีว่าในประโยคมี "ตัวช่วย" อยู่แล้วหรือยัง',
        whenToUseTh:
          'ไม่ต้องเดาสุ่มว่าจะใส่ `not` หรือ `don\'t` แค่กวาดตาดูในประโยคตาม 2 เงื่อนไขนี้:',
        bullets: [
          'ใช้ `not` แปะต่อท้ายได้เลย ถ้าในประโยคมี `is / am / are / was / were / can / will / have(ตัวช่วย)` อยู่แล้ว',
          'ใช้ `don\'t / doesn\'t / didn\'t` ถ้าในประโยคเป็นการกระทำล้วนๆ (`know`, `like`, `work`, `play`)',
        ],
        exampleEn: "I am not ready yet, and I don't know why it crashed.",
        exampleTh: 'ผมยังไม่พร้อมเลย และผมไม่รู้ว่าทำไมมันถึงแครช',
        rightExample: "I am not ready. / It is not mine. / I can't go. / I haven't finished. / I don't know. / I don't like it.",
        wrongExample: "I not know. / I don't ready. / It don't mine.",
        nativeNoteTh: 'จำง่ายๆ: มี `is/am/are/can/will/have` → แปะ `not` เลย | มีแต่การกระทำล้วนๆ → เรียก `don\'t` มาช่วย',
      },
    ],
    quizzes: [
      {
        id: 'q-c4-1',
        promptTh: 'อยากบอกว่า "ผมไม่รู้จริงๆ ว่าบั๊กนี้มาจากไหน" ข้อไหนถูกต้อง?',
        sentenceWithBlank: 'Honestly, I ___ where this bug comes from.',
        options: ['not know', "don't know", 'am not know'],
        correctIndex: 1,
        explanationTh:
          '`know` เป็นการกระทำล้วนๆ แปะ `not` เองไม่ได้ และห้ามเอา `am` มาชน จึงต้องเรียก `don\'t` มาช่วย → `I don\'t know`',
      },
      {
        id: 'q-c4-2',
        promptTh: 'อยากบอกว่า "ตอนนี้ผมยังไม่พร้อมพรีเซนต์" (มี `am` อยู่ในประโยคแล้ว)',
        sentenceWithBlank: 'Give me two minutes — I ___ ready yet.',
        options: ["don't", 'am not', "didn't"],
        correctIndex: 1,
        explanationTh:
          'ประโยคนี้ไม่มีการกระทำและมี `am` อยู่แล้ว แปะ `not` ต่อท้ายได้เลยเป็น `I am not ready yet.`',
      },
      {
        id: 'q-c4-3',
        promptTh: 'ลูกค้าหรือเพื่อนร่วมงานทักมาขอให้ช่วย อยากถามกลับอย่างสุภาพพร้อมช่วยเหลือว่าขาดเหลืออะไรไหม',
        sentenceWithBlank: 'Hey! Sure thing — ___?',
        options: ['What you want', 'What do you need', 'Do what you need'],
        correctIndex: 1,
        explanationTh:
          'ในที่ทำงานหลีกเลี่ยง *"What you want?"* ที่ตัด `do` ทิ้งและฟังดูห้วน ใช้ *"What do you need?"* จะสุภาพและดูพร้อมช่วยเหลือทันที',
      },
    ],
    speakingPractice: [
      {
        text: "Sorry, I didn't see your message earlier. What do you need?",
        spokenCue: "SO-rry, I DI-dn't SEE your ME-ssage EAR-lier. Wha-dya NEED?",
        meaningTh: 'ขอโทษทีครับ เมื่อกี้ผมไม่เห็นข้อความคุณ คุณต้องการอะไรหรือให้ผมช่วยตรงไหนครับ?',
        tipTh: 'เชื่อม `What do you` เป็น `Wha-dya` เบาๆ แล้วเน้นที่คำว่า `NEED`',
      },
      {
        text: "I'm not ready to deploy yet because I haven't finished testing.",
        spokenCue: "I'm NOT RE-dy to de-PLOY yet be-CAUSE I HA-vn't FI-nished TES-ting.",
        meaningTh: 'ผมยังไม่พร้อมปล่อยขึ้นระบบเพราะยังเทสต์ไม่เสร็จครับ',
        tipTh: 'สังเกตว่ามี `am` กับ `have` อยู่แล้วทั้งคู่ เลยแปะ `not` (`I\'m not` / `haven\'t`) ได้เลยไม่ต้องใช้ `don\'t`',
      },
    ],
  },

  // ==================== แก่นที่ 5 ====================
  {
    id: 'core-5-polite-feelings',
    badge: 'แก่นที่ 5 · ปรับความเกรงใจและอารมณ์',
    shortTabLabel: '5. ขอร้อง & แนะนำ',
    title: 'Can, Could, Will, Would, Should, Have to',
    titleTh: 'กลุ่มขอร้อง แนะนำ และบอกอารมณ์ (`Can / Could / Will / Would / Should / Have to`)',
    whyNeededTh:
      'กลุ่มนี้คือตัวชี้วัดว่าคุณคุยกับเพื่อนเล่นเกม หรือคุยกับหัวหน้า/สัมภาษณ์งานได้อย่างมืออาชีพ แถมใช้ง่ายมากเพราะไม่ต้องผันตามประธานเลย!',
    quickFormulaTh:
      'ใช้หน้าตาเดิมกับทุกประธาน ไม่ต้องผัน ไม่ต้องเติม `s`! คุยเพื่อน/ทำจริงใช้ `can/will` คุยหัวหน้า/สัมภาษณ์/พูดสมมติให้ซอฟต์ใช้ `could/would` (ตัวสะกดยาวกว่า = ร่างสุภาพ)',
    rows: [
      {
        form: '5.1 ตารางระดับความเกรงใจและความบังคับทั้ง 6 คำ',
        meaningTh: 'เลือกอารมณ์ของคำให้เป๊ะกับคู่สนทนาทุกสถานการณ์',
        whenToUseTh:
          'ทั้ง 6 คำนี้วางหน้ากริยาร่างเดิมได้เลยเหมือนกันหมด ไม่ต้องเติม `s` ต่างกันแค่ "อารมณ์และความเกรงใจ":',
        table: {
          headers: ['คำ', 'อารมณ์ / ความหมาย', 'ตัวอย่างใช้จริง'],
          rows: [
            ['`Can`', 'ทำได้ / ขอแบบกันเอง', '*"I can do it. / Can you help me? / Can you pass me the ammo?"*'],
            ['`Could`', 'ขอร้องสุภาพ (หัวหน้า/ลูกค้า) / อาจจะ... เดาไม่ชัวร์', '*"Could you review my code? / It could be a bug."*'],
            ['`Will`', 'จะ... เอาจริง / รับปากทันที', '*"I will send you the file."*'],
            ['`Would`', 'อยากจะ... (คู่ `like`) / จะ... สมมติแบบนุ่มนวล', '*"I would like to ask... / I would restart the PC first."*'],
            ['`Should`', 'ควรจะ... แนะนำไม่บังคับ', '*"We should test it first."*'],
            ['`Have to`', 'ต้อง... จำเป็น/บังคับ ไม่ทำไม่ได้', '*"I have to finish this today."*'],
          ],
        },
        exampleEn: 'Could you review my code? We should test it first because I have to finish this today.',
        exampleTh: 'รบกวนช่วยรีวิวโค้ดให้หน่อยได้ไหมครับ? เราควรเทสต์มันก่อนเพราะวันนี้ผมต้องทำอันนี้ให้เสร็จ',
        rightExample: 'Could you review my code? / We should test it first.',
        wrongExample: 'He cans do it. / She shoulds test it.',
        nativeNoteTh: 'จำทริคตัวสะกด: `Could` ยาวกว่า `Can` = สุภาพกว่า | `Would` ยาวกว่า `Will` = นุ่มนวลกว่า',
      },
      {
        form: '5.2 ทำไม *"It could `be` a bug."* ต้องใช้ `be`?',
        meaningTh: 'ร่างแม่ของ `is / am / are` ที่โผล่มาหลังตัวช่วยเสมอ',
        whenToUseTh:
          'เพราะประโยคนี้ไม่มีการกระทำ แค่อยากบอกว่า "เป็น / คือ" (ซึ่งปกติคือ `is / am / are`) แต่หลัง `could / should / will / would` ห้ามใช้ `is / am / are` เด็ดขาด ต้องแปลงกลับเป็นร่างแม่คือ **`be`**',
        exampleEn: 'It could be a bug, but do not worry — it will be fine.',
        exampleTh: 'มันอาจจะเป็นบั๊กนะ แต่ไม่ต้องห่วง เดี๋ยวมันก็จะดีเอง',
        rightExample: 'It could be a bug. / It will be fine.',
        wrongExample: 'It could is a bug. / It will is fine. / It could a bug.',
        nativeNoteTh: 'จุดกันพลาดอันดับต้นๆ: ห้ามพูด `will is` หรือ `could is` เด็ดขาด ให้เปลี่ยนเป็น `will be` / `could be` เสมอ',
      },
      {
        form: '5.3 ทำไม *"I would `restart` the PC."* ไม่ต้องมี `like`? + แยก `Do` vs `Can` เรื่องกินเผ็ด',
        meaningTh: 'แยกให้ออกระหว่าง "จะทำ..." vs "อยากจะทำ..." และ "ชอบ" vs "ทำได้"',
        whenToUseTh:
          '2 จุดที่คนไทยเผลอใส่คำเกินหรือใช้สลับกันบ่อยสุดเวลาคุยกับเพื่อนต่างชาติ:',
        bullets: [
          '`restart` เป็นกริยาบอกการกระทำอยู่แล้ว จึงต่อท้าย `would` ได้เลย แปลว่า "จะรีสตาร์ท (ถ้าเป็นผมนะ)" — จะใส่ `like` เฉพาะตอนอยากแปลว่า "อยากจะ..." เช่น *"I would like to restart..."*',
          'แยกถามเรื่องกินเผ็ด: ถาม "ความชอบ" ใช้ `Do` → *"Do you like spicy food?"* | ถาม "ความสามารถในการกิน" ใช้ `Can` → *"Can you eat spicy food?"*',
        ],
        exampleEn: 'I would restart the PC first. By the way, can you eat spicy food?',
        exampleTh: 'ถ้าเป็นผม ผมจะรีสตาร์ทคอมก่อนนะ ว่าแต่คุณกินเผ็ดได้ไหม?',
        rightExample: 'Do you like spicy food? / Can you eat spicy food? / I would restart the PC first.',
        wrongExample: 'Can you like spicy food? / I would like restart the PC.',
        nativeNoteTh: 'จำง่ายๆ: "ชอบไหม?" = `Do you like...?` | "กินไหวไหม/ทำได้ไหม?" = `Can you eat...?` ห้ามเอา `Can` ไปคู่กับ `like`!',
      },
    ],
    quizzes: [
      {
        id: 'q-c5-1',
        promptTh: 'เดาว่าสาเหตุที่แอปค้าง "อาจจะเป็นบั๊ก" หลัง `could` ต้องตามด้วยคำไหน?',
        sentenceWithBlank: 'Hmm, it could ___ a bug in the API.',
        options: ['is', 'be', 'are'],
        correctIndex: 1,
        explanationTh:
          'หลัง `could / will / would / should` ห้ามใช้ `is / am / are` ต้องแปลงกลับเป็นร่างแม่คือ `be` → `It could be a bug.`',
      },
      {
        id: 'q-c5-2',
        promptTh: 'อยากถามเพื่อนต่างชาติว่า "คุณกินเผ็ดได้ไหม?" (ถามความสามารถในการกิน)',
        sentenceWithBlank: '___ spicy food?',
        options: ['Can you like', 'Can you eat', 'Do you can eat'],
        correctIndex: 1,
        explanationTh:
          'ถามว่ากินได้/กินไหวไหม ใช้ `Can you eat spicy food?` (ถ้าจะถามว่าชอบไหมค่อยใช้ `Do you like spicy food?` ห้ามพูด `Can you like`)',
      },
      {
        id: 'q-c5-3',
        promptTh: 'ตอนสัมภาษณ์งาน อยากขอให้ผู้สัมภาษณ์ทวนคำถามอย่างสุภาพมีมารยาท ควรเลือกคำไหน?',
        sentenceWithBlank: '___ you repeat that question, please?',
        options: ['Could', 'Can', 'Have to'],
        correctIndex: 0,
        explanationTh:
          '`Could` ตัวสะกดยาวกว่า `Can` เป็นร่างสุภาพ เหมาะมากตอนสัมภาษณ์งานหรือคุยกับหัวหน้า/ลูกค้าครับ',
      },
    ],
    speakingPractice: [
      {
        text: 'Could you review my code? It could be a bug, so we should test it first.',
        spokenCue: 'Cou-dya re-VIEW my CODE? It coud BE a BUG, so we should TES-tit FIRST.',
        meaningTh: 'รบกวนช่วยรีวิวโค้ดให้หน่อยได้ไหมครับ? มันอาจจะเป็นบั๊ก เราเลยควรเทสต์มันก่อน',
        tipTh: 'ฝึกใช้ `Could` (ขอสุภาพ + เดาไม่ชัวร์) คู่กับ `be` และ `should` (แนะนำ) ในลมหายใจเดียว',
      },
      {
        text: 'I would restart the PC first. If it still fails, I will send you the log file.',
        spokenCue: "I'd re-START the PC FIRST. If it still FAILS, I'll SEND you the LOG file.",
        meaningTh: 'ถ้าเป็นผม ผมจะรีสตาร์ทคอมก่อนนะ ถ้ายังพังอยู่ เดี๋ยวผมส่งไฟล์ล็อกให้เลย',
        tipTh: 'สังเกตว่า `would` ต่อ `restart` ตรงๆ ได้เลยไม่ต้องมี `like` และ `will` ใช้ตอนรับปากทำจริง',
      },
    ],
  },

  // ==================== แก่นที่ 6 ====================
  {
    id: 'core-6-everyday-connectors',
    badge: 'แก่นที่ 6 · คำสั้นๆ ตัวเชื่อมแบบ Native',
    shortTabLabel: '6. Just / If / Since / As a',
    title: 'Just, Yours, I/Me, If, The, Since/For & As a',
    titleTh: 'คำสั้นๆ ตัวเชื่อม และประโยคใช้จริง (`Just`, `Yours`, `I/Me`, `If`, `The`, `Since/For`, `As a`)',
    whyNeededTh:
      'คำสั้นๆ พวกนี้แหละที่โผล่ในเกม ประชุม และชีวิตประจำวันทุก 5 วินาที! แยกความต่างให้ขาดแล้วประโยคของคุณจะกระชับ คม และเป็นธรรมชาติขึ้นทันที',
    quickFormulaTh:
      '`Just` วางหน้าคำไหนขยายคำนั้น | คนทำวางหน้า (`he/they`) คนโดนทำวางหลัง (`him/them`) | `If I were you` ใช้ `were` เพื่อย้ำว่าสมมติเอา | `The` = อันนั้นที่รู้กัน | `Since` + จุดเริ่มต้น vs `For` + จำนวนเวลา',
    rows: [
      {
        form: '6.1 `Just`, `yours / your`, เกมเมอร์เช็ก และคำเรียกคนหน้า-หลัง (`I/me`, `he/him`)',
        meaningTh: 'วางหน้าคำไหนขยายคำนั้น + โยนของในเกม + แยก `I / he / they` กับ `me / him / them`',
        whenToUseTh:
          'จำ 4 คู่นี้ไว้ ใช้ได้ทั้งในออฟฟิศและเวลาคุยไมค์เล่นเกมกับเพื่อนต่างชาติ:',
        bullets: [
          '`Just` หน้าการกระทำ = เพิ่งจะ (*"I just arrived."*) | หน้าคำนาม = แค่ (*"It\'s just a test."*)',
          '`yours` (มี `s` จบประโยคได้เลย) vs `your` (ไม่มี `s` ต้องมีของต่อท้าย): *"It\'s yours."* vs *"It\'s your phone."*',
          'โยนปืนให้เพื่อนในเกม: *"It\'s yours. / Yours. / Grab it."* (เอาไปเลย ของนาย ใช้ได้กับทุกคน) vs *"It\'s just for you."* (แยกคำ: `It\'s` มันคือ + `just` แค่/เฉพาะ + `for you` สำหรับคุณ = อันนี้หามาให้นายคนเดียวเลยนะ เหมาะแซวเพื่อนสนิท)',
          'คำเรียกคนหน้าประโยค (**คนทำ**: `I`, `he`, `she`, `we`, `they`) vs ท้ายประโยค (**คนโดนกระทำ**: `me`, `him`, `her`, `us`, `them`) — หลังการกระทำหรือหลัง `to / for / with` ต้องใช้กลุ่มท้ายประโยคเสมอ!',
        ],
        exampleEn: "I just arrived. Send it to him, tell me if it fails, and ask them — that loot is yours!",
        exampleTh: 'ผมเพิ่งมาถึง ส่งไฟล์ให้เขา บอกผมถ้ามันพัง แล้วลองถามพวกเขาดู ส่วนของดรอปชิ้นนั้นของนายเลย!',
        rightExample: "Send it to him. / Tell me. / Ask them. / It's yours.",
        wrongExample: "Send it to he. / Tell I. / It's your.",
        nativeNoteTh: 'เคล็ดลับจำ: หน้าประโยค = คนทำ (`He told...`) · ท้ายประโยค = คนรับ/โดนกระทำ (`...tell him / send it to him`) และโยนของในเกมพูดสั้นๆ ว่า `"Yours! Grab it."` ได้เลย',
      },
      {
        form: '6.2 `If` (ถ้า...) 2 แบบที่ใช้บ่อยสุด (และทำไม *"If I `were` you"* ไม่ใช้ `was`)',
        meaningTh: 'แยก "ถ้าเกิดจริง" กับ "ถ้าสมมติ (ใช้แนะนำคนอื่น)"',
        whenToUseTh:
          'ในชีวิตจริงใช้ `If` แค่ 2 แบบนี้ครอบคลุมเกือบหมดแล้ว และจำจุดกันพลาดสำคัญคือ **ห้ามใส่ `will / would` หลัง `If` เด็ดขาด**:',
        bullets: [
          'โอกาสเกิดจริง (`If` + ปัจจุบัน, ... `will` ...): *"If you find a bug, I will fix it."*',
          'สมมติที่เป็นไปไม่ได้/แนะนำ (`If` + อดีต `were` / ช่อง 2, ... `would` ...): *"If I were you, I would use Next.js."*',
        ],
        exampleEn: 'If you find a bug, I will fix it. If I were you, I would use Next.js.',
        exampleTh: 'ถ้าคุณเจอบั๊ก เดี๋ยวผมแก้ให้เลย ส่วนถ้าผมเป็นคุณ ผมจะใช้ Next.js นะ',
        rightExample: 'If I were you, I would use Next.js. / If you find a bug, I will fix it.',
        wrongExample: 'If I will find a bug... / If I would be you...',
        nativeNoteTh:
          'ทำไมต้อง `If I were you`? เพราะเราไม่มีทางกลายร่างเป็นเขาได้จริงๆ ฝรั่งเลยใช้ `were` กับทุกตัวเพื่อย้ำให้รู้ว่า "นี่สมมติเอานะ"',
      },
      {
        form: '6.3 `The` vs `a / an` vs ไม่ใส่อะไรเลย',
        meaningTh: 'ชี้เป้าชัด vs พูดลอยๆ ครั้งแรก vs เหมาเข่ง',
        whenToUseTh:
          'ไม่ต้องท่องกฎยาวๆ แค่ดูว่า "คนฟังรู้ไหมว่าหมายถึงอันไหน?":',
        bullets: [
          '`The` = อันนั้นที่รู้ตรงกันทั้งคนพูดและคนฟัง (*"Please check the bug."*) หรือสิ่งที่มีหนึ่งเดียว (*`the sun`, `the internet`, `the backend`*)',
          '`a / an` = พูดถึงครั้งแรก ยังไม่เจาะจงว่าเป็นอันไหน (*"I found a bug."*)',
          'ไม่ใส่อะไรเลย = พูดเหมาเข่งทั่วไป (*"I like coffee."*) หรือชื่อเฉพาะ (*`Thailand`, `Next.js`*)',
        ],
        exampleEn: 'I found a bug. Please check the bug in the backend. I like coffee.',
        exampleTh: 'ผมเจอบั๊กตัวนึง รบกวนเช็กบั๊กตัวนั้นในฝั่ง backend หน่อยนะ ส่วนผมชอบกาแฟ',
        rightExample: 'I found a bug. Please check the bug. / I like coffee.',
        wrongExample: 'I like the coffee (ถ้าหมายถึงชอบกาแฟทั่วไป) / I live in the Thailand.',
        nativeNoteTh: 'จำจังหวะเล่าเรื่อง: พูดครั้งแรกใช้ `a` (*"I found a bug"*) พอพูดถึงตัวเดิมอีกครั้งเปลี่ยนเป็น `the` (*"the bug"*)',
      },
      {
        form: '6.4 `Since` vs `For` และ `As a` (ในฐานะ) vs `Like a` (เหมือนกับ)',
        meaningTh: 'แยก "จุดเริ่มต้น vs จำนวนเวลา" และ "เป็นจริงๆ vs แค่คล้าย"',
        whenToUseTh:
          'ดูคำที่ตามหลัง `Since` / `For` และแยก `As a` (เป็นจริงๆ) กับ `Like a` (แค่คล้าย) ให้ชัด:',
        bullets: [
          '`Since` + จุดเริ่มต้นเวลา = ตั้งแต่ (*"since 2019"* → *"I have worked as a dev since 2019."*) | `For` + จำนวนเวลา = เป็นเวลา (*"for 6 years / for 2 hours"*)',
          '`Since` + เหตุผล = เพราะว่า (*"Since the API is down, we can\'t test it."*)',
          '`As a` = เป็นสิ่งนั้นจริงๆ (เปลี่ยนเป็น `as an` หน้าเสียงสระ เช่น `as an engineer`): *"I work as a Frontend Developer. / As a developer, I focus on performance. / I use my tablet as a second monitor."*',
          '`Like a` = แค่คล้ายหรือเก่งเหมือน (แต่ไม่ได้เป็นจริงๆ): *"You play like a pro."*',
        ],
        exampleEn: "I have worked as a dev since 2019, and I have been fixing this for 2 hours. Since the API is down, we can't test it. You play like a pro!",
        exampleTh: 'ผมทำงานเป็นนักพัฒนามาตั้งแต่ปี 2019 และนั่งแก้เรื่องนี้มา 2 ชั่วโมงแล้ว เพราะว่า API ล่มเราเลยเทสต์ไม่ได้ แต่นายเล่นเก่งอย่างกับโปรเลย!',
        rightExample: 'since 2019 / for 6 years / for 2 hours / As a developer, I focus on performance. / You play like a pro.',
        wrongExample: 'since 6 years / for 2019 / Like a developer, I work here.',
        nativeNoteTh: 'จำง่ายๆ: ชี้จุดเริ่มบนปฏิทินใช้ `since` (`since 2019`) · นับจำนวนชั่วโมง/ปีใช้ `for` (`for 6 years`, `for 2 hours`)',
      },
    ],
    quizzes: [
      {
        id: 'q-c6-1',
        promptTh: 'อยากแนะนำเพื่อนร่วมทีมแบบสมมติว่า "ถ้าผมเป็นคุณ ผมจะใช้ Next.js นะ"',
        sentenceWithBlank: 'If I ___ you, I would use Next.js.',
        options: ['was', 'were', 'would be'],
        correctIndex: 1,
        explanationTh:
          'ประโยคสมมติที่เป็นไปไม่ได้ (เราไม่มีทางเป็นเขาได้จริง) ฝรั่งใช้ `were` กับทุกประธาน และห้ามใส่ `will/would` หลัง `If` → `If I were you`',
      },
      {
        id: 'q-c6-2',
        promptTh: 'โยนปืนให้เพื่อนในเกมแล้วอยากพูดจบประโยคสั้นๆ ว่า "ของนายเลย"',
        sentenceWithBlank: "Grab the rifle — it's ___!",
        options: ['your', 'yours', 'you'],
        correctIndex: 1,
        explanationTh:
          'จบประโยคโดยไม่มีชื่อสิ่งของต่อท้าย ต้องใช้ `yours` (มี `s`) ถ้าใช้ `your` ต้องมีของต่อท้ายเช่น `It\'s your rifle.` ครับ',
      },
      {
        id: 'q-c6-3',
        promptTh: 'อยากบอกเพื่อนร่วมทีมว่า "ส่งไฟล์นี้ไปให้เขาด้วยนะ" (วางหลังคำว่า `to`)',
        sentenceWithBlank: 'Please send this file to ___ before noon.',
        options: ['he', 'him', 'his'],
        correctIndex: 1,
        explanationTh:
          'อยู่ท้ายประโยคหลัง `to` (เป็นคนรับ/โดนกระทำ) จึงต้องใช้กลุ่มท้ายประโยคคือ `him` ห้ามใช้ `he` ครับ',
      },
      {
        id: 'q-c6-4',
        promptTh: 'อยากเล่าตอนสัมภาษณ์งานว่า "ผมทำงานเป็นนักพัฒนามาเป็นเวลา 6 ปีแล้ว" (บอกจำนวนเวลา)',
        sentenceWithBlank: 'I have worked as a developer ___ 6 years.',
        options: ['since', 'for', 'as'],
        correctIndex: 1,
        explanationTh:
          '`6 years` คือจำนวนเวลาที่ผ่านไป ใช้ `for` (ถ้าชี้จุดเริ่มต้นอย่าง `2019` หรือ `Monday` ค่อยใช้ `since`)',
      },
    ],
    speakingPractice: [
      {
        text: 'If I were you, I would use my tablet as a second monitor.',
        spokenCue: "If I were YOU, I'd USE my TAB-let az-a SE-cond MO-ni-tor.",
        meaningTh: 'ถ้าผมเป็นคุณ ผมจะใช้แท็บเล็ตเป็นจอที่สองนะ',
        tipTh: 'ฝึกใช้ `If I were you, I\'d...` และเชื่อม `as a` เป็น `az-a` ให้ลื่นเหมือนเจ้าของภาษา',
      },
      {
        text: "Since the API is down, we can't test the bug yet — grab a coffee, it's just a quick break.",
        spokenCue: "Since the A-P-I is DOWN, we CAN'T test the BUG yet — gra-ba COF-fee, it's just a quick BREAK.",
        meaningTh: 'เพราะว่า API ล่มอยู่ เรายังเทสต์บั๊กตัวนั้นไม่ได้ ไปหาซื้อกาแฟก่อนเถอะ พักแป๊บเดียวเอง',
        tipTh: 'รวมทั้ง `Since` (เพราะว่า), `the bug` (บั๊กตัวที่รู้กัน) และ `just` (แค่) ไว้ในประโยคทำงานจริง!',
      },
    ],
  },

  // ==================== แก่นที่ 7 ====================
  {
    id: 'core-7-there-feelings-openers',
    badge: 'แก่นที่ 7 · จุดที่คนไทยแปลตรงตัวแล้วพลาดบ่อย',
    shortTabLabel: '7. There is / To-For / คำเปิด',
    title: 'There is/are, -ing/-ed, To/For & Openers',
    titleTh: 'จุดที่คนไทยแปลตรงตัวแล้วพลาดบ่อย (`There is/are`, `-ing/-ed`, `To/For`, เปรียบเทียบ & คำเปิดประโยค)',
    whyNeededTh:
      'แก้ครบทุกจุดที่คนไทยเผลอแปลตรงตัวบ่อยที่สุด (`Have a bug...`, `I am tiring`, `for test`) พร้อมทริคเปรียบเทียบ `a lot of` และ 3 คำเปิดประโยคช่วยซื้อเวลาคิดตอนคุยงานครับ',
    quickFormulaTh:
      '"มี" แบบไม่มีเจ้าของใช้ `There is/are` | `-ing` = น่า..., `-ed` = รู้สึก... | `to` + การกระทำ vs `for` + สิ่งของ/คน | เยอะทุกอย่างใช้ `a lot of` ตัวเดียวจบ',
    rows: [
      {
        form: '7.1 `There is / There are` vs `Have / Has` ("มี" แบบไม่มีเจ้าของ)',
        meaningTh: 'แยกให้ขาดระหว่าง "ใครมีอะไร" กับ "มีสิ่งนี้อยู่ตรงนั้น"',
        whenToUseTh:
          'ภาษาไทยใช้คำว่า "มี" ขึ้นต้นประโยคได้เลย แต่ภาษาอังกฤษห้ามขึ้นต้นประโยคบอกเล่าด้วย `Have` เด็ดขาด ให้ดูว่ามีเจ้าของหรือเปล่า:',
        bullets: [
          'มีเจ้าของชัดเจน → ใช้ `have / has`: *"I have a bug. / The app has a bug."*',
          'ไม่มีเจ้าของ (แค่อยากบอกว่ามีสิ่งนี้อยู่ตรงนั้น) → ใช้ `There is` (1 อย่าง) / `There are` (หลายอย่าง): *"There is a bug in the API. / There are two issues."*',
        ],
        exampleEn: 'There is a bug in the API, and there are two issues on the login page.',
        exampleTh: 'มีบั๊กตัวนึงอยู่ใน API แล้วก็มีอีกสองปัญหาบนหน้าล็อกอินครับ',
        rightExample: 'There is a bug in the API. / There are two issues.',
        wrongExample: 'Have a bug in the API. / Have two issues.',
        nativeNoteTh: 'จุดกันพลาด: ถ้านึกจะพูดว่า "มี...อยู่ใน..." ให้ปากเด้งคำว่า `There is` หรือ `There are` ออกมาอัตโนมัติเลยครับ',
      },
      {
        form: '7.2 `-ing` vs `-ed` บอกความรู้สึก (`น่า...` vs `รู้สึก...`)',
        meaningTh: 'เช็กก่อนพูด 1 วิ จะได้ไม่เผลอชมตัวเองว่าน่ารำคาญ!',
        whenToUseTh:
          'จำคู่ความรู้สึกนี้ไว้ใช้ได้ทุกสถานการณ์ ทั้งเล่าเรื่องงาน ประชุม และดูหนัง/เล่นเกม:',
        bullets: [
          'ลงท้าย `-ing` = **น่า...** (ตัวต้นเหตุ เช่น สิ่งของ ปัญหา หรือเหตุการณ์): *"This error is confusing. / That meeting was tiring."*',
          'ลงท้าย `-ed` = **รู้สึก...** (ความรู้สึกข้างในตัวเรา): *"I am confused. / I am tired."*',
        ],
        exampleEn: 'This error is confusing, so I am a bit confused. That meeting was tiring, and I am tired.',
        exampleTh: 'เออเรอร์นี้น่างงมาก ผมเลยแอบงงนิดหน่อย ประชุมนั้นก็น่าเหนื่อย ตอนนี้ผมรู้สึกเหนื่อยเลย',
        rightExample: 'This error is confusing. / I am confused. / I am tired.',
        wrongExample: 'I am tiring. (= ผมเป็นคนน่ารำคาญ/ทำให้คนอื่นเหนื่อย!) / This error is confused.',
        nativeNoteTh: 'เคล็ดลับจำ: ถ้าขึ้นต้นด้วย `I am ...` เพื่อบอกความรู้สึกตัวเอง แทบทั้งหมดลงท้ายด้วย `-ed` (`tired`, `confused`, `bored`, `excited`)',
      },
      {
        form: '7.3 `To` vs `For` (เพื่อ... / สำหรับ...) & เปรียบเทียบ + คำว่า "เยอะ" แบบกันตาย',
        meaningTh: 'หยุดพูด `for test` + เทียบข้อดีข้อเสียในประชุม + ใช้ `a lot of` ตัวเดียวจบ',
        whenToUseTh:
          '3 จุดกันตายที่โผล่แทบทุกครั้งเวลาอธิบายเครื่องมือและเสนอไอเดียในทีม Tech:',
        bullets: [
          '`to` + การกระทำร่างเดิม vs `for` + สิ่งของ/คน: *"I use this tool to test the API. / It\'s for you."*',
          'เปรียบเทียบ: คำสั้นเติม `-er` (*`faster`*, *`easier`*), คำยาวใส่ `more` ข้างหน้า (*`more stable`*), คำพิเศษ `better` (ดีกว่า) / `worse` (แย่กว่า) → *"This way is faster. / Next.js is better for this."*',
          'คำว่า "เยอะ" แบบไม่สับสน `much / many`: ใช้ **`a lot of`** ตัวเดียวจบ ใช้ได้กับทุกอย่าง → *"a lot of bugs / a lot of work / a lot of time"*',
        ],
        exampleEn: 'I use this tool to test the API. This way is faster, Next.js is better for this, and it saves a lot of time.',
        exampleTh: 'ผมใช้เครื่องมือนี้เพื่อเทสต์ API วิธีนี้เร็วกว่า Next.js ดีกว่าสำหรับงานนี้ และประหยัดเวลาไปได้เยอะเลย',
        rightExample: "I use this tool to test the API. / It's for you. / This way is faster. / a lot of bugs / a lot of work",
        wrongExample: 'I use this tool for test the API. / more good / many work',
        nativeNoteTh: 'จำให้แม่น: หลัง `to` = การกระทำ (`to test`, `to fix`) · หลัง `for` = คนหรือสิ่งของ (`for you`, `for this project`)',
      },
      {
        form: '7.4 คำเปิดประโยคช่วยซื้อเวลาคิดตอนคุยงาน & สัมภาษณ์',
        meaningTh: 'แปะไว้หน้าประโยค 1 คำ ได้เวลาคิดเพิ่ม 2 วินาทีแถมฟังดูคล่องทันที',
        whenToUseTh:
          'เวลาโดนถามกะทันหันในประชุมหรือสัมภาษณ์ ไม่ต้องนิ่งเงียบ "เอ่อ..." ให้เลือก 3 คำนี้เปิดทางก่อน:',
        bullets: [
          '`Actually` (จริงๆ แล้ว...): *"Actually, I already fixed it."*',
          '`Basically` (สรุปสั้นๆ คือ / หลักๆ ก็คือ...): *"Basically, the server is down."*',
          '`By the way` (เอ้อ ว่าแต่... ใช้เปลี่ยนเรื่องคุย): *"By the way, did you check my message?"*',
        ],
        exampleEn: 'Actually, I already fixed it. Basically, the server was down. By the way, did you check my message?',
        exampleTh: 'จริงๆ แล้วผมแก้มันไปแล้วนะ หลักๆ ก็คือเซิร์ฟเวอร์มันล่ม เอ้อ ว่าแต่คุณได้เช็กข้อความผมหรือยัง?',
        rightExample: 'Actually, I already fixed it. / Basically, the server is down. / By the way, did you check my message?',
        wrongExample: 'Umm... server down... (เงียบเดดแอร์แล้วโยนคำสั้นๆ ห้วนๆ)',
        nativeNoteTh: 'ในที่ทำงานและสัมภาษณ์งาน `Basically,` กับ `Actually,` คือคำคู่บุญของสาย Tech ทั่วโลก ฝึกใช้ให้ติดปากได้เลย',
      },
    ],
    quizzes: [
      {
        id: 'q-c7-1',
        promptTh: 'อยากรายงานทีมว่า "มีบั๊กตัวนึงอยู่ใน API" (บอกแบบไม่มีเจ้าของ)',
        sentenceWithBlank: '___ a bug in the payment API.',
        options: ['Have', 'There is', 'There are'],
        correctIndex: 1,
        explanationTh:
          'คำว่า "มี" แบบไม่มีเจ้าของห้ามใช้ `Have` ขึ้นต้น และมีบั๊ก 1 ตัว (`a bug`) จึงต้องใช้ `There is` → `There is a bug in the payment API.`',
      },
      {
        id: 'q-c7-2',
        promptTh: 'อ่านเอกสาร API แล้วงง อยากบอกว่า "ข้อความเออเรอร์นี้น่างงมาก ผมเลยรู้สึกงง"',
        sentenceWithBlank: 'This error message is really ___, so I am ___.',
        options: ['confused / confusing', 'confusing / confused', 'confusing / confusing'],
        correctIndex: 1,
        explanationTh:
          'ต้นเหตุ (`error message`) ลงท้าย `-ing` (`confusing` = น่างง) ส่วนความรู้สึกของเรา (`I am`) ลงท้าย `-ed` (`confused` = รู้สึกงง)',
      },
      {
        id: 'q-c7-3',
        promptTh: 'อยากอธิบายในห้องประชุมว่า "ผมใช้เครื่องมือนี้เพื่อเทสต์ API" (ตามด้วยกริยา `test`)',
        sentenceWithBlank: 'I use this tool ___ the API.',
        options: ['for test', 'to test', 'for testing it to'],
        correctIndex: 1,
        explanationTh:
          'ตามด้วย "การกระทำร่างเดิม" (`test`) ต้องใช้ `to` เสมอ → `I use this tool to test the API.` (ส่วน `for` ใช้ตามด้วยสิ่งของหรือคน เช่น `for you`)',
      },
      {
        id: 'q-c7-4',
        promptTh: 'คุยเรื่องงานจบแล้ว แต่อยากเปลี่ยนเรื่องไปถามว่า "เอ้อ ว่าแต่ คุณได้เช็กข้อความผมหรือยัง?"',
        sentenceWithBlank: '___, did you check my message earlier?',
        options: ['Basically', 'By the way', 'Actually'],
        correctIndex: 1,
        explanationTh:
          '`By the way` ใช้สำหรับเปลี่ยนเรื่องหรือนึกเรื่องใหม่ขึ้นมาถามแบบเนียนๆ ส่วน `Actually` = จริงๆ แล้ว และ `Basically` = สรุปหลักๆ คือ',
      },
    ],
    speakingPractice: [
      {
        text: 'Actually, there is a bug in the API, so I use this tool to test it — this way is faster.',
        spokenCue: "AC-tual-ly, there'z-a BUG in the A-P-I, so I use this TOOL to TES-tit — this way iz FAS-ter.",
        meaningTh: 'จริงๆ แล้วมีบั๊กอยู่ใน API ผมเลยใช้เครื่องมือนี้เพื่อเทสต์มัน วิธีนี้เร็วกว่าเยอะ',
        tipTh: 'รวมจุดกันพลาดครบใน 1 ประโยค: `Actually`, `there is`, `to test` และ `faster`',
      },
      {
        text: 'Basically, the server is down, and we have a lot of work. By the way, that error was really confusing.',
        spokenCue: 'BA-si-cally, the SER-ver iz DOWN, an’ we ha-va LO-dov WORK. By the WAY, tha-dE-rror wuz REAL-ly con-FU-zing.',
        meaningTh: 'หลักๆ คือตอนนี้เซิร์ฟเวอร์ล่มและเรามีงานเยอะมาก เอ้อ ว่าแต่เออเรอร์ตัวนั้นน่างงสุดๆ เลย',
        tipTh: 'ฝึกเชื่อม `a lot of` เป็น `a LO-dov` และเน้น `con-FU-zing` (ต้นเหตุที่ทำให้งง)',
      },
    ],
  },

  // ==================== แก่นที่ 8 ====================
  {
    id: 'core-8-be-been-in-on-at',
    badge: 'แก่นที่ 8 · ปิดจบสาย Tech & นัดหมายเป๊ะ',
    shortTabLabel: '8. Be / Have been / In-On-At',
    title: 'Be, Have Been, Resolved Status & In/On/At',
    titleTh: 'การใช้ `be`, `have been`, ประโยค "ถูกทำ/แก้แล้ว" และ `in / on / at`',
    whyNeededTh:
      'ครบเครื่องเรื่องรายงานสถานะงานในแชต/Slack ว่า "บั๊กถูกแก้แล้ว โค้ดถูกปล่อยแล้ว" พร้อมแยก `be` vs `have been` และวิธีนัดประชุม/ชวนเล่นเกมด้วย `in / on / at` แบบไม่พลาดครับ',
    quickFormulaTh:
      '`be` คือร่างแม่ของ `is/am/are` เอาไว้ตามหลัง `will/could/to` | `have been` = เป็นมาตลอด / ทำติดกันมานาน / เคยไป / ถูกแก้แล้ว | นัดเวลาจำ 3 ชั้น: `in` (กว้าง) → `on` (วัน/แอป) → `at` (เวลาเป๊ะ)',
    rows: [
      {
        form: '8.1 `be` (ร่างแม่ของ `is / am / are`) ใช้ตอนไหน?',
        meaningTh: 'เจอตัวช่วยหรือ `to` เมื่อไหร่ ให้แปลง `is / am / are` กลับเป็น `be` ทันที',
        whenToUseTh:
          'ใช้ `be` ใน 2 จังหวะหลักๆ ที่เจอบ่อยที่สุดในชีวิตประจำวันและการคุยงาน:',
        bullets: [
          'ตามหลังตัวช่วย (`will` `can` `could` `should` `would` `have to` `want to`) ห้ามใช้ `is / am / are`: *"It will be fine. / I want to be a senior developer. / I have to be there at 10 AM."*',
          'สั่งหรือเตือนสั้นๆ ให้คนอื่นทำตาม: *"Be careful! / Be ready."*',
        ],
        exampleEn: 'It will be fine. I want to be a senior developer, and I have to be there at 10 AM.',
        exampleTh: 'เดี๋ยวมันก็จะดีเอง ผมอยากเป็น senior developer และผมต้องไปอยู่ที่นั่นตอน 10 โมงเช้า',
        rightExample: 'I want to be a dev. / It will be fine. / Be careful!',
        wrongExample: 'I want to is a dev. / I want to am a dev. / It will is fine.',
        nativeNoteTh: 'จำง่ายๆ: หลัง `to` หรือหลัง `will / can / could / should / would` ไม่มี `is / am / are` ในโลก มีแต่ `be` เท่านั้น!',
      },
      {
        form: '8.2 `have been` / `has been` (เป็นมาตลอด / ทำติดกันมานาน / เคยไป)',
        meaningTh: '3 อารมณ์ของ `have been` ที่เจ้าของภาษาใช้ทุกวัน',
        whenToUseTh:
          'เห็น `have been / has been` อย่าเพิ่งงง ให้ดูคำที่ตามหลังก็จะจับอารมณ์ได้ทันที:',
        bullets: [
          'เป็น / รู้สึก มาตั้งแต่อดีตจนถึงตอนนี้: *"I have been a developer since 2019. / I have been busy all day."*',
          'ทำต่อเนื่องติดกันมาตลอดจนถึงตอนนี้ (`have been` + `-ing`): *"I have been fixing this bug for 2 hours."* (นั่งแก้มา 2 ชม. ติดแล้ว!)',
          'เคยไปสถานที่นั้นมาแล้ว (`have been to`): *"I have been to Japan. / Have you ever been to Bangkok?"*',
        ],
        exampleEn: 'I have been a developer since 2019, and I have been fixing this bug for 2 hours!',
        exampleTh: 'ผมเป็นนักพัฒนามาตั้งแต่ปี 2019 และตอนนี้นั่งแก้บั๊กตัวนี้ติดกันมา 2 ชั่วโมงแล้ว!',
        rightExample: 'I have been busy all day. / She has been to Japan.',
        wrongExample: 'I am busy since morning. / I have been go to Japan.',
        nativeNoteTh: 'เคล็ดลับจำ: ใช้กฎเดิมเป๊ะ `I / You / We / They` ใช้ `have been` | 1 คน/1 ชิ้น (`He / She / It / The server`) ใช้ `has been`',
      },
      {
        form: '8.3 รายงานสถานะว่า "ถูกทำ / แก้เรียบร้อยแล้ว" (`is / was / has been` + ช่อง 3)',
        meaningTh: 'ประโยคยอดฮิตในแชตงานเวลาบอกผลลัพธ์โดยไม่เน้นว่าใครทำ',
        whenToUseTh:
          'เวลาอัปเดตงานใน Slack, Discord หรืออีเมลว่าปัญหาจัดการเสร็จแล้ว ให้วางชื่อสิ่งนั้นไว้หน้าสุดแล้วตามด้วย `is / was / has been` + การกระทำช่อง 3:',
        bullets: [
          '*"The bug is fixed."* (บั๊กถูกแก้แล้ว)',
          '*"The code was deployed yesterday."* (โค้ดถูกปล่อยขึ้นระบบไปเมื่อวานแล้ว)',
          '*"The issue has been resolved."* (ปัญหานี้ได้รับการแก้ไขเรียบร้อยแล้ว)',
        ],
        exampleEn: 'The bug is fixed, the code was deployed yesterday, and the issue has been resolved.',
        exampleTh: 'บั๊กถูกแก้แล้ว โค้ดถูกปล่อยขึ้นระบบไปเมื่อวาน และปัญหานี้ได้รับการแก้ไขเรียบร้อยแล้วครับ',
        rightExample: 'The issue has been resolved. / The code was deployed yesterday.',
        wrongExample: 'The issue have been resolved. / The code deployed yesterday. (โค้ดปล่อยตัวเองไม่ได้ ต้องใส่ was)',
        nativeNoteTh: 'จำคู่โปรในแชตงาน: ปัญหา 1 เรื่องใช้ `The issue has been resolved.` (สุภาพและเป็นมืออาชีพมาก)',
      },
      {
        form: '8.4 `In / On / At` เวลานัดประชุมหรือชวนเล่นเกม (จำแบบ กว้าง → กลาง → เป๊ะ)',
        meaningTh: 'จำภาพ 3 ชั้นเหมือนกรวย ไม่ต้องมานั่งท่องจำทีละคำ',
        whenToUseTh:
          'เรียงจากภาพใหญ่ที่สุดลงมาหาจุดที่เป๊ะที่สุด:',
        table: {
          headers: ['คำ', 'ขนาดกรอบ', 'ใช้กับอะไร', 'ตัวอย่าง'],
          rows: [
            ['`In`', 'กว้างๆ', 'ปี, เดือน, เมือง, ประเทศ', '*"in 2026 / in May / in Thailand"*'],
            ['`On`', 'กลางๆ', 'วัน, วันที่, บนแอป/หน้าจอ', '*"on Monday / on Zoom / on Discord"*'],
            ['`At`', 'จุดเป๊ะๆ', 'เวลา, สถานที่เฉพาะ', '*"at 10 AM / at home / at the office"*'],
          ],
        },
        exampleEn: "Let's meet on Discord at 9 PM, and we have a team sync on Monday at 10 AM.",
        exampleTh: 'เจอกันในดิสคอร์ดตอน 3 ทุ่มนะ แล้วเรามีประชุมทีมวันจันทร์ตอน 10 โมงเช้า',
        rightExample: "Let's meet on Discord at 9 PM. / See you on Monday at 10 AM.",
        wrongExample: "Let's meet in Monday in 10 AM. / See you at Discord.",
        nativeNoteTh: 'จำทริคสายเกม & สายทำงาน: แอป/หน้าจอ (`Zoom`, `Discord`, `Slack`) ใช้ `on` | เวลาเป๊ะๆ (`9 PM`, `10 AM`) ใช้ `at` เสมอ!',
      },
    ],
    quizzes: [
      {
        id: 'q-c8-1',
        promptTh: 'อยากบอกเป้าหมายตัวเองว่า "ผมอยากเป็น senior developer" หลัง `want to` ต้องใช้คำไหน?',
        sentenceWithBlank: 'I want to ___ a senior developer.',
        options: ['is', 'am', 'be'],
        correctIndex: 2,
        explanationTh:
          'หลัง `want to` (และหลัง `will / could / should / have to`) ห้ามใช้ `is / am / are` ต้องใช้ร่างแม่คือ `be` → `I want to be a senior developer.`',
      },
      {
        id: 'q-c8-2',
        promptTh: 'จะพิมพ์อัปเดตในแชตทีมว่า "ปัญหานี้ได้รับการแก้ไขเรียบร้อยแล้ว" (`The issue` มี 1 เรื่อง)',
        sentenceWithBlank: 'Update: The issue ___ resolved.',
        options: ['have been', 'has been', 'be'],
        correctIndex: 1,
        explanationTh:
          '`The issue` มี 1 เรื่อง (1 ชิ้นลงท้ายด้วย `s`) จึงใช้ `has been` + ช่อง 3 → `The issue has been resolved.`',
      },
      {
        id: 'q-c8-3',
        promptTh: 'นัดประชุมกับทีมวันจันทร์ตอน 10 โมงเช้า เลือกคู่ `in / on / at` ให้เป๊ะตามกฎ 3 ชั้น',
        sentenceWithBlank: "Let's meet ___ Monday ___ 10 AM.",
        options: ['in / on', 'on / at', 'at / in'],
        correctIndex: 1,
        explanationTh:
          'วัน (`Monday`) อยู่ชั้นกลางใช้ `on` ส่วนเวลาเป๊ะๆ (`10 AM`) อยู่ชั้นเป๊ะสุดใช้ `at` → `Let\'s meet on Monday at 10 AM.`',
      },
    ],
    speakingPractice: [
      {
        text: "I have been fixing this bug for two hours, and the issue has finally been resolved.",
        spokenCue: "I've been FIX-ing this BUG for TWO hours, an' the I-ssue haz FI-nal-ly been re-SOLVED.",
        meaningTh: 'ผมนั่งแก้บั๊กตัวนี้ติดกันมาสองชั่วโมงแล้ว และตอนนี้ปัญหาได้รับการแก้ไขเรียบร้อยแล้วครับ',
        tipTh: 'สังเกตการใช้ `I\'ve been fixing` (ทำติดกันมา 2 ชม.) คู่กับ `the issue has been resolved` (ปัญหาถูกแก้เรียบร้อยแล้ว)',
      },
      {
        text: "I want to be ready for the release, so let's meet on Discord at 9 PM.",
        spokenCue: "I WAN-na be RE-dy for the re-LEASE, so let's MEET on DIS-cord at NINE PM.",
        meaningTh: 'ผมอยากเตรียมตัวให้พร้อมก่อนปล่อยงาน งั้นเรามาเจอกันในดิสคอร์ดตอน 3 ทุ่มนะ',
        tipTh: 'ฝึกใช้ `want to be` (ลดเสียงเป็น `wanna be`) คู่กับ `on Discord` และ `at 9 PM` ให้คล่องปาก',
      },
    ],
  },
];
