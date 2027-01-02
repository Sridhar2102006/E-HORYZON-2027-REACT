/* Centralized event catalog for E-HORYZON 2K27 event detail & registration pages */
export const EHORYZON_EVENTS = {
  // ── FABEX (5 Technical Events) ─────────────────────────────────────────────
  'mech-arena': {
    id: 'mech-arena',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'Mech Arena',
    tagline: 'Design Conclave — Competitive, hands-on CAD modeling & fabrication challenge.',
    paragraphs: [
      'Design Conclave — Competitive, hands-on CAD modeling event testing speed, creativity, technical accuracy, and practical design thinking.',
      'Progress through rapid concept modeling to detailed design planning and real-world fabrication simulating industry-style product development.',
      'Work under time constraints and problem-based challenges converting ideas into functional designs using CAD tools.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 2,
    intraOnly: false,
    coordinators: [
      // Add `photo: 'assets/coordinators/name.jpg'` when coordinator portraits are ready
      { name: 'RITHESH V K', phone: '+916381695612', photo: '' },
      { name: 'HARIRAM R', phone: '+919750134721', photo: '' }
    ],
    guidelines: [
      'Team size: Individual or up to 2 members per team.',
      'Participants must bring valid college ID cards for verification.',
      'CAD software environment and problem statements will be provided on-site.',
      'Judging criteria: geometric accuracy, design feasibility, speed and innovation.',
      'Official 2027 round timings and software versions will be confirmed prior to the event.'
    ],
    rulebook: {
      heading: 'Design Conclave — Mech Arena',
      intro: [
        'Design Conclave is a competitive, hands-on CAD modeling event designed to evaluate participants’ <strong>speed, creativity, technical accuracy, and practical design thinking</strong>. The event progresses from rapid concept modeling to detailed design planning and finally to real-world fabrication, closely simulating an industry-style product development workflow.',
        'Participants will work under time constraints and problem-based challenges that test their ability to convert ideas into functional designs using CAD tools and physical fabrication techniques.'
      ],
      phases: [
        {
          title: 'Phase 1 — Round 1: Speed Modelling',
          bullets: [
            'Participants are required to create a <strong>3D CAD model</strong> within a limited time using <strong>any standard CAD modelling software</strong>.',
            'This round focuses on <strong>speed, modelling accuracy, and basic 3D design proficiency</strong>.'
          ]
        },
        {
          title: 'Phase 2 — Round 2: Detailed Design & Fabrication',
          bullets: [
            'Shortlisted teams advance to convert their concept into a detailed assembly with practical tolerances and fabrication readiness.',
            'Evaluators will assess manufacturability, engineering logic and final presentation.'
          ]
        }
      ],
      rules: [
        'Team size: Individual or up to 2 members per team.',
        'Valid college ID cards are mandatory at the registration desk.',
        'Pre-built models or external templates are strictly prohibited.',
        'Judges’ decisions on scoring and shortlisting are final.'
      ],
      judging: [
        'Geometric accuracy & dimensional adherence (35%)',
        'Design thinking & practical feasibility (30%)',
        'Speed & workflow efficiency (20%)',
        'Presentation & fabrication clarity (15%)'
      ]
    }
  },
  'electrical-odyssey': {
    id: 'electrical-odyssey',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'Electrical Odyssey',
    tagline: 'Circuit design, smart power systems and rapid fault-diagnosis challenge.',
    paragraphs: [
      'Electrical Odyssey puts teams through real-world circuit analysis, sustainable power concepts and hands-on electrical problem-solving.',
      'Navigate multi-stage rounds covering component identification, schematic debugging, energy efficiency and practical circuit assembly.',
      'Built for speed, analytical clarity and safe engineering execution under competitive time pressure.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 2,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 1 to 2 members per team.',
      'All standard lab components and multimeters will be provided at the venue.',
      'Follow all lab safety protocols during live circuit testing rounds.',
      'Judging criteria: circuit correctness, optimization and troubleshooting speed.'
    ]
  },
  'prompt-war': {
    id: 'prompt-war',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'PROMPT WAR',
    tagline: 'AI Prompt Engineering Competition — Image Replication & One-Prompt UI/UX Challenge.',
    paragraphs: [
      'A technical competition assessing creativity, prompt engineering, visual observation and problem-solving through AI-assisted image generation and user interface design.',
      'Round 1 – Image Replication Challenge (10 minutes): Two AI-generated reference images are displayed simultaneously. Recreate both using up to 5 prompts per image (10 per team) with free-tier AI tools and a maximum of 2 accounts per team.',
      'Round 2 – One-Prompt UI/UX Challenge (20 minutes): Shortlisted teams generate a UI/UX design from an on-the-spot problem statement using a single prompt in a free-tier AI tool (no working app or backend required).'
    ],
    date: 'Full Day · 2027 Date TBA',
    venue: 'Designated Event Hall / Computer Laboratory',
    fee: 100,
    minTeam: 2,
    maxTeam: 3,
    intraOnly: true,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 2 to 3 members per team; team participation only (Intra-College).',
      'Registration fee: ₹100 per participant · Prize Pool: ₹10,000 (First: ₹5,000; Second: ₹3,000; Third: ₹2,000).',
      'Round 1 (10 mins): Recreate 2 AI-generated reference images using up to 5 prompts per image (10 per team) on free-tier AI tools (max 2 accounts/team).',
      'Round 2 (20 mins): Generate a UI/UX design from an on-the-spot problem statement using a single prompt in a free-tier AI tool.',
      'Write prompts during the event; direct reference-image uploads are prohibited. Retain prompt and generation histories.',
      'No follow-up prompts, regeneration or manual editing in Round 2. Paid features or excess prompts result in disqualification. Jury decisions are final.'
    ]
  },
  'webify': {
    id: 'webify',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'Webify',
    tagline: 'Website Development World — Modern UI/UX craft and responsive web engineering.',
    paragraphs: [
      'Webify challenges front-end builders and UI/UX designers to transform a live problem brief into a responsive, production-grade web experience.',
      'Combine clean semantic markup, modern visual hierarchy, accessibility and smooth interactivity under realistic sprint constraints.',
      'Stand out with thoughtful user flows, crisp typography and bug-free execution across desktop and mobile viewports.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 2,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 1 to 2 members per team.',
      'Bring your own laptop or use the designated lab workstations as announced.',
      'Responsive design across mobile and desktop screens is mandatory.',
      'Judging criteria: UI/UX aesthetics, code quality, responsiveness and feature completeness.'
    ]
  },
  'buildscape': {
    id: 'buildscape',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'Buildscape',
    tagline: 'Civil engineering, structural thinking and sustainable infrastructure design.',
    paragraphs: [
      'Buildscape invites aspiring civil engineers and spatial thinkers to tackle practical structural, planning and sustainability challenges.',
      'Apply core mechanics, load-bearing intuition and smart urban layout principles to create resilient structural concepts.',
      'Test your design against real constraints including material limits, stability and cost-effectiveness.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 3,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 1 to 3 members per team.',
      'Model-making materials or CAD briefs will be supplied at the venue.',
      'Designs will be evaluated on structural stability, aesthetics and material efficiency.',
      'Official 2027 problem statement and testing criteria will be shared on event day.'
    ]
  },

  // ── TECHNOPRENEUR (5 Entrepreneurship Events) ──────────────────────────────
  'ipl-auction': {
    id: 'ipl-auction',
    category: 'Technopreneur · Strategy',
    backUrl: '/technopreneur',
    backLabel: 'Technopreneur',
    title: 'IPL Auction',
    tagline: 'Mastermind franchise bidding, squad valuation and capital strategy.',
    paragraphs: [
      'IPL Auction (Mastermind) blends cricket intelligence with capital allocation, negotiation and live bidding psychology.',
      'Manage a fixed virtual purse across high-stakes auction rounds to assemble the most balanced, high-impact playing XI.',
      'Outthink rival franchises with smart player valuations, retention calls and tactical budget discipline.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 3,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 2 to 3 members per franchise.',
      'A preliminary quiz round may shortlist teams for the live mega auction.',
      'Teams must meet minimum squad composition rules within the allotted purse.',
      'Judging criteria: squad balance, value-for-money picks and tactical depth.'
    ]
  },
  'stocks-and-shares': {
    id: 'stocks-and-shares',
    category: 'Technopreneur · Finance',
    backUrl: '/technopreneur',
    backLabel: 'Technopreneur',
    title: 'Stocks and Shares',
    tagline: 'Simulated equity trading, market news analysis and portfolio management.',
    paragraphs: [
      'Stocks and Shares immerses participants in a fast-paced simulated stock exchange where every headline moves the market.',
      'Analyze company fundamentals, read bull and bear momentum, hedge risk and execute timely buy/sell orders.',
      'The team or trader with the highest net portfolio value and sharpest risk-adjusted strategy takes the crown.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 2,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 1 to 2 members per team.',
      'Virtual trading capital and market ticker rules will be briefed before round 1.',
      'Market news bulletins will be released periodically during trading windows.',
      'Ranked by final portfolio valuation and compliance with trading limits.'
    ]
  },
  'master-chef-mania': {
    id: 'master-chef-mania',
    category: 'FabEX · Culinary',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'Master Chef Mania',
    tagline: 'Culinary creativity, food branding and micro-enterprise pitching.',
    paragraphs: [
      'Master Chef Mania pairs hands-on culinary craft with the entrepreneurial mindset needed to launch a standout food brand.',
      'Prepare an innovative dish under time and ingredient constraints while factoring in costing, hygiene, plating and customer appeal.',
      'Pitch your dish concept, pricing and target market to the judges like a true foodpreneur.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 2,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 1 to 2 members per team.',
      'Detailed ingredient rules (flame/no-flame) will be announced with the 2027 circular.',
      'Strict hygiene and workspace cleanliness must be maintained throughout.',
      'Judging criteria: taste, presentation, cost efficiency and brand pitch.'
    ]
  },
  'b-plan': {
    id: 'b-plan',
    category: 'Technopreneur · Venture Pitch',
    backUrl: '/technopreneur',
    backLabel: 'Technopreneur',
    title: 'B-Plan',
    tagline: 'Idea, research, structure, funding and launch — pitch your startup blueprint.',
    paragraphs: [
      'B-Plan challenges aspiring founders to transform an original concept into a structured, investor-ready business plan.',
      'Articulate the problem statement, customer validation, revenue model, competitive moat, financial projections and go-to-market roadmap.',
      'Defend your venture strategy during live Q&A with mentors, entrepreneurs and industry evaluators.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 3,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Team size: 1 to 3 members per team.',
      'Bring your pitch deck in PDF/PPTX format on a USB drive and cloud backup.',
      'Standard pitch duration and Q&A split will be confirmed before the event.',
      'Judging criteria: market viability, innovation, financial clarity and pitch delivery.'
    ]
  },
  'frame-360': {
    id: 'frame-360',
    category: 'Technopreneur · Reel Making',
    backUrl: '/technopreneur',
    backLabel: 'Technopreneur',
    title: 'FRAME 360',
    tagline: 'Online non-technical reel-making competition featuring E-HORYZON, KEC & IIC.',
    paragraphs: [
      'FRAME 360 is an online, non-technical reel-making competition. Participants can take part individually or in teams of up to three members, creating Instagram reels featuring E-HORYZON, Kongu Engineering College and the Institution’s Innovation Council (IIC).',
      'Each participant or team must publish a minimum of two reels (no maximum limit) — at least one reel before E-HORYZON begins introducing the event, and additional reels capturing activities, highlights, campus atmosphere and memorable moments.',
      'All reels must be posted in collaboration with the official E-HORYZON Instagram page. Total prize pool: ₹4,500 (First: ₹2,000 · Second: ₹1,500 · Third: ₹1,000).'
    ],
    date: '2027 · Pre-Event & Fest Days',
    venue: 'Online · Instagram',
    fee: 300,
    feeType: 'team',
    prizePool: '₹4,500',
    maxTeam: 3,
    intraOnly: true,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Participation & Team Size: Intra-college (KEC) only — individual or teams of 1 to 3 members.',
      'Minimum 2 Reels: Post at least 1 reel before E-HORYZON begins and more during the event (no maximum limit).',
      'Instagram Collaboration: All reels must be published in collaboration with the official E-HORYZON Instagram page.',
      'Prize Pool (₹4,500): First Prize ₹2,000 · Second Prize ₹1,500 · Third Prize ₹1,000.',
      'Judging Criteria: Likes and comments, creativity, content quality, presentation and effort.'
    ],
    rulebook: {
      heading: 'FRAME 360 — Reel-Making Competition',
      intro: [
        'FRAME 360 is an online, non-technical reel-making competition for Kongu Engineering College students. Participants can compete individually or in teams of up to 3 members, creating Instagram reels featuring <strong>E-HORYZON</strong>, <strong>Kongu Engineering College</strong> and the <strong>Institution’s Innovation Council (IIC)</strong>.',
        'The event is conducted entirely online through Instagram using personal smartphones and internet connectivity.'
      ],
      phases: [
        {
          title: 'Pre-Event Reel (Minimum 1 Reel)',
          bullets: [
            'At least one reel must be published <strong>before the commencement of E-HORYZON</strong>, introducing the event.',
            'All reels must be posted in <strong>collaboration with the official E-HORYZON Instagram page</strong>.'
          ]
        },
        {
          title: 'During-Event Reels (Additional Reels)',
          bullets: [
            'Participants must publish a <strong>minimum of two reels in total</strong>, with <strong>no maximum limit</strong>.',
            'Additional reels should showcase E-HORYZON activities, highlights, campus atmosphere and memorable moments.'
          ]
        }
      ],
      rules: [
        'Participation Type: Intra-college (Kongu Engineering College students only).',
        'Team Size: Minimum 1 member, Maximum 3 members.',
        'Registration Fee: ₹300 per team.',
        'All reels must be posted in collaboration with the official E-HORYZON Instagram page.',
        'Total Prize Pool: ₹4,500 — First Prize: ₹2,000 · Second Prize: ₹1,500 · Third Prize: ₹1,000.'
      ],
      judging: [
        'Audience engagement (likes and comments)',
        'Creativity & originality',
        'Content quality & visual presentation',
        'Overall effort put into making the reels'
      ]
    }
  },

  // ── WORKSHOPS (5 Workshops) ────────────────────────────────────────────────
  'product-market-fit': {
    id: 'product-market-fit',
    category: 'Workshops · Founder Track',
    backUrl: '/workshops',
    backLabel: 'Workshops',
    title: 'Product-Market Fit',
    tagline: 'Hands-on workshop on customer discovery, MVP testing and demand validation.',
    paragraphs: [
      'Discover how successful startups bridge the gap between an exciting idea and a product that customers genuinely need and pay for.',
      'Walk through structured customer interviews, value proposition mapping, rapid MVP experiments and retention signals.',
      'Ideal for student builders preparing for Pitch For Tomorrow, B-Plan or early-stage product launches.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 1,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Individual workshop seat registration.',
      'Participants will receive practical frameworks and worksheets during the session.',
      'Participation certificates will be issued to attendees.',
      'Resource person and exact hall timing will be announced in the 2027 schedule.'
    ]
  },
  'business-market-fit': {
    id: 'business-market-fit',
    category: 'Workshops · Founder Track',
    backUrl: '/workshops',
    backLabel: 'Workshops',
    title: 'Business Market Fit',
    tagline: 'Build repeatable revenue engines, pricing models and go-to-market strategy.',
    paragraphs: [
      'A great product still needs a viable business model. Learn how to align pricing, acquisition channels and unit economics with real market dynamics.',
      'Explore B2B vs B2C distribution, customer acquisition cost, lifetime value and scalable revenue architecture.',
      'Leave with a clear canvas to stress-test any student venture or startup idea.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 1,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Individual workshop seat registration.',
      'Bring a notebook or laptop to work through the live business model canvas exercise.',
      'Participation certificates will be provided upon session completion.',
      'Exact venue and speaker details will be confirmed prior to the event.'
    ]
  },
  'rising-capital': {
    id: 'rising-capital',
    category: 'Workshops · Founder Track',
    backUrl: '/workshops',
    backLabel: 'Workshops',
    title: 'Rising Capital and Finance Management',
    tagline: 'Fundraising stages, equity basics, grants and smart startup financial discipline.',
    paragraphs: [
      'Demystify how early-stage startups raise capital — from bootstrapping and government grants to angel rounds and venture capital.',
      'Learn practical cash-flow planning, burn-rate tracking, cap-table fundamentals and what investors actually look for in a pitch.',
      'Equips student founders to manage money wisely before and after raising funds.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 1,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Individual workshop seat registration.',
      'No prior finance background required — concepts are taught from first principles.',
      'Includes Q&A with finance and startup mentors.',
      'Session hall and 2027 timings will be announced shortly.'
    ]
  },
  'ipr-management': {
    id: 'ipr-management',
    category: 'Workshops · Founder Track',
    backUrl: '/workshops',
    backLabel: 'Workshops',
    title: 'IPR & IP Management',
    tagline: 'Patents, copyrights, trademarks and protecting your innovations.',
    paragraphs: [
      'Understand how Intellectual Property Rights protect inventions, software, designs and brand identities from day one.',
      'Learn prior-art search basics, patent filing workflows, copyright vs trademark scope and how to turn IP into a strategic startup moat.',
      'Essential for engineering innovators, researchers and student founders.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 1,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Individual workshop seat registration.',
      'Covers real case studies on patents, trademarks and copyright protection.',
      'Certificates will be issued to registered participants.',
      'Official 2027 speaker and venue details are TBA.'
    ]
  },
  'startup-legal': {
    id: 'startup-legal',
    category: 'Workshops · Founder Track',
    backUrl: '/workshops',
    backLabel: 'Workshops',
    title: 'Startup Legal & Ethical Steps',
    tagline: 'Entity registration, co-founder agreements, compliance and ethical leadership.',
    paragraphs: [
      'Navigate the essential legal foundations every startup team needs before incorporating and signing customers.',
      'Covers entity types, co-founder equity agreements, NDAs, basic regulatory compliance and building an ethical company culture.',
      'Designed to help young teams avoid costly early-stage legal mistakes.'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 1,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Individual workshop seat registration.',
      'Interactive Q&A covering student startup incorporation and compliance.',
      'Participation certificates will be provided.',
      'Official 2027 dates and hall details will be announced soon.'
    ]
  },

  // ── TALENTIA (Cultural Fest · Intra College Only) ───────────────────────────
  'talentia': {
    id: 'talentia',
    category: 'Cultural Fest · Intra College Only',
    backUrl: '/#events',
    backLabel: 'Arenas',
    title: 'TALENTIA – Cultural Fest',
    tagline: 'Competitive and showcase-based performances in Singing, Dance and Open Talent.',
    paragraphs: [
      'TALENTIA – Cultural Fest is a cultural celebration featuring competitive and showcase-based performances in singing, dance and other talents, encouraging student participation, creativity and artistic expression.',
      'Day 1 – Singing (Solo, Duet, Group) · Day 2 – Dance (Solo, Duo, Group) · Day 3 – Open Talent Showcase (Individual, Team for instrumental, bands, beatboxing, mimicry and creative stage performances, subject to sufficient registrations).',
      'Intra-college participation exclusively for KEC students at Maharaja Auditorium, KEC (Open-Air Stage / Indoor Stage subject to availability and approval).'
    ],
    date: 'Flexible · 2027 Dates TBA',
    venue: 'Maharaja Auditorium, KEC (Open-Air / Indoor Stage)',
    fee: 100,
    feeType: 'tiered',
    maxTeam: 15,
    intraOnly: true,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Participation type: Intra-college participation — exclusively for KEC students.',
      'Segments: Day 1 Singing (Solo, Duet, Group), Day 2 Dance (Solo, Duo, Group), Day 3 Open Talent Showcase (Individual, Team — conditional on registrations).',
      'Fee structure: Solo / Individual ₹100 · Duet / Duo ₹200 · Group / Team (up to 5 members) ₹250 · +₹50 for each additional member beyond 5 (max 15 members).',
      'Prize pool: ₹6,000 per prize set (First: ₹2,500 · Second: ₹2,000 · Third: ₹1,500) + participation certificates for eligible participants.',
      'Judging: Internal faculty members with relevant musical, dance or performing-arts expertise.'
    ]
  },

  // ── THIRAI TRIVIA (Movies · Intra College Only) ─────────────────────────────
  'thirai-trivia': {
    id: 'thirai-trivia',
    category: 'Movies · Intra College Only',
    backUrl: '/thirai-trivia',
    backLabel: 'Thirai Trivia',
    title: 'Thirai Trivia (திரை-Trivia)',
    tagline: 'Innovative Short Film & Tribute Videos — Intra College cinema showcase.',
    paragraphs: [
      'Thirai Trivia celebrates campus filmmaking and storytelling across two tracks: Innovative Short Films and Tribute Videos.',
      'Showcase original direction, cinematography, sound design and sharp editing on the festival stage.',
      'Open exclusively to current students of Kongu Engineering College (Intra-College Only).'
    ],
    date: '2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    maxTeam: 4,
    intraOnly: true,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Intra-College Only: Exclusively open to Kongu Engineering College students (@kongu.edu).',
      'Two tracks available: Innovative Short Film and Tribute Videos.',
      'Content must be original, respectful and adhere to campus screening standards.',
      'Official runtime limits, submission link and screening schedule are TBA.'
    ]
  },

  // ── FLAGSHIP EVENT (Pitch For Tomorrow) ────────────────────────────────────
  'pitch-for-tomorrow': {
    id: 'pitch-for-tomorrow',
    category: 'Flagship Event · ₹1,50,000 Prize Pool',
    backUrl: '/#flagship',
    backLabel: 'Home',
    title: 'Pitch For Tomorrow',
    tagline: 'The ultimate startup showcase and innovation challenge at Maharaja Auditorium.',
    paragraphs: [
      'Pitch For Tomorrow is the flagship startup and innovation challenge of E-HORYZON 2K27, featuring a ₹1,50,000 prize pool.',
      'Compete across five themes: (1) Mobility and Industry 4.0, (2) Clean and green Tech (sustainability), (3) AI and Deeptech, (4) Agritech and healthcare, and (5) Open innovation.',
      'Present your prototype, business model and impact roadmap to industry leaders, investors and ecosystem mentors.'
    ],
    date: '2027 Dates TBA · Full Day Event',
    venue: 'Maharaja Auditorium, KEC',
    fee: 100,
    maxTeam: 4,
    intraOnly: false,
    coordinators: [
      { name: 'Coordinator 1', phone: 'Contact to be announced' },
      { name: 'Coordinator 2', phone: 'Contact to be announced' }
    ],
    guidelines: [
      'Themes: Mobility & Industry 4.0, Clean & Green Tech, AI & Deeptech, Agritech & Healthcare, Open Innovation.',
      'Team size: 1 to 4 members per startup team.',
      'Shortlisted teams will pitch live at Maharaja Auditorium.',
      'Official 2027 submission deadlines and deck guidelines will follow the organizer announcement.'
    ]
  }
};

export const EVENT_ART = {
  'mech-arena': '/assets/mech-arena-hero.webp',
  'electrical-odyssey': '/assets/electrical-odyssey-hero.webp',
  'prompt-war': '/assets/prompt-war-hero.webp',
  'webify': '/assets/webify-hero.webp',
  'buildscape': '/assets/buildscape-hero.webp',
  'master-chef-mania': '/assets/master-chef-mania-hero.webp',
  'ipl-auction': '/assets/lion-magnate.png',
  'stocks-and-shares': '/assets/stocks-and-shares-hero.webp',
  'b-plan': '/assets/b-plan-hero.webp',
  'frame-360': '/assets/frame-360-hero.webp',
  'product-market-fit': '/assets/talentia-pmf.svg',
  'business-market-fit': '/assets/talentia-bmf.svg',
  'rising-capital': '/assets/talentia-capital.svg',
  'ipr-management': '/assets/talentia-ipr.svg',
  'startup-legal': '/assets/talentia-legal.svg',
  'talentia': '/assets/talentia-cultural.jpg',
  'thirai-trivia': '/assets/thirai-cinema-hero.jpg',
  'pitch-for-tomorrow': '/assets/pft-founders-hero.webp'
};

export const KEC_DEPARTMENTS = [
  'AI & Data Science',
  'AI & Machine Learning',
  'Automobile Engineering',
  'Chemical Engineering',
  'Civil Engineering',
  'Computer Science & Design',
  'Computer Science & Engineering',
  'Electrical & Electronics Engineering',
  'Electronics & Communication Engineering',
  'Electronics & Instrumentation Engineering',
  'Food Technology',
  'Information Technology',
  'Mechanical Engineering',
  'Mechatronics Engineering',
  'MBA / MCA / Sciences'
];

export const EVENT_ROUTE_MAP = {
  'pitch-for-tomorrow': '/flagship/pitch-for-tomorrow',
  'mech-arena': '/fabex/mech-arena',
  'electrical-odyssey': '/fabex/electrical-odyssey',
  'prompt-war': '/fabex/prompt-war',
  'webify': '/fabex/webify',
  'buildscape': '/fabex/buildscape',
  'master-chef-mania': '/fabex/master-chef-mania',
  'ipl-auction': '/technopreneur/ipl-auction',
  'stocks-and-shares': '/technopreneur/stocks-and-shares',
  'b-plan': '/technopreneur/b-plan',
  'frame-360': '/technopreneur/frame-360',
  'product-market-fit': '/workshops/product-market-fit',
  'business-market-fit': '/workshops/business-market-fit',
  'rising-capital': '/workshops/rising-capital',
  'ipr-management': '/workshops/ipr-management',
  'startup-legal': '/workshops/startup-legal',
  'talentia': '/talentia',
  'thirai-trivia': '/thirai-trivia/register'
};

export function getEventRoute(eventId) {
  return EVENT_ROUTE_MAP[eventId] || `/event?id=${encodeURIComponent(eventId)}`;
}
