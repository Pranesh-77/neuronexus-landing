/**
 * CENTRAL EVENT CONFIGURATION — NEURONEXUS 2.0
 * -----------------------------------------------------------------------------
 * Update countdown target date, problem domains, rules, timeline phases,
 * prize pools, sponsors, FAQs, registration settings, and coordinator contacts
 * in this single file without touching any UI layout components.
 */

export const eventData = {
  eventMeta: {
    name: "NEURONEXUS",
    edition: "2.0",
    fullTitle: "NEURONEXUS 2.0",
    organizer: "KNOW-I",
    organizerFull: "KNOW-I Technical Society",
    department: "Department of Computer Science and Engineering",
    collegeShort: "SVCE",
    collegeFull: "Sri Venkateswara College of Engineering",
    location: "SVCE Campus, Pennalur, Sriperumbudur, Tamil Nadu",
    vaultCoordinates: "12.9870° N · 79.9720° E // VAULT SECTOR 02",
    operationCode: "OP-NN2-SVCE-2027",
    // ISO 8601 timestamp with IST (+05:30) offset — update to shift countdown & timeline status
    countdownTarget: "2027-02-20T09:00:00+05:30",
    eventDatesLabel: "[YOUR EVENT DATE]",
    registrationDeadlineLabel: "[YOUR EVENT DATE]",
    // External Registration Portal URL (built by the registration team).
    // Clicking any "Register Now" / "Register Your Crew" CTA navigates directly here.
    registrationUrl: "https://unstop.com/",
    openRegistrationInNewTab: false,
    contactEmail: "knowi.cse@svce.ac.in",
  },

  navbar: {
    brandTitle: "NEU₹ONEXUS 2.0",
    brandSubtitle: "SVCE × KNOW-I",
    links: [
      { label: "About", href: "#about" },
      { label: "Domains", href: "#domains" },
      { label: "Rules", href: "#rules" },
      { label: "Timeline", href: "#timeline" },
      { label: "Prizes", href: "#prizes" },
      { label: "Sponsors", href: "#sponsors" },
      { label: "FAQs", href: "#faqs" },
      { label: "Archive", href: "#archive" },
    ],
    ctaLabel: "REGISTER CREW (PHASE 1 — FREE)",
  },

  hero: {
    badges: [
      "SVCE — Sri Venkateswara College of Engineering",
      "Department of Computer Science and Engineering",
      "KNOW-I Presents",
    ],
    titleLeft: "NEU",
    titleRupee: "₹",
    titleRight: "ONEXUS",
    editionBadge: "2.0",
    tagline: "Assemble Your Crew. Crack the Vault. Engineer the Future.",
    subCopy:
      "8-hour SVCE-exclusive intra-college hackathon. Draft your crew of 4 SVCE builders to infiltrate real-world problem blueprints inside the Vault.",
    primaryCta: {
      label: "REGISTER CREW (4 MEMBERS • FREE)",
    },
    secondaryCta: {
      label: "Explore Domains",
      href: "#domains",
    },
    countdownLabel: "VAULT BREACH COUNTDOWN // T-MINUS",
    expiredLabel: "VAULT BREACH IN PROGRESS // LIVE HEIST",
  },

  about: {
    eyebrow: "DOSSIER 01 // MISSION BRIEFING",
    heading: "The Blueprint Behind NEURONEXUS 2.0",
    lead: "Organized by Know-I Club, Department of Computer Science and Engineering at Sri Venkateswara College of Engineering (SVCE), NEUR₹ONEXUS 2.0 is an 8-hour annual intra-college hackathon exclusively for SVCE undergraduate students.",
    cards: [
      {
        code: "UNIT // 01",
        title: "KNOW-I Mission",
        body: "KNOW-I cultivates deep engineering craftsmanship across artificial intelligence, distributed systems, cybersecurity, and product design—bridging academic foundations with high-velocity real-world builds.",
      },
      {
        code: "UNIT // 02",
        title: "Heist Format",
        body: "Phase 1 registration is completely free for SVCE teams of 4. Organizers shortlist selected teams for Phase 2 registration fee payment and the final 8-hour on-campus sprint at [VENUE / LAB NAME], where crews ship a working prototype and pitch live.",
      },
    ],
    highlights: [
      {
        label: "Duration",
        value: "8 Hours",
        detail: "Intra-College Sprint",
        icon: "clock",
      },
      {
        label: "Team Size",
        value: "4 Members",
        detail: "Fixed Crew Size",
        icon: "users",
      },
      {
        label: "Eligibility",
        value: "SVCE Only",
        detail: "[VENUE / LAB NAME]",
        icon: "mapPin",
      },
      {
        label: "Prize Pool",
        value: "[PRIZE POOL]",
        detail: "Vault Cash & Track Bounties",
        icon: "trophy",
      },
    ],
  },

  domains: {
    eyebrow: "DOSSIER 02 // TARGET SECTORS",
    heading: "Problem Statements & Vault Deck",
    subheading:
      "Select a target card from the vault stack to inspect technical objectives, deliverables, judging focus, and lock your crew's domain.",
    items: [
      {
        id: "agentic-ai",
        codename: "TARGET 01 // TOKYO",
        title: "Agentic AI & Neural Systems",
        tier: "CLEARANCE: ALPHA",
        icon: "brain",
        summary:
          "Engineer autonomous multi-agent workflows, RAG pipelines, or edge-deployed intelligence that reasons, verifies, and acts under constraints.",
        challengeBrief:
          "Design systems where specialized AI agents collaborate reliably—handling tool execution, hallucination guardrails, or domain-specific copilots for education, developer tooling, or enterprise operations.",
        techTags: ["LLMs", "LangGraph", "Vector DB", "PyTorch", "MCP"],
        deliverables: "Live multi-agent demo + evaluation trace + architecture diagram",
        judgingFocus: "Autonomy, guardrail reliability, tool orchestration & live execution trace",
      },
      {
        id: "cyber-vault",
        codename: "TARGET 02 // BERLIN",
        title: "Cybersecurity & Zero-Trust Vaults",
        tier: "CLEARANCE: OMEGA",
        icon: "shield",
        summary:
          "Build intrusion detection, cryptographic verification, phishing defense, or automated vulnerability triage tools that lock down modern infrastructure.",
        challengeBrief:
          "Protect critical digital mints against social engineering, API abuse, or supply-chain attacks with real-time anomaly telemetry and zero-trust access controls.",
        techTags: ["Zero-Trust", "SIEM", "Cryptography", "eBPF", "WebAuthn"],
        deliverables: "Working security defense prototype + simulated attack replay",
        judgingFocus: "Threat model depth, detection accuracy & zero-trust enforcement",
      },
      {
        id: "fintech-mint",
        codename: "TARGET 03 // DENVER",
        title: "FinTech & Fraud Intelligence",
        tier: "CLEARANCE: GOLD",
        icon: "landmark",
        summary:
          "Reinvent transparent payments, UPI/micro-credit inclusion, real-time fraud scoring, or auditable digital ledgers at national scale.",
        challengeBrief:
          "Detect anomalous transaction rings in milliseconds or build accessible financial literacy and credit-scoring engines for underserved communities.",
        techTags: ["Graph ML", "UPI Stack", "FastAPI", "Streaming", "FinOps"],
        deliverables: "Interactive dashboard + live scoring API + synthetic dataset benchmark",
        judgingFocus: "Scoring latency, false-positive control & real-world financial viability",
      },
      {
        id: "healthtech",
        codename: "TARGET 04 // NAIROBI",
        title: "HealthTech & Clinical Triage",
        tier: "CLEARANCE: PULSE",
        icon: "heartPulse",
        summary:
          "Accelerate early diagnostics, rural telemedicine, medical imaging triage, or privacy-preserving patient workflows.",
        challengeBrief:
          "Create low-latency clinical decision support or multilingual patient intake assistants capable of running reliably even in bandwidth-constrained clinics.",
        techTags: ["Computer Vision", "FHIR", "Edge AI", "Speech-to-Text", "React"],
        deliverables: "Functional patient/clinician workflow + privacy compliance notes",
        judgingFocus: "Diagnostic clarity, offline/low-bandwidth resilience & patient safety",
      },
      {
        id: "smart-campus",
        codename: "TARGET 05 // RIO",
        title: "Smart Campus & IoT Automation",
        tier: "CLEARANCE: GRID",
        icon: "cpu",
        summary:
          "Transform physical spaces with smart energy optimization, campus mobility, predictive maintenance, and connected sensor networks.",
        challengeBrief:
          "Unify IoT telemetry, digital twins, and automated alerts to cut campus energy waste, streamline lab access, or improve emergency response.",
        techTags: ["MQTT", "ESP32", "Digital Twin", "Time-Series", "WebSockets"],
        deliverables: "Simulated or hardware sensor feed + real-time control console",
        judgingFocus: "Telemetry responsiveness, SVCE campus applicability & automation reliability",
      },
      {
        id: "open-wildcard",
        codename: "TARGET 06 // PROFESSOR",
        title: "Open Innovation / Wildcard Heist",
        tier: "CLEARANCE: MASTERMIND",
        icon: "sparkles",
        summary:
          "Got an audacious blueprint outside the standard sectors? Pitch a high-impact solution in ClimateTech, EdTech, Accessibility, or Civic Tech.",
        challengeBrief:
          "Solve an urgent real-world bottleneck with measurable social or industrial ROI, clear technical depth, and a compelling live demonstration.",
        techTags: ["Full-Stack", "Cloud Native", "Accessibility", "ClimateTech", "EdTech"],
        deliverables: "End-to-end deployed MVP + impact metrics + live jury pitch",
        judgingFocus: "Originality, technical execution depth & measurable real-world impact",
      },
    ],
  },

  rules: {
    eyebrow: "DOSSIER 03 // THE PROFESSOR'S RULES",
    heading: "Non-Negotiable Heist Protocols",
    subheading:
      "Every crew inside the vault operates strictly under The Professor's playbook. Violation of protocol results in immediate extraction.",
    items: [
      {
        number: "01",
        tag: "ELIGIBILITY",
        title: "Verified Academic Credentials",
        description:
          "Exclusively for SVCE undergraduate students across all departments at Sri Venkateswara College of Engineering, Sriperumbudur. Valid SVCE student ID cards are mandatory during check-in. Inter-college participants are not permitted.",
      },
      {
        number: "02",
        tag: "CREW SIZE",
        title: "4 Operatives Per Crew (Fixed)",
        description:
          "Each squad must consist of exactly 4 SVCE members. Cross-department SVCE teams are welcome. No participant may belong to more than one crew.",
      },
      {
        number: "03",
        tag: "ORIGINALITY",
        title: "Zero Pre-Built Vaults",
        description:
          "All core application code, trained weights, and UI prototypes must be built during the 8-hour sprint. Public open-source libraries, APIs, and boilerplate CLIs are allowed with clear attribution.",
      },
      {
        number: "04",
        tag: "CHECKPOINTS",
        title: "Mandatory Mentor Audits & Git Logs",
        description:
          "Crews must push incremental commits to a fresh GitHub repository created after the opening bell and attend all three scheduled mentor reviews.",
      },
      {
        number: "05",
        tag: "SUBMISSION",
        title: "Lock-Down Before Final Bell",
        description:
          "Final repositories, architecture summaries, and 3-minute pitch decks must be locked before the submission deadline. Late commits after vault seal will not be evaluated.",
      },
      {
        number: "06",
        tag: "CONDUCT",
        title: "Code of Conduct & Campus Ethics",
        description:
          "Respect fellow crews, mentors, volunteers, and SVCE infrastructure. Plagiarism, network tampering, or harassment results in immediate disqualification.",
      },
    ],
  },

  timeline: {
    eyebrow: "DOSSIER 04 // OPERATION SCHEDULE",
    heading: "8-Hour Heist Execution Timeline",
    subheading:
      "Phase indicators update automatically against the live clock. Switch to simulation mode anytime to preview active mid-heist checkpoints.",
    phases: [
      {
        id: "phase-1",
        phase: "PHASE 01",
        title: "Briefing & Crew Check-In",
        dateLabel: "[YOUR EVENT DATE]",
        displayTime: "08:00 AM – 09:00 AM",
        startIso: "2027-02-20T08:00:00+05:30",
        endIso: "2027-02-20T09:00:00+05:30",
        location: "[VENUE / LAB NAME]",
        description:
          "SVCE student ID verification, crew check-in, opening briefing by Know-I Club & Dept. of CSE, and problem blueprint lock-in.",
      },
      {
        id: "phase-2",
        phase: "PHASE 02",
        title: "Vault Doors Open — 8-Hour Sprint Begins",
        dateLabel: "[YOUR EVENT DATE]",
        displayTime: "09:00 AM – 01:00 PM",
        startIso: "2027-02-20T09:00:00+05:30",
        endIso: "2027-02-20T13:00:00+05:30",
        location: "[VENUE / LAB NAME]",
        description:
          "8-hour clock starts. Teams initialize fresh GitHub repos, finalize system architecture, and begin core prototyping.",
      },
      {
        id: "phase-3",
        phase: "PHASE 03",
        title: "Checkpoint Alpha — Architecture Audit",
        dateLabel: "Day 1 · Feb 20, 2027",
        displayTime: "04:00 PM – 06:30 PM",
        startIso: "2027-02-20T16:00:00+05:30",
        endIso: "2027-02-20T18:30:00+05:30",
        location: "Vault Pods A & B",
        description:
          "First mentor evaluation covering problem clarity, technical feasibility, API contracts, and early working slices.",
      },
      {
        id: "phase-4",
        phase: "PHASE 04",
        title: "Midnight Recon & Fuel Drop",
        dateLabel: "Day 1–2 · Feb 20–21, 2027",
        displayTime: "11:30 PM – 03:00 AM",
        startIso: "2027-02-20T23:30:00+05:30",
        endIso: "2027-02-21T03:00:00+05:30",
        location: "CSE Atrium",
        description:
          "Midnight coffee & snacks, rapid debugging clinics with senior KNOW-I alumni, and Checkpoint Beta progress validation.",
      },
      {
        id: "phase-5",
        phase: "PHASE 05",
        title: "Code Freeze & Vault Seal",
        dateLabel: "Day 2 · Feb 21, 2027",
        displayTime: "09:30 AM – 10:30 AM",
        startIso: "2027-02-21T09:30:00+05:30",
        endIso: "2027-02-21T10:30:00+05:30",
        location: "Submission Portal",
        description:
          "Hard stop on commits. Final GitHub links, demo videos, and pitch decks are sealed for jury inspection.",
      },
      {
        id: "phase-6",
        phase: "PHASE 06",
        title: "Final Heist Pitch & Vault Payout",
        dateLabel: "Day 2 · Feb 21, 2027",
        displayTime: "11:00 AM – 03:30 PM",
        startIso: "2027-02-21T11:00:00+05:30",
        endIso: "2027-02-21T15:30:00+05:30",
        location: "SVCE Main Auditorium",
        description:
          "Top crews present live demos to the industry & faculty jury panel, followed by winner announcements and prize distribution.",
      },
    ],
  },

  prizes: {
    eyebrow: "DOSSIER 05 // THE VAULT",
    heading: "Bounties, Trophies & Track Awards",
    subheading:
      "Over ₹1,00,000 in cash rewards, cloud credits, industry mentorship, and official recognition certificates await the crews that crack the vault.",
    podium: [
      {
        rank: "2ND PLACE",
        codename: "THE GOLD RESERVE",
        amount: "₹30,000",
        position: 2,
        perks: [
          "Cash Bounty + Silver Vault Trophy",
          "Fast-Track Internship Interviews",
          "Merit Certificates & Swag Kits",
        ],
      },
      {
        rank: "1ST PLACE",
        codename: "THE MASTERMIND VAULT",
        amount: "₹50,000",
        position: 1,
        perks: [
          "Grand Cash Bounty + Champion Trophy",
          "1-on-1 Industry Mentorship & Cloud Credits",
          "VIP Incubation Support & Exclusive Merch",
        ],
      },
      {
        rank: "3RD PLACE",
        codename: "THE MINT RUNNER",
        amount: "₹15,000",
        position: 3,
        perks: [
          "Cash Bounty + Bronze Vault Trophy",
          "Developer Tooling Licenses",
          "Merit Certificates & Swag Kits",
        ],
      },
    ],
    specialAwards: [
      {
        badge: "SPECIAL BOUNTY // 01",
        title: "Best Agentic AI Architecture",
        reward: "₹5,000 + AI Credits",
        description:
          "Awarded to the crew demonstrating the cleanest multi-agent orchestration, grounding, and evaluation rigor.",
      },
      {
        badge: "SPECIAL BOUNTY // 02",
        title: "Best UI/UX & Live Pitch",
        reward: "Trophy + Pro Kits",
        description:
          "Recognizes exceptional product craft, responsive user experience, and crystal-clear storytelling on stage.",
      },
      {
        badge: "SPECIAL BOUNTY // 03",
        title: "Best Emerging / Freshers Crew",
        reward: "Jury Recognition + Goodies",
        description:
          "Celebrating outstanding first-time hackathon builders or rising freshman/sophomore squads.",
      },
    ],
  },

  archive: {
    eyebrow: "DOSSIER 06 // SURVEILLANCE ARCHIVE",
    heading: "NEUR₹ONEXUS 1.0 // VAULT LOGS",
    subheading:
      "Declassified footage from the inaugural edition at SVCE — thumb through the evidence deck or click any frame to inspect.",
    editionBadge:
      "NEUR₹ONEXUS 1.0 // PREVIOUS EDITION ARCHIVE · Know-I Club, Dept. of CSE, SVCE",
    frames: [
      {
        id: "nn1-01",
        index: "01",
        camTag: "CAM_01 // OPENING BRIEFING",
        title: "Inaugural Heist Briefing",
        caption:
          "SVCE squads locked into the auditorium as Know-I leads unsealed the NEUR₹ONEXUS 1.0 mission dossiers.",
        src: "/gallery/nn1-01.jpg",
        placeholderPath: "public/gallery/nn1-01.jpg",
      },
      {
        id: "nn1-02",
        index: "02",
        camTag: "CAM_02 // 8-HOUR BUILD FLOOR",
        title: "Full-Throttle Build Sprint",
        caption:
          "Crews wired up architectures, APIs, and hardware prototypes across the 8-hour Dept. of CSE build floor.",
        src: "/gallery/nn1-02.jpg",
        placeholderPath: "public/gallery/nn1-02.jpg",
      },
      {
        id: "nn1-03",
        index: "03",
        camTag: "CAM_03 // MENTOR AUDIT",
        title: "Tactical Mentor Checkpoint",
        caption:
          "Faculty and technical mentors stress-tested system designs and edge-case resilience mid-sprint.",
        src: "/gallery/nn1-03.jpg",
        placeholderPath: "public/gallery/nn1-03.jpg",
      },
      {
        id: "nn1-04",
        index: "04",
        camTag: "CAM_04 // FINAL PITCH",
        title: "Vault Chamber Demo",
        caption:
          "Finalist crews delivered live, working product demos before the SVCE & industry evaluation panel.",
        src: "/gallery/nn1-04.jpg",
        placeholderPath: "public/gallery/nn1-04.jpg",
      },
      {
        id: "nn1-05",
        index: "05",
        camTag: "CAM_05 // WINNING CREW",
        title: "Top Vault Breachers",
        caption:
          "Champions of NEUR₹ONEXUS 1.0 claiming the inaugural vault bounty and Dept. of CSE honours.",
        src: "/gallery/nn1-05.jpg",
        placeholderPath: "public/gallery/nn1-05.jpg",
      },
      {
        id: "nn1-06",
        index: "06",
        camTag: "CAM_06 // PROTOTYPE DEMO",
        title: "Hardware & AI Rigs",
        caption:
          "Live sensor rigs and full-stack AI pipelines verified under real-time jury inspection.",
        src: "/gallery/nn1-06.jpg",
        placeholderPath: "public/gallery/nn1-06.jpg",
      },
      {
        id: "nn1-07",
        index: "07",
        camTag: "CAM_07 // JURY DELIBERATION",
        title: "Scorecard Lockdown",
        caption:
          "Judges audited technical execution, originality, and deployment readiness after the final buzzer.",
        src: "/gallery/nn1-07.jpg",
        placeholderPath: "public/gallery/nn1-07.jpg",
      },
      {
        id: "nn1-08",
        index: "08",
        camTag: "CAM_08 // CLOSING CEREMONY",
        title: "Know-I × CSE Cohort",
        caption:
          "All operatives and Know-I organizers closing out the inaugural edition at SVCE Sriperumbudur.",
        src: "/gallery/nn1-08.jpg",
        placeholderPath: "public/gallery/nn1-08.jpg",
      },
    ],
  },

  sponsors: {
    eyebrow: "DOSSIER 07 // ALLIES & BACKERS",
    heading: "Sponsors & Ecosystem Partners",
    subheading:
      "Backed by forward-looking tech enterprises, developer ecosystems, and community partners. Logo slots below are ready for official brand assets.",
    tiers: [
      {
        tierName: "Title Sponsors",
        tierCode: "TIER 01 // ROYAL MINT PATRONS",
        columns: 2,
        partners: [
          {
            name: "Title Sponsor Slot 01",
            tagline: "Lead Technology & Cloud Partner",
            logoUrl: null,
            website: "#register",
          },
          {
            name: "Title Sponsor Slot 02",
            tagline: "Principal Innovation Partner",
            logoUrl: null,
            website: "#register",
          },
        ],
      },
      {
        tierName: "Associate Partners",
        tierCode: "TIER 02 // VAULT ARCHITECTS",
        columns: 3,
        partners: [
          {
            name: "Associate Partner 01",
            tagline: "AI & Compute Infrastructure",
            logoUrl: null,
            website: "#register",
          },
          {
            name: "Associate Partner 02",
            tagline: "Cybersecurity & DevTools",
            logoUrl: null,
            website: "#register",
          },
          {
            name: "Associate Partner 03",
            tagline: "FinTech APIs & Sandbox",
            logoUrl: null,
            website: "#register",
          },
        ],
      },
      {
        tierName: "Community Partners",
        tierCode: "TIER 03 // RESISTANCE NETWORK",
        columns: 4,
        partners: [
          {
            name: "Community Partner 01",
            tagline: "Developer Guild",
            logoUrl: null,
            website: "#register",
          },
          {
            name: "Community Partner 02",
            tagline: "Open Source Collective",
            logoUrl: null,
            website: "#register",
          },
          {
            name: "Community Partner 03",
            tagline: "Campus Tech Chapter",
            logoUrl: null,
            website: "#register",
          },
          {
            name: "Community Partner 04",
            tagline: "Design & Product Circle",
            logoUrl: null,
            website: "#register",
          },
        ],
      },
    ],
  },

  faqs: {
    eyebrow: "DOSSIER 08 // INTEL & CLEARANCE",
    heading: "Frequently Asked Questions",
    subheading:
      "Search the intelligence archive for logistics, team rules, hardware provisions, and judging criteria.",
    items: [
      {
        id: "faq-1",
        category: "Eligibility",
        question: "Who is eligible to participate in NEURONEXUS 2.0?",
        answer:
          "NEUR₹ONEXUS 2.0 is exclusively for undergraduate students of Sri Venkateswara College of Engineering (SVCE), Sriperumbudur, across all departments. Valid SVCE student ID is mandatory; inter-college participants are not permitted.",
      },
      {
        id: "faq-2",
        category: "Team",
        question: "What is the required team size?",
        answer:
          "Every crew must have a fixed team size of exactly 4 SVCE members. Cross-department SVCE teams are welcome, and no participant may belong to more than one crew.",
      },
      {
        id: "faq-3",
        category: "Logistics",
        question: "How does the two-phase registration and fee process work?",
        answer:
          "Phase 1 (Initial Registration) is 100% free—SVCE teams of 4 register online with their team details and initial domain/idea. Organizers evaluate Phase 1 submissions and shortlist selected teams. Only shortlisted teams proceed to Phase 2 registration fee payment and the final 8-hour hackathon at [VENUE / LAB NAME].",
      },
      {
        id: "faq-4",
        category: "Rules",
        question: "Can we start coding or use an existing project before the hackathon?",
        answer:
          "No. All core implementation must happen during the official 8-hour window. You may research ideas, prepare wireframes, and use open-source frameworks or public APIs, provided everything is clearly disclosed.",
      },
      {
        id: "faq-5",
        category: "Domains",
        question: "Can we switch our problem domain after registering?",
        answer:
          "Teams select a primary target domain during registration for mentor allocation. Minor pivots or switching to the Open Innovation wildcard track are permitted up until the Phase 01 blueprint lock-in.",
      },
      {
        id: "faq-6",
        category: "Logistics",
        question: "What should our crew bring to the SVCE campus?",
        answer:
          "Bring your laptops, chargers, extension cords, valid college ID cards, government photo ID, and any specialized hardware kits if your team is building in the Smart Campus & IoT track.",
      },
      {
        id: "faq-7",
        category: "Judging",
        question: "How will the jury evaluate our final prototype?",
        answer:
          "Projects are scored on Technical Complexity & Execution (35%), Innovation & Originality (25%), Real-World Impact & Feasibility (20%), and UI/UX & Live Pitch Clarity (20%).",
      },
      {
        id: "faq-8",
        category: "Certificates",
        question: "Will participants receive certificates and intellectual property rights?",
        answer:
          "Yes! All verified finalists receive official participation certificates from KNOW-I & Dept. of CSE, SVCE, and crews retain 100% ownership of the intellectual property they build.",
      },
    ],
  },

  registration: {
    eyebrow: "DOSSIER 09 // CREW ENLISTMENT",
    heading: "Ready To Breach The Vault?",
    subheading:
      "Phase 1 registration is completely free for SVCE teams of 4. Submit your crew details and initial domain/idea—shortlisted teams proceed to Phase 2 fee payment and the final 8-hour hackathon.",
    ctaLabel: "REGISTER TEAM (PHASE 1 — FREE)",
    minMembers: 4,
    maxMembers: 4,
    feeLabel: "Phase 1: Free · Phase 2: Fee for Shortlisted Teams Only",
    slotsLabel: "Limited to Top 60 Crews",
    checklist: [
      "Fixed crew of 4 SVCE operatives (exclusively SVCE students)",
      "Select one primary heist domain blueprint",
      "Valid SVCE student ID required for on-campus check-in",
    ],
  },

  contacts: {
    eyebrow: "DOSSIER 10 // COMMAND CHANNEL",
    heading: "Reach The Coordinators",
    subheading:
      "Have a question about sponsorship, campus travel, or problem statements? Contact our faculty and student command leads directly.",
    facultyCoordinators: [
      {
        name: "Dr. R. Anitha",
        role: "Faculty Advisor — KNOW-I & Professor, Dept. of CSE",
        department: "Department of Computer Science & Engineering, SVCE",
        phone: "+91 98400 11223",
        email: "faculty.knowi@svce.ac.in",
      },
      {
        name: "Prof. K. Vigneshwaran",
        role: "Event Coordinator — Assistant Professor, Dept. of CSE",
        department: "Department of Computer Science & Engineering, SVCE",
        phone: "+91 98400 44556",
        email: "cse.events@svce.ac.in",
      },
    ],
    studentCoordinators: [
      {
        name: "Arjun Krishnan",
        role: "President, KNOW-I — Overall Heist Lead",
        phone: "+91 94441 22334",
        email: "arjun.knowi@svce.ac.in",
      },
      {
        name: "Divya Bharathi S",
        role: "Vice President, KNOW-I — Technical & Tracks Lead",
        phone: "+91 94442 55667",
        email: "divya.knowi@svce.ac.in",
      },
      {
        name: "Karthikeya M",
        role: "Operations & Sponsorship Lead",
        phone: "+91 94443 77889",
        email: "karthikeya.knowi@svce.ac.in",
      },
      {
        name: "Sneha R",
        role: "Hospitality & Crew Relations Lead",
        phone: "+91 94444 99001",
        email: "sneha.knowi@svce.ac.in",
      },
    ],
  },

  footer: {
    summary:
      "NEUR₹ONEXUS 2.0 is the annual 8-hour intra-college hackathon hosted by Know-I Club, Department of Computer Science and Engineering at Sri Venkateswara College of Engineering (SVCE), Sriperumbudur.",
    socials: [
      { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
      { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
      { label: "GitHub", href: "https://github.com", icon: "github" },
      { label: "Email", href: "mailto:knowi.cse@svce.ac.in", icon: "mail" },
    ],
    copyright:
      "© 2027 NEURONEXUS 2.0 · KNOW-I, Dept. of CSE, Sri Venkateswara College of Engineering (SVCE). All rights reserved.",
  },
};
