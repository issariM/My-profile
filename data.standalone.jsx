// Shared CV data for Issari Mothanaprakun's personal page.
// Bilingual: every user-visible string is { en, th }.
// Read with the t() helper from variation-dark.jsx (which respects window.LANG).

const T = (en, th) => ({ en, th });

const ME = {
  // Identity (mostly language-neutral; name has a Thai form)
  name: T('Issari Mothanaprakun', 'อิสรี โมทนาพระคุณ'),
  nickname: T('Issari', 'อิสรี'),
  location: T('Bangkok, Thailand', 'กรุงเทพมหานคร ประเทศไทย'),
  email: 'issari.mah@gmail.com',
  phone: '+66 081-207-5798',
  linkedin: 'linkedin.com/in/issarim',
  availability: T('Immediately Available', 'พร้อมเริ่มงานทันที'),

  // Section labels (used in nav + section markers)
  sectionLabels: {
    story: T('Story', 'เรื่องราว'),
    numbers: T('Numbers', 'ตัวเลข'),
    career: T('Career', 'ประสบการณ์'),
    beyond: T('Beyond', 'นอกเหนือจากงาน'),
    personal: T('Personal', 'ชีวิตส่วนตัว'),
    contact: T('Contact', 'ติดต่อ'),
    method: T('How I sell', 'วิธีการขายของผม'),
    radio: T('On the air', 'ออกอากาศ'),
    values: T('Values', 'หลักการ'),
    skills: T('Tools of the trade', 'เครื่องมือและทักษะ'),
  },

  // Generic UI labels
  ui: {
    whoami: T('who am i ?', 'ผมเป็นใคร ?'),
    achievements: T('Achievements', 'ผลงาน'),
    responsibilities: T('Responsibilities', 'ความรับผิดชอบ'),
    downloadCV: T('Download CV — PDF', 'ดาวน์โหลดประวัติ — PDF'),
    sectionI: T('§ I — A short story', '§ ๑ — เรื่องราวโดยย่อ'),
    sectionII: T('§ II — Numbers worth saying out loud', '§ ๒ — ตัวเลขที่ภูมิใจ'),
    sectionIII: T('§ III — Career', '§ ๓ — ประสบการณ์การทำงาน'),
    sectionIV: T('§ IV — Beyond the office', '§ ๔ — นอกเหนือจากงาน'),
    sectionV: T('§ V — How I sell', '§ ๕ — วิธีการขายของผม'),
    sectionVI: T('§ VI — Beneath the suit', '§ ๖ — เบื้องหลังเสื้อสูท'),
    sectionVII: T('§ VII — Tools of the trade', '§ ๗ — เครื่องมือและทักษะ'),
    coda: T('Coda', 'บทส่งท้าย'),
    statusLabel: T('Status', 'สถานะ'),
    emailLabel: T('Email', 'อีเมล'),
    phoneLabel: T('Phone', 'โทรศัพท์'),
    linkedinLabel: T('LinkedIn', 'ลิงก์อิน'),
    locationLabel: T('Location', 'ที่อยู่'),
    onTheAirHeadline: T('On the air — Craft your health.', 'ออกอากาศ — สร้างสุขภาพในแบบของคุณ'),
    radioRoleLabel: T('Role', 'บทบาท'),
    radioPlatformLabel: T('Platform', 'ช่องทาง'),
    radioCadenceLabel: T('Cadence', 'ความถี่'),
    radioEpisodesLabel: T('Episodes', 'ตอน'),
    radioLaunchedLabel: T('Launched', 'เริ่มออกอากาศ'),
    beyondHeadline: T(
      'Since October 2024, three commitments have filled the space between roles.',
      'ตั้งแต่ตุลาคม 2567 มีสามกิจกรรมที่เติมเต็มช่วงเวลาระหว่างงานประจำ'
    ),
    personalHeadline: T(
      'Three pursuits that keep me sharp.',
      'สามสิ่งที่ช่วยให้ผมเฉียบคมอยู่เสมอ'
    ),
    booksLabel: T('Books', 'หนังสือ'),
    radioPills: T('Topics', 'หัวข้อ'),
  },

  // Rotating headlines
  headlines: [
    T('Key Account Manager.', 'ผู้จัดการลูกค้ารายสำคัญ'),
    T('Stewards 570M THB in trust.', 'ดูแลพอร์ตลูกค้า 570 ล้านบาท'),
    T('Renewed Shell — five years running.', 'ต่อสัญญาเชลล์ — ห้าปีติดต่อกัน'),
    T('Co-producer of a radio show.', 'ผู้ร่วมผลิตรายการวิทยุ'),
    T('Walks with Psalm 23.', 'เดินไปกับสดุดีบทที่ ๒๓'),
    T('Volunteer teacher.', 'ครูอาสาสมัคร'),
    T('Curious about what AI changes next.', 'สนใจว่า AI จะเปลี่ยนอะไรต่อไป'),
  ],

  // Personal — life beyond and beneath work.
  personal: {
    hobbies: [
      {
        title: T('Reading', 'การอ่าน'),
        blurb: T(
          'I read to upgrade my knowledge and skill, not just to pass the time. Long-form non-fiction mostly — the kind that compounds.',
          'ผมอ่านหนังสือเพื่อพัฒนาความรู้และทักษะ ไม่ใช่แค่ฆ่าเวลา ส่วนใหญ่เป็นสารคดีที่อ่านยาว — ประเภทที่ทบความรู้ไปเรื่อยๆ'
        ),
        tag: T('A book a fortnight', 'หนึ่งเล่มทุกสองสัปดาห์'),
      },
      {
        title: T('Playing piano', 'การเล่นเปียโน'),
        blurb: T(
          'Self-taught, slow learner, happy student. The piano does not negotiate; it just waits for the next note.',
          'เรียนเอง เรียนช้า แต่มีความสุข เปียโนไม่ต่อรองอะไร แค่รอโน้ตตัวต่อไป'
        ),
        tag: T('A patient practice', 'การฝึกที่ใช้ความอดทน'),
      },
      {
        title: T('Following AI', 'ติดตาม AI'),
        blurb: T(
          'Reading papers, trying tools, thinking about what changes for sales, for teachers, for anyone who writes for a living.',
          'อ่านเปเปอร์ ลองเครื่องมือใหม่ คิดว่ามันจะเปลี่ยนอะไรในงานขาย งานสอน หรือใครก็ตามที่ทำงานด้วยตัวอักษร'
        ),
        tag: T('Ongoing', 'ต่อเนื่อง'),
      },
    ],
    faith: {
      label: T('Faith', 'ความศรัทธา'),
      reference: T('Christian · Nexus East', 'คริสเตียน · Nexus East'),
      intro: T(
        'I am a Christian, and I belong to Nexus East campus. A few lines I keep close, and return to when the week has been a long one:',
        'ผมเป็นคริสเตียน และเป็นสมาชิกของ Nexus East ข้อพระคัมภีร์ที่ผมยึดถือและกลับมาอ่านเมื่อสัปดาห์ที่ผ่านมาหนักหน่วง:'
      ),
      lines: [
        T('The Lord is my shepherd; I shall not want.', 'พระเจ้าทรงเลี้ยงดูข้าพเจ้าดุจเลี้ยงแกะ ข้าพเจ้าจะไม่ขัดสน'),
        T('He maketh me to lie down in green pastures:', 'พระองค์ทรงให้ข้าพเจ้าเอนกายลงที่ทุ่งหญ้าเขียวสด'),
        T('he leadeth me beside the still waters.', 'พระองค์ทรงนำข้าพเจ้าไปริมน้ำแดนสงบ'),
        T('He restoreth my soul.', 'ทรงฟื้นจิตวิญญาณข้าพเจ้า'),
      ],
      reference1: T('Psalm 23', 'สดุดี ๒๓'),
      secondVerse: {
        label: T('And one more I keep close', 'และอีกข้อหนึ่งที่ผมยึดถือ'),
        body: T(
          'A favourite passage that reminds me, plainly, that God loves me very much.',
          'ข้อพระคัมภีร์ที่ผมรักที่สุด เตือนผมอย่างตรงไปตรงมาว่าพระเจ้าทรงรักผมมาก'
        ),
      },
      practice: {
        label: T('Seeker', 'Seeker'),
        body: T(
          'Twice a month on Thursdays I help lead "Seeker" — a small Bible-discussion group originally for Christians who can\u2019t make it to church on Sunday. We welcome those who are still asking, too. We worship, we pray, we share.',
          'เดือนละสองครั้ง ทุกวันพฤหัสบดี ผมร่วมนำกลุ่ม "Seeker" — กลุ่มสนทนาพระคัมภีร์เล็กๆ เริ่มต้นสำหรับคริสเตียนที่ไม่สามารถไปโบสถ์ในวันอาทิตย์ได้ และยินดีต้อนรับผู้ที่ยังตามหาคำตอบ เรานมัสการ อธิษฐาน และแบ่งปัน'
        ),
        photo: (typeof window !== 'undefined' && window.__resources && window.__resources.seeker) || 'assets/seeker.jpg',
      },
      shapesWork: T(
        'My faith shapes how I work. I try to do everything at the best I can, so people might see that the steadiness comes from somewhere — that I can carry the long days, the awkward calls, even the bad emotional ones, because God is in my life.',
        'ความศรัทธาหล่อหลอมวิธีการทำงานของผม ผมพยายามทำทุกอย่างให้ดีที่สุด เพื่อที่คนอื่นจะเห็นว่าความสม่ำเสมอนี้มีรากฐานมาจากอะไร — ผมอดทนกับวันที่ยาวนาน บทสนทนาที่ลำบาก หรือแม้กระทั่งวันที่หนักทางอารมณ์ได้ เพราะพระเจ้าทรงอยู่ในชีวิตของผม'
      ),
      note: T(
        'Faith is the quiet undercurrent of the rest — the radio show, the classroom, the way I try to keep my word.',
        'ความศรัทธาคือกระแสเงียบที่อยู่เบื้องหลังทุกสิ่ง — รายการวิทยุ ห้องเรียน วิธีที่ผมพยายามรักษาคำพูด'
      ),
    },
  },

  // Way of Life Radio
  radio: {
    show: T('Craft your health', 'สร้างสุขภาพในแบบของคุณ'),
    role: T('Co-producer & co-director', 'ผู้ร่วมผลิตและร่วมกำกับ'),
    platform: T('YouTube · Way of Life Radio', 'YouTube · Way of Life Radio'),
    cadence: T('Weekly', 'สัปดาห์ละครั้ง'),
    episodes: 2,
    launched: '2026',
    blurb: T(
      'A new weekly show about crafting your own health — small, deliberate practices that compound over time. We just launched; two episodes are out and we publish a new one each week.',
      'รายการรายสัปดาห์เกี่ยวกับการสร้างสุขภาพในแบบของคุณ — การปฏิบัติเล็กๆ น้อยๆ ที่ทำอย่างตั้งใจและทบทวีเมื่อเวลาผ่านไป เราเพิ่งเปิดตัว ออกอากาศไปแล้วสองตอน และจะออกตอนใหม่ทุกสัปดาห์'
    ),
    topics: [
      T('Daily habits', 'นิสัยประจำวัน'),
      T('Body & breath', 'ร่างกายและลมหายใจ'),
      T('Mind & rest', 'จิตใจและการพักผ่อน'),
      T('Faith & wellbeing', 'ความศรัทธาและความเป็นอยู่ที่ดี'),
    ],
  },

  // How I sell — four-step method
  method: {
    headline: T(
      'Find the real need. Match it precisely. Earn the next contract.',
      'ค้นหาความต้องการที่แท้จริง จับคู่ให้แม่นยำ คว้าสัญญาฉบับต่อไป'
    ),
    intro: T(
      'Eight years has taught me one thing: the win is rarely about the price sheet. It is about being the supplier who actually understood what the customer was trying to do.',
      'แปดปีในวงการนี้สอนผมสิ่งหนึ่ง: ชัยชนะแทบไม่ได้มาจากใบราคา แต่มาจากการเป็นซัพพลายเออร์ที่เข้าใจอย่างแท้จริงว่าลูกค้ากำลังพยายามทำอะไร'
    ),
    steps: [
      {
        n: '01',
        title: T('Listen first', 'ฟังก่อน'),
        body: T(
          'Before I propose anything, I want to know what the customer is really trying to solve — the technical brief is half the picture; the commercial pressure, the internal politics, the timeline they cannot say out loud, that is the other half.',
          'ก่อนจะเสนออะไร ผมอยากรู้ว่าลูกค้ากำลังพยายามแก้ปัญหาอะไรจริงๆ — ความต้องการทางเทคนิคคือครึ่งหนึ่ง ส่วนแรงกดดันทางธุรกิจ การเมืองภายใน และไทม์ไลน์ที่พูดออกมาไม่ได้ คืออีกครึ่งหนึ่ง'
        ),
      },
      {
        n: '02',
        title: T('Match precisely', 'จับคู่ให้แม่นยำ'),
        body: T(
          'I match the customer\u2019s real requirement to the right product, the right specification, the right packaging, the right service level — not the highest-margin SKU on the shelf. Precision earns trust faster than discounts do.',
          'ผมจับคู่ความต้องการที่แท้จริงของลูกค้ากับผลิตภัณฑ์ สเปก แพ็กเกจจิ้ง และระดับบริการที่เหมาะสม — ไม่ใช่ SKU ที่กำไรสูงที่สุดบนชั้น ความแม่นยำสร้างความไว้วางใจเร็วกว่าส่วนลด'
        ),
      },
      {
        n: '03',
        title: T('Negotiate honestly', 'เจรจาอย่างซื่อตรง'),
        body: T(
          'I bring the spreadsheet. I show the trade-offs. I do not promise what supply cannot deliver. The contract that gets signed without surprises is the contract that renews.',
          'ผมเอาตัวเลขมาวางบนโต๊ะ แสดงทางเลือกและการได้-เสีย ผมไม่สัญญาในสิ่งที่ฝ่ายซัพพลายทำไม่ได้ สัญญาที่ลงนามโดยไม่มีสิ่งเซอร์ไพรส์ คือสัญญาที่จะถูกต่ออายุ'
        ),
      },
      {
        n: '04',
        title: T('Stay in the relationship', 'รักษาความสัมพันธ์'),
        body: T(
          'After the signature, I am the one fielding the awkward call, fixing the late shipment, walking the technical team through the spec change. Five-year contracts are five-year relationships — that is where the margin actually compounds.',
          'หลังจากลงนาม ผมเป็นคนที่รับสายเมื่อเกิดปัญหา แก้ไขเรื่องของส่งล่าช้า อธิบายการเปลี่ยนสเปกให้ทีมเทคนิค สัญญาห้าปีคือความสัมพันธ์ห้าปี — และนั่นคือที่ที่กำไรค่อยๆ ทบทวีจริงๆ'
        ),
      },
    ],
  },

  oneLiner: T(
    'Eight years turning conversations into contracts — and contracts into long, quiet partnerships.',
    'แปดปีที่เปลี่ยนบทสนทนาให้เป็นสัญญา — และเปลี่ยนสัญญาให้เป็นความสัมพันธ์ที่ยาวนานและเงียบสงบ'
  ),

  // CV download
  cvFile: (typeof window !== 'undefined' && window.__resources && window.__resources.cv) || 'assets/Issari_CV.pdf',
  cvFilename: 'Issari_Mothanaprakun_CV.pdf',

  // Long-form intro
  story: [
    T(
      'I sell trust. The chemicals and lubricants are real, the SKUs are real, but what travels back and forth across the table for two, three, five years at a time is trust — that the price is fair, the supply will land on time, the technical spec actually fits the use case.',
      'ผมขายความไว้วางใจ เคมีภัณฑ์และน้ำมันหล่อลื่นมีอยู่จริง SKU ก็มีอยู่จริง แต่สิ่งที่เดินทางไปมาบนโต๊ะเจรจาเป็นเวลาสอง สาม หรือห้าปี คือความไว้วางใจ — ว่าราคายุติธรรม สินค้าจะมาถึงตรงเวลา และสเปกทางเทคนิคเหมาะกับการใช้งานจริง'
    ),
    T(
      'My portfolio at Caldic ran north of 570 million baht a year. PTT, Shell, Bangchak, Premier. Five years, zero contracts lost. The Shell renewal — 228 million on its own — went through three rounds of tender before I got the signature.',
      'พอร์ตของผมที่ Caldic มีมูลค่ากว่า 570 ล้านบาทต่อปี ปตท. เชลล์ บางจาก พรีเมียร์ ห้าปี ไม่เสียสัญญาเลย การต่อสัญญาเชลล์ — 228 ล้านเฉพาะรายเดียว — ผ่านการประมูลสามรอบก่อนที่ผมจะได้ลายเซ็น'
    ),
    T(
      'I left in late 2024 to do other things for a while. Co-produce a radio show. Teach kids who need a teacher. Help a charity organise outreach. Read more. I have not stopped being a salesperson; I have just stopped pretending sales is the only thing.',
      'ผมลาออกปลายปี 2567 เพื่อทำสิ่งอื่นชั่วระยะหนึ่ง ร่วมผลิตรายการวิทยุ สอนเด็กๆ ที่ต้องการครู ช่วยมูลนิธิจัดกิจกรรมเข้าถึงชุมชน อ่านหนังสือมากขึ้น ผมไม่ได้หยุดเป็นนักขาย ผมเพียงแต่หยุดทำตัวว่างานขายคือสิ่งเดียวในชีวิต'
    ),
  ],

  // Career timeline
  timeline: [
    {
      period: T('2024 — Now', '2567 — ปัจจุบัน'),
      role: T('Independent activities · Career break', 'กิจกรรมอิสระ · ช่วงพักจากงานประจำ'),
      org: T('Self-directed', 'กำกับตนเอง'),
      industry: T('Media · Education · Community', 'สื่อ · การศึกษา · ชุมชน'),
      location: T('Bangkok', 'กรุงเทพฯ'),
      summary: T(
        'A deliberate pause to do work that does not fit on a P&L. Three commitments in parallel — radio, teaching, outreach — plus deeper reading on AI and the craft of selling.',
        'ช่วงเวลาที่ตั้งใจหยุดเพื่อทำงานที่ไม่อยู่ในงบกำไรขาดทุน สามภารกิจคู่ขนาน — วิทยุ การสอน การเข้าถึงชุมชน — บวกกับการอ่านเชิงลึกเรื่อง AI และศิลปะของการขาย'
      ),
      achievements: [
        T('Co-produced and co-directed weekly radio programming at Way of Life Radio.', 'ร่วมผลิตและร่วมกำกับรายการวิทยุประจำสัปดาห์ที่ Way of Life Radio'),
        T('Delivered structured classroom lessons for underprivileged children at Bethania Charity.', 'จัดการเรียนการสอนในห้องเรียนอย่างเป็นระบบให้กับเด็กด้อยโอกาสที่มูลนิธิเบธาเนีย'),
        T('Co-organised community outreach programmes with YWAM, focused on essential services.', 'ร่วมจัดโครงการเข้าถึงชุมชนกับ YWAM โดยเน้นบริการพื้นฐานที่จำเป็น'),
      ],
      responsibilities: [
        T('Programme strategy, scripting and broadcast operations for Way of Life Radio.', 'วางกลยุทธ์รายการ เขียนบท และดำเนินการออกอากาศที่ Way of Life Radio'),
        T('Lesson planning, classroom delivery and progress tracking for Bethania students.', 'วางแผนบทเรียน สอนในห้องเรียน และติดตามความก้าวหน้าของนักเรียนเบธาเนีย'),
        T('Volunteer coordination, logistics and on-the-ground support for YWAM outreach.', 'ประสานงานอาสาสมัคร โลจิสติกส์ และสนับสนุนภาคสนามสำหรับ YWAM'),
      ],
      stats: [
        { k: T('Radio shows', 'รายการวิทยุ'), v: T('Weekly cadence', 'รายสัปดาห์') },
        { k: T('Volunteer hours', 'ชั่วโมงอาสา'), v: T('Ongoing', 'ต่อเนื่อง') },
      ],
      tags: [T('radio production', 'การผลิตวิทยุ'), T('teaching', 'การสอน'), T('community outreach', 'เข้าถึงชุมชน')],
    },
    {
      period: T('2019 — 2024', '2562 — 2567'),
      role: T('Key Account Manager · Sales Manager · Product Manager', 'ผู้จัดการลูกค้ารายสำคัญ · ผู้จัดการฝ่ายขาย · ผู้จัดการผลิตภัณฑ์'),
      org: T('Caldic (Thailand) Co., Ltd', 'บริษัท Caldic (ประเทศไทย) จำกัด'),
      industry: T('Specialty chemicals & ingredients distribution (Global)', 'การจัดจำหน่ายเคมีภัณฑ์เฉพาะทางและวัตถุดิบ (ระดับโลก)'),
      location: T('Bangkok', 'กรุงเทพฯ'),
      summary: T(
        'A combined strategic role spanning Key Accounts, Sales and Product Management. Full ownership of high-value automotive accounts — from contract negotiation to SKU launch to supplier renegotiation.',
        'บทบาทเชิงกลยุทธ์ที่ครอบคลุมงานลูกค้ารายสำคัญ การขาย และการจัดการผลิตภัณฑ์ ดูแลลูกค้ามูลค่าสูงในกลุ่มยานยนต์อย่างเต็มรูปแบบ — ตั้งแต่การเจรจาสัญญา การเปิดตัว SKU ใหม่ ไปจนถึงการเจรจาต่อรองกับซัพพลายเออร์'
      ),
      achievements: [
        T('Retained 100% of key accounts (PTT, Shell, Bangchak, Premier) across a 5-year tenure with zero contract loss.', 'รักษาลูกค้ารายสำคัญ 100% (ปตท. เชลล์ บางจาก พรีเมียร์) ตลอด 5 ปี โดยไม่เสียสัญญาเลย'),
        T('Grew annual account margin from baseline to over 100M THB/year — a consistent 10–20% YoY improvement.', 'เพิ่มกำไรรายปีจากฐานเดิมเป็นกว่า 100 ล้านบาทต่อปี — เติบโต 10–20% ทุกปี'),
        T('Secured the largest single contract renewal: Shell at 228M THB/year, through a competitive multi-round tender.', 'คว้าการต่อสัญญารายเดียวที่ใหญ่ที่สุด: เชลล์ 228 ล้านบาทต่อปี ผ่านการประมูลหลายรอบ'),
        T('Introduced new SKUs to replace low-performing lines within 12 months, contributing incremental margin.', 'เปิดตัว SKU ใหม่แทน SKU ที่ขายไม่ดีภายใน 12 เดือน เพิ่มกำไรที่เพิ่มขึ้น'),
        T('Reduced raw-material and packaging procurement costs by up to 15% through competitive sourcing and supplier renegotiation.', 'ลดต้นทุนการจัดซื้อวัตถุดิบและบรรจุภัณฑ์ลงสูงสุด 15% ผ่านการเปรียบเทียบและการเจรจาใหม่กับซัพพลายเออร์'),
        T('Exceeded annual revenue targets every year, 2019 through 2024.', 'ทำยอดขายเกินเป้าหมายทุกปี ตั้งแต่ปี 2562 ถึง 2567'),
      ],
      responsibilities: [
        T('Managed an automotive portfolio with combined annual turnover above 570M THB: PTT (4.5M), Bangchak (2.5M), Shell (228M), Premier (336M).', 'ดูแลพอร์ตยานยนต์มูลค่ารวมต่อปีกว่า 570 ล้านบาท: ปตท. (4.5 ล้าน) บางจาก (2.5 ล้าน) เชลล์ (228 ล้าน) พรีเมียร์ (336 ล้าน)'),
        T('Built and executed annual strategic account plans; presented quarterly performance reviews to senior management.', 'จัดทำและดำเนินแผนกลยุทธ์ลูกค้ารายปี นำเสนอรายงานผลงานรายไตรมาสต่อผู้บริหาร'),
        T('Led end-to-end tender management and bid evaluation for multi-year supply contracts; negotiated commercial terms directly with procurement at major energy conglomerates.', 'นำการจัดการประมูลแบบครบวงจรและประเมินข้อเสนอสำหรับสัญญาจัดส่งระยะยาว เจรจาเงื่อนไขทางการค้าโดยตรงกับฝ่ายจัดซื้อของกลุ่มบริษัทพลังงานชั้นนำ'),
        T('Designed pricing strategies delivering 10–20% net benefit improvement while staying competitively positioned.', 'ออกแบบกลยุทธ์ราคาที่เพิ่มกำไรสุทธิ 10–20% ขณะที่ยังแข่งขันได้'),
        T('Implemented structured account-review processes that surfaced 5–10% additional margin per account through up- and cross-sell.', 'นำกระบวนการรีวิวลูกค้าเชิงระบบมาใช้ ทำให้ได้กำไรเพิ่ม 5–10% ต่อลูกค้าผ่านการขายต่อยอดและการขายข้ามผลิตภัณฑ์'),
        T('Coordinated NPD for new brake-fluid and coolant SKUs launched with PTT, Shell and Bangchak — defined product grades and specifications to fit each partner\u2019s technical requirements.', 'ประสานงาน NPD สำหรับ SKU น้ำมันเบรกและน้ำยาหล่อเย็นใหม่ที่เปิดตัวกับ ปตท. เชลล์ และบางจาก — กำหนดเกรดและสเปกผลิตภัณฑ์ให้ตรงกับความต้องการทางเทคนิคของพันธมิตรแต่ละราย'),
        T('Coordinated packaging development (bottle, carton, label) with external suppliers and customer brand teams.', 'ประสานงานการพัฒนาบรรจุภัณฑ์ (ขวด กล่อง ฉลาก) กับซัพพลายเออร์ภายนอกและทีมแบรนด์ของลูกค้า'),
        T('Owned SKU lifecycle: market trends, competitive intelligence, portfolio adjustments.', 'ดูแลวงจรชีวิตของ SKU: เทรนด์ตลาด ข้อมูลคู่แข่ง การปรับพอร์ต'),
        T('Oversaw raw-material and packaging procurement: sourcing, supplier qualification, benchmarking, contract terms, import logistics.', 'ดูแลการจัดซื้อวัตถุดิบและบรรจุภัณฑ์: การหาแหล่ง คุณสมบัติซัพพลายเออร์ การเปรียบเทียบ เงื่อนไขสัญญา และโลจิสติกส์การนำเข้า'),
        T('Managed sales pipeline, forecasting and CRM reporting in Salesforce and Zoho CRM.', 'จัดการ sales pipeline พยากรณ์ยอดขาย และรายงาน CRM ใน Salesforce และ Zoho CRM'),
      ],
      stats: [
        { k: T('Portfolio', 'พอร์ต'), v: T('570M THB / yr', '570 ล้านบาท / ปี') },
        { k: T('Largest renewal', 'สัญญาต่ออายุที่ใหญ่ที่สุด'), v: T('228M THB · Shell', '228 ล้านบาท · เชลล์') },
        { k: T('Retention', 'อัตราการรักษาลูกค้า'), v: T('100% over 5 yrs', '100% ตลอด 5 ปี') },
        { k: T('Margin growth', 'การเติบโตของกำไร'), v: T('10–20% YoY', '10–20% ทุกปี') },
      ],
      tags: [
        T('key accounts', 'ลูกค้ารายสำคัญ'),
        T('B2B sales', 'การขายแบบ B2B'),
        T('product management', 'การจัดการผลิตภัณฑ์'),
        T('automotive lubricants', 'น้ำมันหล่อลื่นยานยนต์'),
        T('specialty chemicals', 'เคมีภัณฑ์เฉพาะทาง'),
        T('tender & bid', 'การประมูลและการเสนอราคา'),
      ],
    },
    {
      period: T('2016 — 2019', '2559 — 2562'),
      role: T('Key Account Coordinator — Cosmetics', 'ผู้ประสานงานลูกค้ารายสำคัญ — เครื่องสำอาง'),
      org: T('The Sun Chemical Co., Ltd', 'บริษัท เดอะ ซัน เคมีคอล จำกัด'),
      industry: T('Cosmetics ingredients & manufacturing', 'วัตถุดิบและการผลิตเครื่องสำอาง'),
      location: T('Bangkok', 'กรุงเทพฯ'),
      summary: T(
        'Coordinated production timelines, demand forecasting and order fulfilment across cosmetics accounts. Started in 2016 as Import Coordinator before moving onto the key-account side.',
        'ประสานงานไทม์ไลน์การผลิต พยากรณ์ความต้องการ และการจัดส่งออเดอร์ของลูกค้าเครื่องสำอาง เริ่มต้นในปี 2559 ในตำแหน่งผู้ประสานงานนำเข้าก่อนย้ายมาดูแลลูกค้ารายสำคัญ'
      ),
      achievements: [
        T('Improved order-fulfilment accuracy for key cosmetics accounts — reducing delivery errors and client complaints.', 'ปรับปรุงความแม่นยำในการจัดส่งสำหรับลูกค้าเครื่องสำอางรายสำคัญ — ลดข้อผิดพลาดและคำร้องเรียน'),
        T('Identified and converted upselling opportunities each quarter, contributing incremental revenue.', 'ระบุและปิดโอกาสขายต่อยอดในแต่ละไตรมาส เพิ่มรายได้'),
        T('Streamlined ERP-based demand forecasting, reducing inventory overages and lowering holding costs.', 'ปรับปรุงการพยากรณ์ความต้องการบน ERP ลดสินค้าคงคลังเกินและต้นทุนการเก็บรักษา'),
      ],
      responsibilities: [
        T('Applied consultative sales techniques to surface upsell opportunities inside existing cosmetics accounts.', 'ใช้เทคนิคการขายเชิงปรึกษาเพื่อค้นหาโอกาสขายต่อยอดในลูกค้าเครื่องสำอางที่มีอยู่'),
        T('Coordinated production timelines, delivery schedules and procurement for key accounts.', 'ประสานงานไทม์ไลน์การผลิต กำหนดการส่ง และการจัดซื้อสำหรับลูกค้ารายสำคัญ'),
        T('Administered demand forecasting and order planning through SAP/Oracle-based ERP systems.', 'จัดการพยากรณ์ความต้องการและวางแผนออเดอร์ผ่านระบบ ERP บน SAP/Oracle'),
        T('Prepared quotations, purchase orders and client-facing reports; collaborated with R&D, logistics and sales.', 'จัดทำใบเสนอราคา ใบสั่งซื้อ และรายงานสำหรับลูกค้า ทำงานร่วมกับ R&D โลจิสติกส์ และฝ่ายขาย'),
        T('(2016 stint) Managed end-to-end import documentation: customs clearance, regulatory compliance, freight coordination.', '(ช่วงปี 2559) จัดการเอกสารนำเข้าครบวงจร: พิธีการศุลกากร การปฏิบัติตามกฎระเบียบ การประสานการขนส่ง'),
        T('(2016 stint) Supported finance with Letters of Credit and banking correspondence.', '(ช่วงปี 2559) สนับสนุนฝ่ายการเงินด้าน L/C และการติดต่อกับธนาคาร'),
      ],
      stats: [
        { k: T('Tenure', 'ระยะเวลา'), v: T('3 years', '3 ปี') },
        { k: T('Function', 'หน้าที่'), v: T('Cosmetics KA', 'KA เครื่องสำอาง') },
      ],
      tags: [T('cosmetics', 'เครื่องสำอาง'), T('ERP', 'ERP'), T('forecasting', 'การพยากรณ์'), T('import coordination', 'การประสานนำเข้า')],
    },
    {
      period: T('2012 — 2016', '2555 — 2559'),
      role: T('Air Cargo Management Specialist', 'ผู้เชี่ยวชาญการจัดการคาร์โกทางอากาศ'),
      org: T('Lufthansa Services (Thailand) Ltd.', 'บริษัท ลุฟท์ฮันซ่า เซอร์วิสเซส (ประเทศไทย) จำกัด'),
      industry: T('Aviation logistics', 'โลจิสติกส์การบิน'),
      location: T('Suvarnabhumi Airport, Bangkok', 'ท่าอากาศยานสุวรรณภูมิ กรุงเทพฯ'),
      summary: T(
        'Oversaw cargo handling for inbound and outbound shipments at Suvarnabhumi. The discipline of compliance — every shipment, every document, every customs touch.',
        'ดูแลการจัดการคาร์โกทั้งขาเข้าและขาออกที่สุวรรณภูมิ วินัยของการปฏิบัติตามกฎระเบียบ — ทุกการส่ง ทุกเอกสาร ทุกขั้นตอนศุลกากร'
      ),
      achievements: [
        T('Maintained full IATA compliance with zero regulatory incidents across the entire tenure.', 'ปฏิบัติตามมาตรฐาน IATA อย่างสมบูรณ์ ไม่มีเหตุการณ์ผิดกฎตลอดระยะเวลา'),
        T('Acted as primary liaison between Thai Customs, airline ground operations and international freight partners.', 'เป็นผู้ประสานงานหลักระหว่างศุลกากรไทย การปฏิบัติการภาคพื้นของสายการบิน และพันธมิตรขนส่งระหว่างประเทศ'),
      ],
      responsibilities: [
        T('Coordinated cargo handling end-to-end for all inbound and outbound shipments.', 'ประสานงานการจัดการคาร์โกแบบครบวงจรสำหรับทุกการส่งทั้งขาเข้าและขาออก'),
        T('Maintained cargo logs, discrepancy reports and special-cargo handling documentation.', 'จัดทำบันทึกคาร์โก รายงานความผิดพลาด และเอกสารคาร์โกพิเศษ'),
        T('Resolved customs and ground-ops issues in real time at the airport.', 'แก้ไขปัญหาศุลกากรและการปฏิบัติการภาคพื้นแบบเรียลไทม์ที่สนามบิน'),
      ],
      stats: [
        { k: T('Compliance', 'การปฏิบัติตามกฎ'), v: T('0 incidents', '0 เหตุการณ์') },
        { k: T('Tenure', 'ระยะเวลา'), v: T('~4 years', '~4 ปี') },
      ],
      tags: [T('IATA', 'IATA'), T('customs', 'ศุลกากร'), T('air cargo', 'คาร์โกทางอากาศ'), T('compliance', 'การปฏิบัติตามกฎ')],
    },
  ],

  // Numbers worth highlighting
  wins: [
    { figure: '570M', unit: T('THB / year', 'บาท / ปี'), label: T('Combined account portfolio managed', 'มูลค่าพอร์ตลูกค้ารวมที่ดูแล') },
    { figure: '228M', unit: T('THB', 'บาท'), label: T('Shell renewal — single largest contract', 'การต่อสัญญาเชลล์ — สัญญารายเดียวที่ใหญ่ที่สุด') },
    { figure: '100%', unit: '', label: T('Key accounts retained over 5 years', 'รักษาลูกค้ารายสำคัญตลอด 5 ปี') },
    { figure: '10–20%', unit: T('/ yr', '/ ปี'), label: T('Margin growth, year on year', 'การเติบโตของกำไรในแต่ละปี') },
    { figure: '15%', unit: T('down', 'ลดลง'), label: T('Procurement cost reduction', 'การลดต้นทุนจัดซื้อ') },
    { figure: '8+', unit: T('years', 'ปี'), label: T('In B2B sales & key accounts', 'ในวงการขายแบบ B2B และลูกค้ารายสำคัญ') },
  ],

  // Skills grouped
  skillGroups: [
    {
      title: T('Account & Sales', 'งานลูกค้าและการขาย'),
      items: [
        T('Key Account Management', 'การจัดการลูกค้ารายสำคัญ'),
        T('B2B Sales', 'การขายแบบ B2B'),
        T('Strategic Account Planning', 'การวางแผนลูกค้าเชิงกลยุทธ์'),
        T('Pipeline Management', 'การจัดการ Pipeline'),
        T('Revenue Growth', 'การเติบโตของรายได้'),
      ],
    },
    {
      title: T('Commercial', 'งานเชิงพาณิชย์'),
      items: [
        T('Contract Negotiation', 'การเจรจาสัญญา'),
        T('Pricing Strategy', 'กลยุทธ์ราคา'),
        T('Tender Management', 'การจัดการประมูล'),
        T('Bid Evaluation', 'การประเมินข้อเสนอ'),
      ],
    },
    {
      title: T('Product & Supply', 'ผลิตภัณฑ์และซัพพลาย'),
      items: [
        T('SKU Lifecycle', 'วงจรชีวิต SKU'),
        T('Market Analysis', 'การวิเคราะห์ตลาด'),
        T('Competitive Intelligence', 'ข้อมูลคู่แข่ง'),
        T('Supplier Negotiation', 'การเจรจากับซัพพลายเออร์'),
        T('Import Logistics', 'โลจิสติกส์การนำเข้า'),
      ],
    },
    {
      title: T('Tools', 'เครื่องมือ'),
      items: [
        T('Salesforce', 'Salesforce'),
        T('Zoho CRM', 'Zoho CRM'),
        T('SAP', 'SAP'),
        T('Oracle', 'Oracle'),
        T('Excel (advanced)', 'Excel (ขั้นสูง)'),
        T('Notion', 'Notion'),
        T('ChatGPT', 'ChatGPT'),
        T('Claude', 'Claude'),
      ],
    },
    {
      title: T('Languages', 'ภาษา'),
      items: [
        T('Thai — native', 'ไทย — เจ้าของภาษา'),
        T('English — TOEIC 715', 'อังกฤษ — TOEIC 715'),
      ],
    },
  ],

  // Beyond work
  beyondWork: [
    {
      title: T('Way of Life Radio', 'Way of Life Radio'),
      role: T('Co-producer & co-director', 'ผู้ร่วมผลิตและร่วมกำกับ'),
      blurb: T(
        'Programming strategy, scripting, broadcast operations. Where stories find their hour.',
        'วางกลยุทธ์รายการ เขียนบท ดำเนินการออกอากาศ ที่ที่เรื่องราวได้พบกับช่วงเวลาของมัน'
      ),
    },
    {
      title: T('Bethania Charity', 'มูลนิธิเบธาเนีย'),
      role: T('Volunteer teacher', 'ครูอาสาสมัคร'),
      blurb: T(
        'Structured classroom lessons for underprivileged children. Lesson plans matter; showing up matters more.',
        'การสอนในห้องเรียนอย่างเป็นระบบให้เด็กด้อยโอกาส แผนบทเรียนสำคัญ การมาตรงเวลายิ่งสำคัญกว่า'
      ),
    },
    {
      title: T('YWAM', 'YWAM'),
      role: T('Community organiser', 'ผู้จัดงานชุมชน'),
      blurb: T(
        'Co-organised outreach programmes delivering essential services to communities that need them.',
        'ร่วมจัดโครงการเข้าถึงชุมชนเพื่อมอบบริการพื้นฐานที่จำเป็นให้แก่ชุมชนที่ต้องการ'
      ),
    },
  ],

  values: [
    {
      title: T('Long horizons', 'มองยาว'),
      body: T(
        'A five-year contract is a five-year relationship. Sell like you mean to be there in year four.',
        'สัญญาห้าปีคือความสัมพันธ์ห้าปี ขายเหมือนคุณตั้งใจจะอยู่ที่นั่นในปีที่สี่'
      ),
    },
    {
      title: T('Bring the spreadsheet, leave the script', 'เอาตัวเลขมา อย่าเอาบทพูดมา'),
      body: T(
        'Numbers earn the meeting. Listening earns the renewal.',
        'ตัวเลขทำให้คุณได้นัด การฟังทำให้คุณได้ต่อสัญญา'
      ),
    },
    {
      title: T('Quietly competitive', 'แข่งอย่างเงียบๆ'),
      body: T(
        'I do not need to be the loudest in the room. I do need to be the one who got the work done.',
        'ผมไม่จำเป็นต้องเสียงดังที่สุดในห้อง แต่ผมจำเป็นต้องเป็นคนที่ทำงานเสร็จ'
      ),
    },
  ],

  education: [
    {
      degree: T('Bachelor — Air Cargo Management', 'ปริญญาตรี — การจัดการคาร์โกทางอากาศ'),
      org: T('Civil Aviation Training Center (CATC)', 'ศูนย์ฝึกการบินพลเรือน (CATC)'),
      year: T('Dec 2012', 'ธ.ค. 2555'),
    },
    {
      degree: T('High School Diploma — Art & Calculation', 'มัธยมศึกษาตอนปลาย — ศิลป์-คำนวณ'),
      org: T('La Salle College Thailand', 'โรงเรียนลาซาล กรุงเทพฯ'),
      year: T('Dec 2008', 'ธ.ค. 2551'),
    },
  ],

  certs: [
    T('Problem Solving Skills · 2023', 'ทักษะการแก้ปัญหา · 2566'),
    T('Learning How to Learn · Coursera, deeplearning.ai · 2023', 'Learning How to Learn · Coursera, deeplearning.ai · 2566'),
    T('ChatGPT for Work & Life · 2024', 'ChatGPT for Work & Life · 2567'),
  ],
};

window.ME = ME;
