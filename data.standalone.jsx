// Shared CV data for Issari Mothanaprakun's personal page.
// Single source of truth — both variations consume this.

const ME = {
  name: 'Issari Mothanaprakun',
  nickname: 'Issari',
  location: 'Bangkok, Thailand',
  email: 'issari.mah@gmail.com',
  phone: '+66 081-207-5798',
  linkedin: 'linkedin.com/in/issarim',
  availability: 'Immediately Available',

  // Rotating headlines — variable & interesting per the user's request.
  headlines: [
    'Key Account Manager.',
    'Stewards 570M THB in trust.',
    'Renewed Shell — five years running.',
    'Co-producer of a radio show.',
    'Walks with Psalm 23.',
    'Volunteer teacher.',
    'Curious about what AI changes next.',
  ],

  // Personal — life beyond and beneath work.
  personal: {
    hobbies: [
      {
        title: 'Reading',
        blurb: 'I read to upgrade my knowledge and skill, not just to pass the time. Long-form non-fiction mostly — the kind that compounds.',
        tag: 'A book a fortnight',
      },
      {
        title: 'Playing piano',
        blurb: 'Self-taught, slow learner, happy student. The piano does not negotiate; it just waits for the next note.',
        tag: 'A patient practice',
      },
      {
        title: 'Following AI',
        blurb: 'Reading papers, trying tools, thinking about what changes for sales, for teachers, for anyone who writes for a living.',
        tag: 'Ongoing',
      },
    ],
    faith: {
      label: 'Faith',
      reference: 'Christian · Nexus East',
      intro: 'I am a Christian, and I belong to Nexus East campus. A few lines I keep close, and return to when the week has been a long one:',
      lines: [
        'The Lord is my shepherd; I shall not want.',
        'He maketh me to lie down in green pastures:',
        'he leadeth me beside the still waters.',
        'He restoreth my soul.',
      ],
      reference1: 'Psalm 23',
      secondVerse: {
        label: 'And one more I keep close',
        body: 'A favourite passage that reminds me, plainly, that God loves me very much.',
      },
      practice: {
        label: 'Seeker',
        body: 'Twice a month on Thursdays I help lead "Seeker" — a small Bible-discussion group originally for Christians who can\u2019t make it to church on Sunday. We welcome those who are still asking, too. We worship, we pray, we share.',
        photo: (typeof window !== 'undefined' && window.__resources && window.__resources.seeker) || 'assets/seeker.jpg',
      },
      shapesWork:
        'My faith shapes how I work. I try to do everything at the best I can, so people might see that the steadiness comes from somewhere — that I can carry the long days, the awkward calls, even the bad emotional ones, because God is in my life.',
      note: 'Faith is the quiet undercurrent of the rest — the radio show, the classroom, the way I try to keep my word.',
    },
  },

  // Way of Life Radio — "Craft your health"
  radio: {
    show: 'Craft your health',
    role: 'Co-producer & co-director',
    platform: 'YouTube · Way of Life Radio',
    cadence: 'Weekly',
    episodes: 2,
    launched: '2026',
    blurb:
      'A new weekly show about crafting your own health — small, deliberate practices that compound over time. We just launched; two episodes are out and we publish a new one each week.',
    topics: ['Daily habits', 'Body & breath', 'Mind & rest', 'Faith & wellbeing'],
  },

  // How I sell — a four-step method, plain and earned.
  method: {
    headline: 'Find the real need. Match it precisely. Earn the next contract.',
    intro:
      'Eight years has taught me one thing: the win is rarely about the price sheet. It is about being the supplier who actually understood what the customer was trying to do.',
    steps: [
      {
        n: '01',
        title: 'Listen first',
        body: 'Before I propose anything, I want to know what the customer is really trying to solve — the technical brief is half the picture; the commercial pressure, the internal politics, the timeline they cannot say out loud, that is the other half.',
      },
      {
        n: '02',
        title: 'Match precisely',
        body: 'I match the customer’s real requirement to the right product, the right specification, the right packaging, the right service level — not the highest-margin SKU on the shelf. Precision earns trust faster than discounts do.',
      },
      {
        n: '03',
        title: 'Negotiate honestly',
        body: 'I bring the spreadsheet. I show the trade-offs. I do not promise what supply cannot deliver. The contract that gets signed without surprises is the contract that renews.',
      },
      {
        n: '04',
        title: 'Stay in the relationship',
        body: 'After the signature, I am the one fielding the awkward call, fixing the late shipment, walking the technical team through the spec change. Five-year contracts are five-year relationships — that is where the margin actually compounds.',
      },
    ],
  },

  oneLiner:
    'Eight years turning conversations into contracts — and contracts into long, quiet partnerships.',

  // CV download — resolved at runtime from window.__resources when bundled standalone.
  cvFile: (typeof window !== 'undefined' && window.__resources && window.__resources.cv) || 'assets/Issari_CV.pdf',
  cvFilename: 'Issari_Mothanaprakun_CV.pdf',

  // Bio in Thai (parallel to oneLiner / story for Thai-speaking recruiters).
  bioThai: {
    label: 'แนะนำตัว',
    sublabel: 'A short bio · in Thai',
    name: 'อิสรี โมทนาพระคุณ',
    role: 'ผู้จัดการลูกค้ารายสำคัญ · ผู้จัดการฝ่ายขายและผลิตภัณฑ์',
    paragraphs: [
      'ผมมีประสบการณ์การขายแบบ B2B กว่า 8 ปีในอุตสาหกรรมน้ำมันหล่อลื่นยานยนต์และเคมีภัณฑ์เฉพาะทาง ดูแลลูกค้ารายสำคัญที่มีมูลค่ารวมกว่า 570 ล้านบาทต่อปี ได้แก่ ปตท. เชลล์ บางจาก และพรีเมียร์',
      'ผมเชื่อในการสร้างความสัมพันธ์ระยะยาวกับลูกค้า และในการจับคู่ความต้องการที่แท้จริงของลูกค้ากับผลิตภัณฑ์และบริการที่เหมาะสมที่สุด',
      'ปัจจุบันพร้อมเริ่มงานทันที สื่อสารภาษาไทย (เจ้าของภาษา) และอังกฤษ (ระดับธุรกิจ TOEIC 715)',
    ],
  },

  // Long-form intro for the editorial variation.
  story: [
    'I sell trust. The chemicals and lubricants are real, the SKUs are real, but what travels back and forth across the table for two, three, five years at a time is trust — that the price is fair, the supply will land on time, the technical spec actually fits the use case.',
    'My portfolio at Caldic ran north of 570 million baht a year. PTT, Shell, Bangchak, Premier. Five years, zero contracts lost. The Shell renewal — 228 million on its own — went through three rounds of tender before I got the signature.',
    'I left in late 2024 to do other things for a while. Co-produce a radio show. Teach kids who need a teacher. Help a charity organise outreach. Read more. I have not stopped being a salesperson; I have just stopped pretending sales is the only thing.',
  ],

  // Career timeline — most recent first. Each role has a short summary,
  // achievements (bullets), responsibilities (bullets), and a stat row.
  timeline: [
    {
      period: '2024 — Now',
      role: 'Independent activities · Career break',
      org: 'Self-directed',
      industry: 'Media · Education · Community',
      location: 'Bangkok',
      summary:
        'A deliberate pause to do work that does not fit on a P&L. Three commitments in parallel — radio, teaching, outreach — plus deeper reading on AI and the craft of selling.',
      achievements: [
        'Co-produced and co-directed weekly radio programming at Way of Life Radio.',
        'Delivered structured classroom lessons for underprivileged children at Bethania Charity.',
        'Co-organised community outreach programmes with YWAM, focused on essential services.',
      ],
      responsibilities: [
        'Programme strategy, scripting and broadcast operations for Way of Life Radio.',
        'Lesson planning, classroom delivery and progress tracking for Bethania students.',
        'Volunteer coordination, logistics and on-the-ground support for YWAM outreach.',
      ],
      stats: [
        { k: 'Radio shows', v: 'Weekly cadence' },
        { k: 'Volunteer hours', v: 'Ongoing' },
      ],
      tags: ['radio production', 'teaching', 'community outreach'],
    },
    {
      period: '2019 — 2024',
      role: 'Key Account Manager · Sales Manager · Product Manager',
      org: 'Caldic (Thailand) Co., Ltd',
      industry: 'Specialty chemicals & ingredients distribution (Global)',
      location: 'Bangkok',
      summary:
        'A combined strategic role spanning Key Accounts, Sales and Product Management. Full ownership of high-value automotive accounts — from contract negotiation to SKU launch to supplier renegotiation.',
      achievements: [
        'Retained 100% of key accounts (PTT, Shell, Bangchak, Premier) across a 5-year tenure with zero contract loss.',
        'Grew annual account margin from baseline to over 100M THB/year — a consistent 10–20% YoY improvement.',
        'Secured the largest single contract renewal: Shell at 228M THB/year, through a competitive multi-round tender.',
        'Introduced new SKUs to replace low-performing lines within 12 months, contributing incremental margin.',
        'Reduced raw-material and packaging procurement costs by up to 15% through competitive sourcing and supplier renegotiation.',
        'Exceeded annual revenue targets every year, 2019 through 2024.',
      ],
      responsibilities: [
        'Managed an automotive portfolio with combined annual turnover above 570M THB: PTT (4.5M), Bangchak (2.5M), Shell (228M), Premier (336M).',
        'Built and executed annual strategic account plans; presented quarterly performance reviews to senior management.',
        'Led end-to-end tender management and bid evaluation for multi-year supply contracts; negotiated commercial terms directly with procurement at major energy conglomerates.',
        'Designed pricing strategies delivering 10–20% net benefit improvement while staying competitively positioned.',
        'Implemented structured account-review processes that surfaced 5–10% additional margin per account through up- and cross-sell.',
        'Coordinated NPD for new brake-fluid and coolant SKUs launched with PTT, Shell and Bangchak — defined product grades and specifications to fit each partner\u2019s technical requirements.',
        'Coordinated packaging development (bottle, carton, label) with external suppliers and customer brand teams.',
        'Owned SKU lifecycle: market trends, competitive intelligence, portfolio adjustments.',
        'Oversaw raw-material and packaging procurement: sourcing, supplier qualification, benchmarking, contract terms, import logistics.',
        'Managed sales pipeline, forecasting and CRM reporting in Salesforce and Zoho CRM.',
      ],
      stats: [
        { k: 'Portfolio', v: '570M THB / yr' },
        { k: 'Largest renewal', v: '228M THB · Shell' },
        { k: 'Retention', v: '100% over 5 yrs' },
        { k: 'Margin growth', v: '10–20% YoY' },
      ],
      tags: ['key accounts', 'B2B sales', 'product management', 'automotive lubricants', 'specialty chemicals', 'tender & bid'],
    },
    {
      period: '2016 — 2019',
      role: 'Key Account Coordinator — Cosmetics',
      org: 'The Sun Chemical Co., Ltd',
      industry: 'Cosmetics ingredients & manufacturing',
      location: 'Bangkok',
      summary:
        'Coordinated production timelines, demand forecasting and order fulfilment across cosmetics accounts. Started in 2016 as Import Coordinator before moving onto the key-account side.',
      achievements: [
        'Improved order-fulfilment accuracy for key cosmetics accounts — reducing delivery errors and client complaints.',
        'Identified and converted upselling opportunities each quarter, contributing incremental revenue.',
        'Streamlined ERP-based demand forecasting, reducing inventory overages and lowering holding costs.',
      ],
      responsibilities: [
        'Applied consultative sales techniques to surface upsell opportunities inside existing cosmetics accounts.',
        'Coordinated production timelines, delivery schedules and procurement for key accounts.',
        'Administered demand forecasting and order planning through SAP/Oracle-based ERP systems.',
        'Prepared quotations, purchase orders and client-facing reports; collaborated with R&D, logistics and sales.',
        '(2016 stint) Managed end-to-end import documentation: customs clearance, regulatory compliance, freight coordination.',
        '(2016 stint) Supported finance with Letters of Credit and banking correspondence.',
      ],
      stats: [
        { k: 'Tenure', v: '3 years' },
        { k: 'Function', v: 'Cosmetics KA' },
      ],
      tags: ['cosmetics', 'ERP', 'forecasting', 'import coordination'],
    },
    {
      period: '2012 — 2016',
      role: 'Air Cargo Management Specialist',
      org: 'Lufthansa Services (Thailand) Ltd.',
      industry: 'Aviation logistics',
      location: 'Suvarnabhumi Airport, Bangkok',
      summary:
        'Oversaw cargo handling for inbound and outbound shipments at Suvarnabhumi. The discipline of compliance — every shipment, every document, every customs touch.',
      achievements: [
        'Maintained full IATA compliance with zero regulatory incidents across the entire tenure.',
        'Acted as primary liaison between Thai Customs, airline ground operations and international freight partners.',
      ],
      responsibilities: [
        'Coordinated cargo handling end-to-end for all inbound and outbound shipments.',
        'Maintained cargo logs, discrepancy reports and special-cargo handling documentation.',
        'Resolved customs and ground-ops issues in real time at the airport.',
      ],
      stats: [
        { k: 'Compliance', v: '0 incidents' },
        { k: 'Tenure', v: '~4 years' },
      ],
      tags: ['IATA', 'customs', 'air cargo', 'compliance'],
    },
  ],

  // Numbers worth highlighting.
  wins: [
    { figure: '570M', unit: 'THB / year', label: 'Combined account portfolio managed' },
    { figure: '228M', unit: 'THB', label: 'Shell renewal — single largest contract' },
    { figure: '100%', unit: '', label: 'Key accounts retained over 5 years' },
    { figure: '10–20%', unit: '/ yr', label: 'Margin growth, year on year' },
    { figure: '15%', unit: 'down', label: 'Procurement cost reduction' },
    { figure: '8+', unit: 'years', label: 'In B2B sales & key accounts' },
  ],

  // Skills grouped.
  skillGroups: [
    {
      title: 'Account & Sales',
      items: ['Key Account Management', 'B2B Sales', 'Strategic Account Planning', 'Pipeline Management', 'Revenue Growth'],
    },
    {
      title: 'Commercial',
      items: ['Contract Negotiation', 'Pricing Strategy', 'Tender Management', 'Bid Evaluation'],
    },
    {
      title: 'Product & Supply',
      items: ['SKU Lifecycle', 'Market Analysis', 'Competitive Intelligence', 'Supplier Negotiation', 'Import Logistics'],
    },
    {
      title: 'Tools',
      items: ['Salesforce', 'Zoho CRM', 'SAP', 'Oracle', 'Excel (advanced)', 'Notion', 'ChatGPT', 'Claude'],
    },
    {
      title: 'Languages',
      items: ['Thai — native', 'English — TOEIC 715'],
    },
  ],

  // The other side — life beyond the spreadsheet.
  beyondWork: [
    {
      title: 'Way of Life Radio',
      role: 'Co-producer & co-director',
      blurb: 'Programming strategy, scripting, broadcast operations. Where stories find their hour.',
    },
    {
      title: 'Bethania Charity',
      role: 'Volunteer teacher',
      blurb: 'Structured classroom lessons for underprivileged children. Lesson plans matter; showing up matters more.',
    },
    {
      title: 'YWAM',
      role: 'Community organiser',
      blurb: 'Co-organised outreach programmes delivering essential services to communities that need them.',
    },
  ],

  values: [
    {
      title: 'Long horizons',
      body: 'A five-year contract is a five-year relationship. Sell like you mean to be there in year four.',
    },
    {
      title: 'Bring the spreadsheet, leave the script',
      body: 'Numbers earn the meeting. Listening earns the renewal.',
    },
    {
      title: 'Quietly competitive',
      body: 'I do not need to be the loudest in the room. I do need to be the one who got the work done.',
    },
  ],

  education: [
    {
      degree: 'Bachelor — Air Cargo Management',
      org: 'Civil Aviation Training Center (CATC)',
      year: 'Dec 2012',
    },
    {
      degree: 'High School Diploma — Art & Calculation',
      org: 'La Salle College Thailand',
      year: 'Dec 2008',
    },
  ],

  certs: [
    'Problem Solving Skills · 2023',
    'Learning How to Learn · Coursera, deeplearning.ai · 2023',
    'ChatGPT for Work & Life · 2024',
  ],
};

window.ME = ME;
