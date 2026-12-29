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
    organizerFull: "KNOW-I SVCE",
    department: "Department of Computer Science and Engineering",
    collegeShort: "SVCE",
    collegeFull: "Sri Venkateswara College of Engineering",
    location: "SVCE Campus, Pennalur, Sriperumbudur, Tamil Nadu",
    vaultCoordinates: "12.9870° N · 79.9720° E // VAULT SECTOR 02",
    operationCode: "OP-NN2-SVCE-2027",
    // ISO 8601 timestamp with IST (+05:30) offset — update to shift countdown & timeline status
    countdownTarget: "2027-01-09T09:00:00+05:30",
    eventDatesLabel: "JAN 09, 2027",
    registrationDeadlineLabel: "JAN 04, 2027",
    // External Google Form registration portal.
    // Clicking any "Register Now" / "Register Your Crew" CTA navigates directly here.
    registrationUrl: "https://forms.gle/3QzrSZVu9aMiGGup9",
    openRegistrationInNewTab: true,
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
      { label: "Gallery", href: "#gallery" },
      { label: "Sponsors", href: "#sponsors" },
      { label: "FAQs", href: "#faqs" },
      { label: "Contact", href: "#contact" },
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
      "8-hour inter-college hackathon hosted at SVCE. Draft your crew of 4 undergraduate builders from any college to infiltrate real-world problem blueprints inside the Vault.",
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
    lead: "Organized by Know-I Club, Department of Computer Science and Engineering at Sri Venkateswara College of Engineering (SVCE), NEUR₹ONEXUS 2.0 is an 8-hour annual inter-college hackathon open to undergraduate students from all colleges.",
    cards: [
      {
        code: "UNIT // 01",
        title: "KNOW-I Mission",
        body: "KNOW-I cultivates deep engineering craftsmanship across artificial intelligence, distributed systems, cybersecurity, and product design—bridging academic foundations with high-velocity real-world builds.",
      },
      {
        code: "UNIT // 02",
        title: "Heist Format",
        body: "Phase 1 is a completely free online screening round for inter-college teams of 4. Organizers shortlist selected teams for Phase 2 registration fee payment and the final 8-hour on-campus sprint at SVCE (venue details to be announced), where crews ship a working prototype and pitch live.",
      },
    ],
    highlights: [
      {
        label: "Duration",
        value: "8 Hours",
        detail: "Inter-College Sprint",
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
        value: "Inter-College",
        detail: "Open to All Colleges",
        icon: "mapPin",
      },
      {
        label: "Prize Pool",
        value: "Exciting Prizes",
        detail: "Vault Cash & Track Bounties",
        icon: "trophy",
      },
    ],
  },

  domains: {
    eyebrow: "DOSSIER 02 // TARGET SECTORS",
    heading: "Problem Statements & Vault Deck",
    subheading:
      "Select a problem statement from the Phase 1 vault deck to inspect the brief and expected deliverables before locking your crew's track.",
    items: [
      {
        id: "prompt-injection-firewall",
        codename: "PS 01 // CYBER & TRUST",
        domain: "Cybersecurity, Digital Forensics and Trust",
        tier: "CYBER & TRUST",
        icon: "shield",
        title: "Prompt-Injection Firewall for AI Agents",
        summary:
          "AI agents now read emails and web pages and then act on them using tools. An attacker can hide instructions in that content and make the agent do something its user never asked for. Build a firewall that sits between the agent and its tools and stops these attacks without blocking ordinary work.",
        challengeBrief:
          "AI agents now read emails and web pages and then act on them using tools. An attacker can hide instructions in that content and make the agent do something its user never asked for. Build a firewall that sits between the agent and its tools and stops these attacks without blocking ordinary work.",
        techTags: ["AI Agents", "Prompt Security", "Tool Firewall", "Provenance"],
        deliverablesList: [
          "An email-assistant agent with the firewall around it",
          "Attack success rate, normal task completion rate and added delay, each measured with and without the firewall",
          "A live demo in which a poisoned email makes the unprotected agent leak data, and the firewall blocks it and says why",
          "Defence against harder attacks: encoded text, non-English instructions and attacks split across several emails",
          "Tracking of where data came from, so that untrusted content cannot trigger sensitive tool calls",
          "A comparison of at least two detection approaches, showing what each one misses",
        ],
        deliverables:
          "Email-assistant agent with firewall, measured attack & task benchmarks, live poisoned-email demo, multi-vector defence, data provenance tracking, and comparison of detection approaches",
      },
      {
        id: "rebuilding-incident-clocks",
        codename: "PS 02 // DIGITAL FORENSICS",
        domain: "Cybersecurity, Digital Forensics and Trust",
        tier: "CYBER & TRUST",
        icon: "shield",
        title: "Rebuilding an Incident When the Clocks Disagree",
        summary:
          "Investigators have login, file and gateway logs from a fictional security incident, but each system's clock is wrong by up to 90 seconds. Build a tool that works out a defensible order of events and keeps what is proven separate from what is only likely.",
        challengeBrief:
          "Investigators have login, file and gateway logs from a fictional security incident, but each system's clock is wrong by up to 90 seconds. Build a tool that works out a defensible order of events and keeps what is proven separate from what is only likely.",
        techTags: ["Digital Forensics", "Log Correlation", "Clock Drift", "Tamper Detection"],
        deliverablesList: [
          "A tool that merges shuffled logs, estimates each clock's offset from shared request IDs, and copes with missing and duplicate records",
          "A timeline that marks every link between events as proven or inferred",
          "A demo that removes a shared ID and shows which conclusions no longer hold",
          "Handling of clocks that also drift slowly over time",
          "Detection of log records that have been edited or inserted, with the evidence for each suspicion",
        ],
        deliverables:
          "Log merger & clock offset estimator, proven-vs-inferred timeline, missing-ID sensitivity demo, clock drift handling, and tampered-record detection with evidence",
      },
      {
        id: "incident-response-agent",
        codename: "PS 03 // AGENTIC AI",
        domain: "Agentic AI and Autonomous Systems",
        tier: "AGENTIC AI",
        icon: "brain",
        title: "Incident-Response Agent That Tests Its Own Fixes",
        summary:
          "When a service goes down, engineers lose time reading through alerts and logs. An AI agent can speed this up, but an untested fix can make the outage worse. Build an agent that finds the cause of a failure and tries its fix in a sandbox before suggesting it.",
        challengeBrief:
          "When a service goes down, engineers lose time reading through alerts and logs. An AI agent can speed this up, but an untested fix can make the outage worse. Build an agent that finds the cause of a failure and tries its fix in a sandbox before suggesting it.",
        techTags: ["AIOps", "Containers", "Sandbox", "Auto-Rollback"],
        deliverablesList: [
          "An agent that reads the alerts and logs of a containerised app and identifies the root cause",
          "A sandbox where every fix is applied and checked before anyone sees it",
          "Results for root-cause accuracy, fix success and time to resolution, compared with fixing the same faults by hand",
          "A live demo in which the app is broken on the spot.",
          "Diagnosis of two faults occurring at the same time, with ranked causes and the evidence for each",
          "Automatic rollback when a fix fails its checks, and human approval before it reaches the running app",
        ],
        deliverables:
          "Root-cause agent for containerised apps, sandbox verification, benchmark results vs manual fixes, live fault demo, simultaneous-fault ranking, and auto-rollback with human approval",
      },
      {
        id: "disaster-relief-agent",
        codename: "PS 04 // AUTONOMOUS SYSTEMS",
        domain: "Agentic AI and Autonomous Systems",
        tier: "AGENTIC AI",
        icon: "brain",
        title: "Disaster Relief Resource Coordination Agent",
        summary:
          "During disasters, delays in identifying resource shortages and coordinating relief supplies can affect rescue and recovery efforts. Build a multi-agent system that analyses disaster reports, location information and resource availability to identify shortages and help coordinate the distribution of essential resources.",
        challengeBrief:
          "During disasters, delays in identifying resource shortages and coordinating relief supplies can affect rescue and recovery efforts. Build a multi-agent system that analyses disaster reports, location information and resource availability to identify shortages and help coordinate the distribution of essential resources.",
        techTags: ["Multi-Agent", "Logistics", "Prioritisation", "Dashboard"],
        deliverablesList: [
          "A system that analyses disaster reports and location data to identify affected areas.",
          "An agent that tracks available resources and detects shortages.",
          "A prioritisation system that recommends resource distribution based on urgency and demand.",
          "A demo simulating a disaster scenario and generating resource allocation recommendations.",
          "A dashboard displaying affected areas, resource availability and distribution priorities.",
        ],
        deliverables:
          "Disaster report & location analyser, shortage tracking agent, urgency-based prioritisation, simulated allocation demo, and coordination dashboard",
      },
      {
        id: "legacy-migration-agent",
        codename: "PS 05 // LEGACY MIGRATION",
        domain: "Agentic AI and Autonomous Systems",
        tier: "AGENTIC AI",
        icon: "brain",
        title: "Behaviour-Preserving Legacy Migration Agent",
        summary:
          "Legacy software is often difficult to maintain and migrate to modern programming languages without affecting its existing functionality. Build an AI-powered agent that analyses legacy code, generates tests, migrates it to a modern language and verifies that the original behaviour is preserved.",
        challengeBrief:
          "Legacy software is often difficult to maintain and migrate to modern programming languages without affecting its existing functionality. Build an AI-powered agent that analyses legacy code, generates tests, migrates it to a modern language and verifies that the original behaviour is preserved.",
        techTags: ["Code Migration", "Test Generation", "Verification", "AI Agent"],
        deliverablesList: [
          "A system that analyses legacy code and identifies its existing functionality.",
          "An AI agent that automatically generates test cases for the original code.",
          "Automated migration of legacy code into a modern programming language.",
          "A comparison tool that tests both versions and identifies behavioural differences.",
          "A live demo migrating an old billing module and verifying its functionality.",
        ],
        deliverables:
          "Legacy code analyser, automatic test-case generator, automated modern-language migration, behavioural diff tool, and live billing-module migration demo",
      },
      {
        id: "urban-flooding-hotspot",
        codename: "PS 06 // GEOSPATIAL",
        domain: "Geospatial Computing and Disaster Management",
        tier: "GEOSPATIAL",
        icon: "cpu",
        title: "Urban Flooding Hotspot Prediction",
        summary:
          "Urban flooding is often caused by heavy rainfall, poor drainage and low-lying areas. Build a system that combines satellite imagery, elevation data and historical rainfall patterns to predict urban flooding hotspots and identify vulnerable locations.",
        challengeBrief:
          "Urban flooding is often caused by heavy rainfall, poor drainage and low-lying areas. Build a system that combines satellite imagery, elevation data and historical rainfall patterns to predict urban flooding hotspots and identify vulnerable locations.",
        techTags: ["Satellite Imagery", "Elevation DEM", "Flood Risk", "Interactive Map"],
        deliverablesList: [
          "A system that combines satellite imagery, elevation and historical rainfall data to identify flood-prone areas.",
          "An interactive map highlighting flooding hotspots based on risk levels.",
          "A predictive model that estimates flood risk under different rainfall conditions.",
          "A demo showing how flooding hotspots change during simulated heavy rainfall.",
          "Validation of predictions using historical flood records.",
        ],
        deliverables:
          "Multi-source flood-zone detector, interactive risk hotspot map, rainfall predictive model, heavy-rainfall simulation demo, and historical record validation",
      },
      {
        id: "visual-infrastructure-inspector",
        codename: "PS 07 // COMPUTER VISION",
        domain: "Computer Vision",
        tier: "COMPUTER VISION",
        icon: "sparkles",
        title: "Visual Infrastructure Inspector",
        summary:
          "Infrastructure defects such as cracks, corrosion and surface damage can go unnoticed, leading to safety risks and costly repairs. Build an intelligent inspection system that analyses infrastructure images, inspection reports and maintenance records to identify defects and recommend appropriate repairs.",
        challengeBrief:
          "Infrastructure defects such as cracks, corrosion and surface damage can go unnoticed, leading to safety risks and costly repairs. Build an intelligent inspection system that analyses infrastructure images, inspection reports and maintenance records to identify defects and recommend appropriate repairs.",
        techTags: ["Defect Detection", "Document RAG", "Severity Triage", "Computer Vision"],
        deliverablesList: [
          "A system that analyses infrastructure photographs and documents to identify potential defects.",
          "An AI-powered assistant that retrieves relevant maintenance guidelines and inspection records.",
          "A prioritised list of detected defects based on their severity and urgency.",
          "Automated repair recommendations based on retrieved guidelines.",
          "A demo showcasing defect detection and repair recommendations.",
        ],
        deliverables:
          "Photo & document defect detector, maintenance guideline retrieval assistant, severity-prioritised defect list, repair recommendations, and live inspection demo",
      },
      {
        id: "synthetic-health-data",
        codename: "PS 08 // DATA PRIVACY",
        domain: "Data Science and Financial Computing",
        tier: "DATA & FINTECH",
        icon: "heartPulse",
        title: "Synthetic Health Data That Protects Patients",
        summary:
          "Hospitals often cannot share patient records, which holds back research. Build a generator of synthetic tabular data that is still useful for training models but reveals very little about any real person. More privacy usually means less usefulness, and the task is to manage that trade-off.",
        challengeBrief:
          "Hospitals often cannot share patient records, which holds back research. Build a generator of synthetic tabular data that is still useful for training models but reveals very little about any real person. More privacy usually means less usefulness, and the task is to manage that trade-off.",
        techTags: ["Tabular Data", "Differential Privacy", "Health Research", "Fairness"],
        deliverablesList: [
          "A generator of synthetic records",
          "A report on the trade-off between privacy and usefulness",
          "Use of a public health dataset with mixed data types",
          "A comparison of at least two generation methods, one using differential privacy with a stated privacy budget",
          "A check on whether rare conditions and smaller patient groups are preserved fairly",
        ],
        deliverables:
          "Synthetic record generator, privacy-utility trade-off report, mixed-type public health dataset evaluation, differential-privacy comparison, and rare-group fairness check",
      },
      {
        id: "financial-digital-twin",
        codename: "PS 09 // FINANCIAL TWIN",
        domain: "Data Science and Financial Computing",
        tier: "DATA & FINTECH",
        icon: "landmark",
        title: "A Financial Digital Twin",
        summary:
          "Many young earners with loans do not know whether they could get through a job loss, a medical bill or a rise in interest rates. Build a digital copy of a person's finances that tests it against such shocks and suggests changes that lower the risk of running out of money.",
        challengeBrief:
          "Many young earners with loans do not know whether they could get through a job loss, a medical bill or a rise in interest rates. Build a digital copy of a person's finances that tests it against such shocks and suggests changes that lower the risk of running out of money.",
        techTags: ["Monte Carlo", "Stress Testing", "Optimisation", "FinTech"],
        deliverablesList: [
          "A simulator of income, expenses, savings and EMIs for sample profiles",
          "Many randomised five-year scenarios showing how likely a cash shortfall is and when it might happen",
          "Recommendations, each simulated again to show how much it lowers the risk",
          "A live demo",
          "Linked shocks, such as a job loss arriving together with a rate rise",
          "An optimiser that picks the best combination of actions (prepaying, saving, refinancing) within the person's budget",
          "A sensitivity analysis showing which assumptions affect the risk most",
        ],
        deliverables:
          "Financial cashflow simulator, randomised 5-year shortfall scenarios, re-simulated risk-reduction advice, linked shocks, budget action optimiser, sensitivity analysis, and live demo",
      },
      {
        id: "readable-diagrams-blind",
        codename: "PS 10 // ACCESSIBILITY",
        domain: "Scientific Computing",
        tier: "SCIENTIFIC COMP.",
        icon: "sparkles",
        title: "Readable Diagrams for Blind Students",
        summary:
          "Screen readers cannot make sense of a picture of a flowchart or circuit, so blind students miss how the parts connect. Build a tool that takes a diagram image and lets the user move from part to part with the keyboard, with every connection given as text that their screen reader or braille display can read.",
        challengeBrief:
          "Screen readers cannot make sense of a picture of a flowchart or circuit, so blind students miss how the parts connect. Build a tool that takes a diagram image and lets the user move from part to part with the keyboard, with every connection given as text that their screen reader or braille display can read.",
        techTags: ["Diagram Parsing", "Screen Reader", "Keyboard Nav", "Graph Paths"],
        deliverablesList: [
          "Detection of shapes or circuit components, the lines and arrows joining them, and their labels",
          "Keyboard navigation through the diagram, plus a text outline of the whole of it",
          "Accuracy figures on sample diagrams and a live demo",
          "Correct handling of decision branches, loops and crossing lines, and of series and parallel connections in circuits",
          "Answers to path questions",
          "Testing with a real screen reader, such as NVDA",
        ],
        deliverables:
          "Shape/connector/label detection, keyboard diagram navigation & text outline, accuracy metrics & demo, branch/loop/circuit handling, path QA, and NVDA screen-reader testing",
      },
      {
        id: "realtime-particle-trigger",
        codename: "PS 11 // SCIENTIFIC COMPUTING",
        domain: "Scientific Computing",
        tier: "SCIENTIFIC COMP.",
        icon: "cpu",
        title: "A Real-Time Trigger for Particle Collisions",
        summary:
          'Particle colliders produce far more data than can be stored, so a "trigger" must decide at once what to keep. In this simplified version, 100,000 synthetic collisions arrive one per tick and only a few matter. Build a two-stage trigger that picks out rare paired hits from bursts of single hits within fixed limits on time, queue size and storage.',
        challengeBrief:
          'Particle colliders produce far more data than can be stored, so a "trigger" must decide at once what to keep. In this simplified version, 100,000 synthetic collisions arrive one per tick and only a few matter. Build a two-stage trigger that picks out rare paired hits from bursts of single hits within fixed limits on time, queue size and storage.',
        techTags: ["Streaming Trigger", "Two-Stage ML", "Low Latency", "Simulation"],
        deliverablesList: [
          "A simulator that streams the collisions. Stage one sees only total energy and hit count. Stage two sees individual hits, takes four ticks per event and has a 16-slot queue",
          "A trigger that decides within 40 ticks and keeps at most 1,000 events",
          "Recall, queue drops, missed deadlines and 99th percentile latency, compared with a plain total-energy cut-off that keeps the same number of events",
          "Handling of about 200 rare events among 100,000, with burst rates that change during the run",
          "Thresholds that adjust themselves without using the true labels",
          "A learned second-stage model that still fits the four-tick processing budget",
        ],
        deliverables:
          "Collision streaming simulator, 40-tick / 1,000-event trigger, recall & latency benchmarks vs baseline, dynamic burst handling, label-free adaptive thresholds, and 4-tick second-stage model",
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
          "Open to undergraduate students from all recognized colleges and engineering institutions. Valid college student ID cards are mandatory during check-in.",
      },
      {
        number: "02",
        tag: "CREW SIZE",
        title: "4 Operatives Per Crew (Fixed)",
        description:
          "Each squad must consist of exactly 4 undergraduate members. Inter-department and cross-college teams are welcome. No participant may belong to more than one crew.",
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
        title: "Online Screening & Idea Submission",
        dateLabel: "Jan 04, 2027",
        displayTime: "Online Submission",
        startIso: "2027-01-04T09:00:00+05:30",
        endIso: "2027-01-04T23:59:00+05:30",
        location: "Online Portal",
        description:
          "Free online screening round for inter-college crews of 4. Register your team, pick a problem statement, and submit your idea blueprint online for shortlisting.",
      },
      {
        id: "phase-2",
        phase: "PHASE 02",
        title: "Vault Doors Open — 8-Hour Sprint Begins",
        dateLabel: "Day 1 · Jan 09, 2027",
        displayTime: "09:00 AM – 01:00 PM",
        startIso: "2027-01-09T09:00:00+05:30",
        endIso: "2027-01-09T13:00:00+05:30",
        location: "Venue to be announced",
        description:
          "8-hour clock starts. Teams initialize fresh GitHub repos, finalize system architecture, and begin core prototyping.",
      },
      {
        id: "phase-3",
        phase: "PHASE 03",
        title: "Checkpoint Alpha — Architecture Audit",
        dateLabel: "Day 1 · Jan 09, 2027",
        displayTime: "04:00 PM – 06:30 PM",
        startIso: "2027-01-09T16:00:00+05:30",
        endIso: "2027-01-09T18:30:00+05:30",
        location: "Vault Pods A & B",
        description:
          "First mentor evaluation covering problem clarity, technical feasibility, API contracts, and early working slices.",
      },
      {
        id: "phase-4",
        phase: "PHASE 04",
        title: "Midnight Recon & Fuel Drop",
        dateLabel: "Day 1–2 · Jan 09–10, 2027",
        displayTime: "11:30 PM – 03:00 AM",
        startIso: "2027-01-09T23:30:00+05:30",
        endIso: "2027-01-10T03:00:00+05:30",
        location: "CSE Atrium",
        description:
          "Midnight coffee & snacks, rapid debugging clinics with senior KNOW-I alumni, and Checkpoint Beta progress validation.",
      },
      {
        id: "phase-5",
        phase: "PHASE 05",
        title: "Code Freeze & Vault Seal",
        dateLabel: "Day 2 · Jan 10, 2027",
        displayTime: "09:30 AM – 10:30 AM",
        startIso: "2027-01-10T09:30:00+05:30",
        endIso: "2027-01-10T10:30:00+05:30",
        location: "Submission Portal",
        description:
          "Hard stop on commits. Final GitHub links, demo videos, and pitch decks are sealed for jury inspection.",
      },
      {
        id: "phase-6",
        phase: "PHASE 06",
        title: "Final Heist Pitch & Vault Payout",
        dateLabel: "Day 2 · Jan 10, 2027",
        displayTime: "11:00 AM – 03:30 PM",
        startIso: "2027-01-10T11:00:00+05:30",
        endIso: "2027-01-10T15:30:00+05:30",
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
          "Bounty + Silver Vault Trophy",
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
          "Grand Bounty + Champion Trophy",
          "1-on-1 Industry Mentorship & Cloud Credits",
          "VIP Incubation Support & Exclusive Merch",
        ],
      },
      {
        rank: "SPECIAL MENTION",
        codename: "THE MINT RUNNER",
        position: 3,
        perks: [
          "Recognition Certificate",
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

  // Event Memories gallery (drop real photos/videos in public/memories/ and set mediaUrl)
  memories: {
    eyebrow: "ARCHIVE 05.5 // NEURONEXUS 1.0 REEL",
    galleryEyebrow: "DOSSIER 05.5 // VISUAL VAULT",
    galleryHeading: "NEURONEXUS 1.0 Event Gallery",
    headingLeft: "MEMORIES IN",
    headingRight: "MOTION",
    caption: "Last Year at Taramani • Photos & Live Event Reels",
    subheading:
      "Inside NEURONEXUS 1.0 — crews breaching problem vaults, midnight debugging sprints, mentor critiques, and the Royal Mint finale.",
    items: [
      {
        id: "mem-01",
        code: "REEL 01 // OPENING BRIEF",
        title: "Vault Doors Unsealed",
        category: "VIDEO REEL",
        mediaType: "video",
        mediaUrl: null,
        motif: "mask",
        timestamp: "NN 1.0 • 09:00 IST",
        caption: "240+ SVCE builders checking into the CSE Auditorium as the opening countdown hit zero.",
      },
      {
        id: "mem-02",
        code: "SHOT 02 // WAR ROOM",
        title: "Crew Strategy Sprint",
        category: "PHOTO ARCHIVE",
        mediaType: "image",
        mediaUrl: null,
        motif: "professor",
        timestamp: "NN 1.0 • 10:30 IST",
        caption: "System architecture whiteboarding and rapid blueprint lock-in across squad tables.",
      },
      {
        id: "mem-03",
        code: "REEL 03 // CODE LOCK",
        title: "Midnight Model Training",
        category: "VIDEO REEL",
        mediaType: "video",
        mediaUrl: null,
        motif: "circuit",
        timestamp: "NN 1.0 • 13:45 IST",
        caption: "Live inference tuning, edge hardware rigs, and API integration under sprint pressure.",
      },
      {
        id: "mem-04",
        code: "SHOT 04 // MENTOR AUDIT",
        title: "Jury Blueprint Inspection",
        category: "PHOTO ARCHIVE",
        mediaType: "image",
        mediaUrl: null,
        motif: "blueprint",
        timestamp: "NN 1.0 • 15:15 IST",
        caption: "Industry mentors stress-testing live builds and reviewing technical defense pitches.",
      },
      {
        id: "mem-05",
        code: "SHOT 05 // PITCH FLOOR",
        title: "Final Vault Demo",
        category: "PHOTO ARCHIVE",
        mediaType: "image",
        mediaUrl: null,
        motif: "crane",
        timestamp: "NN 1.0 • 17:00 IST",
        caption: "Shortlisted squads pitching working prototypes live on the main stage.",
      },
      {
        id: "mem-06",
        code: "REEL 06 // FINALE",
        title: "Champions Crowned",
        category: "VIDEO REEL",
        mediaType: "video",
        mediaUrl: null,
        motif: "trophy",
        timestamp: "NN 1.0 • 18:30 IST",
        caption: "Trophy handoff, Royal Mint cash bounties, and closing crew celebration at SVCE.",
      },
      {
        id: "mem-07",
        code: "REEL 07 // BACKSTAGE",
        title: "Crew Check-In Montage",
        category: "RIBBON REEL",
        mediaType: "video",
        mediaUrl: null,
        motif: "vault",
        timestamp: "NN 1.0 • ARCHIVE CUT",
        caption: "Candid footage of ID verification, badge drops, and lab setup.",
      },
      {
        id: "mem-08",
        code: "SHOT 08 // LABS",
        title: "CSE Labs Overdrive",
        category: "RIBBON ARCHIVE",
        mediaType: "image",
        mediaUrl: null,
        motif: "sprint",
        timestamp: "NN 1.0 • ARCHIVE CUT",
        caption: "Wide shot across the lab rows during final commit lockdown.",
      },
    ],
  },

  sponsors: {
    eyebrow: "DOSSIER 06 // ALLIES & BACKERS",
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
    eyebrow: "DOSSIER 07 // INTEL & CLEARANCE",
    heading: "Frequently Asked Questions",
    subheading:
      "Search the intelligence archive for logistics, team rules, hardware provisions, and judging criteria.",
    items: [
      {
        id: "faq-1",
        category: "Eligibility",
        question: "Who is eligible to participate in NEURONEXUS 2.0?",
        answer:
          "NEUR₹ONEXUS 2.0 is an inter-college hackathon open to undergraduate students from all recognized colleges and universities. Valid college student ID is mandatory at check-in.",
      },
      {
        id: "faq-2",
        category: "Team",
        question: "What is the required team size?",
        answer:
          "Every crew must have a fixed team size of exactly 4 undergraduate members. Inter-department and cross-college teams are welcome, and no participant may belong to more than one crew.",
      },
      {
        id: "faq-3",
        category: "Logistics",
        question: "How does the two-phase registration and fee process work?",
        answer:
          "Phase 1 is a 100% free online screening round—inter-college teams of 4 register and submit their domain/idea blueprint online (not at SVCE). Organizers evaluate Phase 1 submissions and shortlist selected teams for Phase 2 registration fee payment and the final 8-hour on-campus hackathon at SVCE.",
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
        question: "What should our crew bring to the venue?",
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
    eyebrow: "DOSSIER 08 // CREW ENLISTMENT",
    heading: "Ready To Breach The Vault?",
    subheading:
      "Phase 1 is a completely free online screening round for inter-college teams of 4. Submit your crew details and initial domain/idea online—shortlisted teams proceed to Phase 2 fee payment and the final 8-hour on-campus hackathon.",
    ctaLabel: "REGISTER TEAM (PHASE 1 — FREE)",
    minMembers: 4,
    maxMembers: 4,
    feeLabel: "Phase 1: Free (Online Screening) · Phase 2: Fee for Shortlisted Teams Only",
    slotsLabel: "Limited to Top 60 Crews",
    checklist: [
      "Fixed crew of 4 undergraduate operatives (open to all colleges)",
      "Phase 1 is 100% online screening — select one problem blueprint and submit online",
      "Valid college student ID required for Phase 2 on-campus check-in",
    ],
  },

  contacts: {
    eyebrow: "DOSSIER 09 // COMMAND CHANNEL",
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
        name: "Arun",
        role: "Student Coordinator",
        phone: "+91 78453 47903",
        email: "Know-i@svce.ac.in",
      },
      {
        name: "Madushree",
        role: "Student Coordinator",
        phone: "+91 90423 77217",
        email: "Know-i@svce.ac.in",
      },
    ],
  },

  footer: {
    summary:
      "NEUR₹ONEXUS 2.0 is the annual 8-hour inter-college hackathon hosted by Know-I Club, Department of Computer Science and Engineering at Sri Venkateswara College of Engineering (SVCE), Sriperumbudur.",
    socials: [
      { label: "Email", href: "mailto:knowi.cse@svce.ac.in", icon: "mail" },
    ],
    copyright:
      "© 2027 NEURONEXUS 2.0 · KNOW-I, Dept. of CSE, Sri Venkateswara College of Engineering (SVCE). All rights reserved.",
  },
};
