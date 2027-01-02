/* Centralized event catalog for E-HORYZON 2K27 event detail & registration pages */
export const EHORYZON_EVENTS = {
  // ── FABEX (5 Technical Events) ─────────────────────────────────────────────
  'mech-arena': {
    id: 'mech-arena',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'MechArena – Open Innovation and Prototype Challenge',
    tagline: 'Intra-college interdisciplinary innovation & physical prototype competition.',
    paragraphs: [
      'MechArena encourages Kongu Engineering College students across all engineering disciplines to identify real-world problems and build original physical prototypes.',
      'Compete across three major themes: Hardware Innovation, Internet of Things (IoT), and Hardware–Software Integration through a three-round screening process.',
      'Top 3 shortlisted teams advance to the final prototype exhibition and jury presentation (Prize Pool: ₹10,000 — 1st: ₹5,000, 2nd: ₹3,000, 3rd: ₹2,000).'
    ],
    date: '2027 Date TBA',
    venue: 'Designated Exhibition Hall, KEC',
    fee: 100,
    minTeam: 1,
    maxTeam: 3,
    intraOnly: true,
    prizePool: '₹10,000',
    coordinators: [
      { name: 'Rakshana M', phone: '+91 73589 49887', photo: '' },
      { name: 'Yogesh A', phone: '+91 95970 06611', photo: '' }
    ],
    guidelines: [
      'Team size: Maximum 3 members per team (Intra-College, KEC engineering departments).',
      'Themes: Hardware Innovation, Internet of Things (IoT), and Hardware–Software Integration.',
      'Prize Pool: ₹10,000 (First: ₹5,000 · Second: ₹3,000 · Third: ₹2,000).',
      '3-round screening & selection process; top 3 teams qualify for final exhibition and jury presentation.',
      'Originality declaration & prototype safety verification required; copied projects are disqualified.'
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
    title: 'Electrical Odyssey – Innovation Challenge',
    tagline: 'Circuit Design Challenge (45 mins) & Mini Hackathon (4 hrs) — Intra-College.',
    paragraphs: [
      'A hands-on technical competition encouraging students to demonstrate circuit design skills, creativity and hardware-based problem-solving abilities.',
      'Round 1 – Circuit Design Challenge (45 minutes): Design required circuits for electrical and electronic problem statements under time constraints.',
      'Round 2 – Mini Hackathon (4 hours): Shortlisted teams build and demonstrate a simple working project (Prize Pool: ₹6,000).'
    ],
    date: 'Half Day · 2027 Date TBA',
    venue: 'KEC Campus · Venue TBA',
    fee: 100,
    minTeam: 1,
    maxTeam: 3,
    intraOnly: true,
    prizePool: '₹6,000',
    coordinators: [
      { name: 'Tamilarasu M', phone: '+91 75581 28154' },
      { name: 'Charunethiraa KS', phone: '+91 93613 53797' }
    ],
    guidelines: [
      'Team size: Maximum 3 members per team (Intra-College, ₹100 per head).',
      'Prize Pool: ₹6,000 · Event Duration: Half day.',
      'Round 1 (45 mins): Circuit Design Challenge — evaluated on circuit correctness, design approach and concept clarity.',
      'Round 2 (4 hours): Mini Hackathon — shortlisted teams design and demonstrate a working hardware project.'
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
      'Round 1 – Image Replication Challenge (1 hour): Two AI-generated reference images are displayed simultaneously. Recreate both using up to 5 prompts per image (10 per team) with free-tier AI tools and max 2 accounts per team.',
      'Round 2 – One-Prompt UI/UX Challenge (1.5 to 2 hours): Shortlisted teams generate a UI/UX design from an on-the-spot problem statement using a single prompt in a free-tier AI tool.'
    ],
    date: 'Half Day · 2027 Date TBA',
    venue: 'Designated Event Hall / Computer Laboratory',
    fee: 100,
    minTeam: 3,
    maxTeam: 3,
    intraOnly: true,
    prizePool: '₹10,000',
    coordinators: [
      { name: 'SANTHOSH P', phone: '+91 98439 14466' },
      { name: 'HANSHIKAA S', phone: '+91 94430 27263' }
    ],
    guidelines: [
      'Team size: Strictly 3 members per team; team participation only (Intra-College).',
      'Registration fee: ₹100 per participant · Prize Pool: ₹10,000 (First: ₹5,000 · Second: ₹3,000 · Third: ₹2,000).',
      'Round 1 (1 hour): Recreate 2 AI-generated reference images using up to 5 prompts per image (10 per team) on free-tier AI tools (max 2 accounts/team).',
      'Round 2 (1.5 to 2 hours): Generate a UI/UX design from an on-the-spot problem statement using a single prompt in a free-tier AI tool.',
      'Write prompts during the event; direct reference-image uploads are prohibited. Retain prompt and generation histories.'
    ]
  },
  'webify': {
    id: 'webify',
    category: 'FabEX · Technical',
    backUrl: '/fabex',
    backLabel: 'FabEX',
    title: 'WebKraft - Web Application Development',
    tagline: 'Concept to Creation & Beyond the Build — ₹27,000 Prize Pool.',
    paragraphs: [
      'WebKraft pushes participants to think beyond conventional solutions and build web applications that address real-world needs from ideation to functional product.',
      'Ideation Phase & Round 1 (Concept to Creation): Select one of 4 announced themes, submit a project abstract during registration, and build a functional application evaluated on innovation, UI/UX, and technical completeness.',
      'Round 2 (Beyond the Build): Integrate an on-the-spot jury-assigned feature within the given timeframe (Prize Pool: ₹27,000 — ₹5,000 per theme winner + ₹7,000 Best Performer).'
    ],
    date: 'Full Day · 2027 Date TBA',
    venue: 'Seminar Halls / Designated Labs (CC)',
    fee: 200,
    maxTeam: 4,
    intraOnly: false,
    minTeam: 2,
    prizePool: '₹27,000',
    coordinators: [
      { name: 'Bhavana R', phone: '+91 89030 55603' },
      { name: 'Shahul Hameed M', phone: '+91 82482 66487' }
    ],
    guidelines: [
      'Team size: 2 to 4 members per team (Intra & Inter-College allowed, ₹200 per participant).',
      'Prize Pool: ₹27,000 (One winner per theme × ₹5,000 + Best Performer Team ₹7,000).',
      'Ideation: Choose from 4 announced themes and submit a project abstract during registration.',
      'Round 1 (Concept to Creation): Evaluated on innovation, UI/UX, technical implementation and completeness.',
      'Round 2 (Beyond the Build): Integrate an additional jury-assigned requirement within the timeframe.'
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
      { name: 'Srilakshmi K', phone: '+91 91502 60805' },
      { name: 'Dayaanidhi S V', phone: '+91 95144 61515' }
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
    tagline: 'IPL History Quiz, Mini Auction & Mega Auction — 3 to 5 Members (Intra-College).',
    paragraphs: [
      'A simulated IPL player auction competition assessing cricket knowledge, strategic bidding, budget management and team-building skills.',
      'Round 1 – IPL History Quiz: Qualifying teams advance to the Mini Auction (Round 2) in two batches, where the top 5 teams from each batch qualify.',
      'Round 3 – Mega Auction: 10 finalists assemble their dream squad within the prescribed virtual budget (Prize Pool: ₹10,000 — 1st: ₹5,000, 2nd: ₹3,000, 3rd: ₹2,000).'
    ],
    date: 'Full Day · 2027 Date TBA',
    venue: 'Designated Event Hall / Computer Laboratory',
    fee: 100,
    maxTeam: 5,
    intraOnly: true,
    minTeam: 3,
    prizePool: '₹10,000',
    coordinators: [
      { name: 'Manish B L', phone: '+91 77083 89144' },
      { name: 'BHARANEETHARAN', phone: '+91 95146 67878' }
    ],
    guidelines: [
      'Team size: 3 to 5 members per team; team participation only (Intra-College, ₹100 per participant).',
      'Prize Pool: ₹10,000 (First: ₹5,000 · Second: ₹3,000 · Third: ₹2,000).',
      'Round 1 (IPL History Quiz) → Round 2 (Mini Auction, 2 batches, top 5 each) → Round 3 (Mega Auction, 10 finalists).',
      'Laptops may be brought if needed; auction rules and final ranking criteria will be briefed at the venue.'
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
      { name: 'Akshaya K', phone: '+91 81100 11640' },
      { name: 'Madhu sri M', phone: '+91 63690 98912' }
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
      { name: 'Abhiram S M', phone: '+91 83007 51692' },
      { name: 'Pooja S', phone: '+91 93428 33350' }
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
      { name: 'Iniyaasri S', phone: '+91 95669 60655' },
      { name: 'Anusuya R', phone: '+91 93445 72926' }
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
      { name: 'Prithisha P S', phone: '+91 63749 90474' },
      { name: 'Sakthi Shri R G', phone: '+91 77080 46390' },
      { name: 'Pawan S', phone: '+91 96003 77655' }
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
      'Ideal for student builders preparing for Pitch Forge, B-Plan or early-stage product launches.'
    ],
    date: '2 Hours · 2027 Date TBA',
    venue: 'Maharaja Auditorium / C. K. Prahalad Hall, MBA Block, KEC',
    fee: 200,
    maxTeam: 1,
    intraOnly: false,
    interFee: 300,
    minTeam: 1,
    coordinators: [
      { name: 'Dheepesh', phone: '+91 99409 00999' },
      { name: 'Aswin', phone: '+91 93641 69000' }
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
    date: '2 Hours · 2027 Date TBA',
    venue: 'Maharaja Auditorium / C. K. Prahalad Hall, MBA Block, KEC',
    fee: 200,
    maxTeam: 1,
    intraOnly: false,
    interFee: 300,
    minTeam: 1,
    coordinators: [
      { name: 'Dheepesh', phone: '+91 99409 00999' },
      { name: 'Aswin', phone: '+91 93641 69000' }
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
    date: '2 Hours · 2027 Date TBA',
    venue: 'Maharaja Auditorium / C. K. Prahalad Hall, MBA Block, KEC',
    fee: 200,
    maxTeam: 1,
    intraOnly: false,
    interFee: 300,
    minTeam: 1,
    coordinators: [
      { name: 'Dheepesh', phone: '+91 99409 00999' },
      { name: 'Aswin', phone: '+91 93641 69000' }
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
    date: '2 Hours · 2027 Date TBA',
    venue: 'Maharaja Auditorium / C. K. Prahalad Hall, MBA Block, KEC',
    fee: 200,
    maxTeam: 1,
    intraOnly: false,
    interFee: 300,
    minTeam: 1,
    coordinators: [
      { name: 'Dheepesh', phone: '+91 99409 00999' },
      { name: 'Aswin', phone: '+91 93641 69000' }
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
    date: '2 Hours · 2027 Date TBA',
    venue: 'Maharaja Auditorium / C. K. Prahalad Hall, MBA Block, KEC',
    fee: 200,
    maxTeam: 1,
    intraOnly: false,
    interFee: 300,
    minTeam: 1,
    coordinators: [
      { name: 'Dheepesh', phone: '+91 99409 00999' },
      { name: 'Aswin', phone: '+91 93641 69000' }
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
      { name: 'Dheepesh', phone: '+91 99409 00999' },
      { name: 'Aswin', phone: '+91 93641 69000' }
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
      { name: 'Viswa N', phone: '+91 99442 86294' },
      { name: 'Dharun Kumar', phone: '+91 95149 68133' },
      { name: 'Saajidha Anjum', phone: '+91 88701 92546' },
      { name: 'Raksitha', phone: '+91 88077 40113' }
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
    category: 'Flagship Event · ₹3,00,000 Prize Pool',
    backUrl: '/#flagship',
    backLabel: 'Home',
    title: 'Pitch Forge',
    tagline: '5-Day Inter-College Idea Pitching Event — ₹3,00,000 Prize Pool.',
    paragraphs: [
      'Pitch Forge is a 5-day inter-college idea pitching challenge featuring a ₹3,00,000 total prize pool (₹60,000 per day).',
      'Teams present ideas across five daily themes: Day 1 Smart Infrastructure & Industrial Innovation, Day 2 AgriTech & Health Care, Day 3 AI & Cyber Security, Day 4 Sustainable Mobility & Green Innovation, and Day 5 Open Innovation.',
      'TRL 3+ projects are encouraged (prototypes optional). Pitching runs 9:30 AM – 12:30 PM followed by Prize Distribution at 2:00 PM – 3:30 PM.'
    ],
    date: '5 Days · 9:30 AM – 3:30 PM',
    venue: 'Srinivasa Ramanujam & Radhakrishnan Seminar Halls',
    fee: 350,
    maxTeam: 4,
    intraOnly: false,
    interFee: 600,
    minTeam: 1,
    prizePool: '₹3,00,000',
    coordinators: [
      { name: 'Dharssiga K', phone: '+91 86676 66219' },
      { name: 'Abinaya M S', phone: '+91 75981 53313' },
      { name: 'Panbalan P I', phone: '+91 74484 99490' },
      { name: 'Ragul K B', phone: '+91 97872 27255' }
    ],
    guidelines: [
      'Team size: 1 to 4 members per team (Inter-College Pitching Event · ₹350/head KEC · ₹600/head Other Colleges).',
      'Prize Pool: ₹3,00,000 total (₹60,000 per day across 5 days).',
      'Format: Idea presentation before industry experts / alumni & faculty jury (TRL 3+ encouraged; prototypes optional).',
      'Schedule: 9:30 AM – 12:30 PM Pitching · 2:00 PM – 3:30 PM Prize Distribution.'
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
