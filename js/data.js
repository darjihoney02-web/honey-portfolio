/**
 * Verified Portfolio Data — Honey Darji (v2 Editorial Redesign)
 * Every claim respects explicit user corrections & verified GitHub repositories.
 */

window.PORTFOLIO_DATA = {
  focusAreas: [
    {
      id: "web",
      index: "01",
      title: "Web Development",
      subtitle: "Responsive interfaces & APIs",
      kicker: "01 · Core Build Track",
      heading: "Semantic frontends connected to real backends.",
      description:
        "I build accessible, mobile-first interfaces with HTML5, CSS3, and vanilla JavaScript — and expand them with Express REST APIs, authentication flows, and persistent databases.",
      points: [
        "Responsive layouts built without heavy frameworks",
        "CRUD REST API endpoints with validation (Express 5)",
        "User-scoped authentication via Supabase Auth JWT",
        "Clean version control and GitHub Pages publishing"
      ],
      tools: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express 5", "Supabase"],
      ctaLabel: "See PocketPal case study",
      ctaTarget: "#work"
    },
    {
      id: "ai",
      index: "02",
      title: "Artificial Intelligence",
      subtitle: "Applied NLP & explainability",
      kicker: "02 · Exploration Track",
      heading: "Practical ML prototypes you can inspect and understand.",
      description:
        "Rather than treating AI as a black box, I explore classical NLP pipelines, prompt engineering, and readable explanations that show why a model produced its output.",
      points: [
        "TF-IDF vectorization with unigrams and bigrams",
        "Multinomial Naive Bayes classification in Scikit-learn",
        "Rule-based urgency, phishing & promotional signals",
        "Ongoing AI literacy and prompt-design practice"
      ],
      tools: ["Python", "Scikit-learn", "TF-IDF", "Naive Bayes", "Streamlit", "Prompt Engineering"],
      ctaLabel: "See SpamShield AI",
      ctaTarget: "#work"
    },
    {
      id: "programming",
      index: "03",
      title: "Programming",
      subtitle: "Logic, Python, C++ & SQL",
      kicker: "03 · Foundation Track",
      heading: "Steady fundamentals across coursework and challenges.",
      description:
        "Strengthening structured thinking, problem decomposition, and clean coding habits across BCA subjects, competitive programming events, and hands-on repositories.",
      points: [
        "Python scripting for ML prototypes & data prep",
        "C++ and Data Structures coursework foundations",
        "SQL / PostgreSQL table modeling & queries",
        "Participation in coding & hackathon sprints"
      ],
      tools: ["Python", "JavaScript", "C++", "SQL", "DSA"],
      ctaLabel: "View academic record",
      ctaTarget: "#about"
    },
    {
      id: "uiux",
      index: "04",
      title: "UI/UX Design",
      subtitle: "Hierarchy, layout & a11y",
      kicker: "04 · Design Track",
      heading: "Thoughtful interfaces that prioritize clarity over clutter.",
      description:
        "Designing legible typography scales, balanced whitespace, accessible contrast, and smooth micro-interactions that help projects feel calm, cohesive, and easy to navigate.",
      points: [
        "Consistent color tokens, spacing & typography",
        "Keyboard navigation, focus rings & ARIA states",
        "Dark/light theming with CSS custom properties",
        "Interface planning and early wireframes in Figma"
      ],
      tools: ["Figma", "CSS Grid & Flex", "Semantic HTML", "Accessibility", "SEO Basics"],
      ctaLabel: "See AI-WebForge",
      ctaTarget: "#work"
    },
    {
      id: "data",
      index: "05",
      title: "Data Analysis",
      subtitle: "Charts & readable insights",
      kicker: "05 · Analytics Track",
      heading: "Turning raw rows into clear, interactive visual summaries.",
      description:
        "Learning how to clean structured CSV data and present patterns through lightweight interactive charts in both Python and browser-based web apps.",
      points: [
        "CSV ingestion and bulk row analysis with Pandas",
        "Interactive session dashboards using Plotly",
        "Personal spending visuals built with Chart.js",
        "Clear labeling without inflated metrics"
      ],
      tools: ["Pandas", "Plotly", "Chart.js", "CSV Workflows"],
      ctaLabel: "Explore skills band",
      ctaTarget: "#skills"
    }
  ],

  skillsRowA: [
    { abbr: "HT", name: "HTML5", meta: "Semantic markup · Used in repos", direct: true },
    { abbr: "CS", name: "CSS3", meta: "Grid, Flex, tokens · Used in repos", direct: true },
    { abbr: "JS", name: "JavaScript (ES6+)", meta: "DOM & async fetch · Used in repos", direct: true },
    { abbr: "PY", name: "Python", meta: "NLP & Streamlit · Used in repos", direct: true },
    { abbr: "ST", name: "Streamlit", meta: "ML web UI · Used in repos", direct: true },
    { abbr: "CH", name: "Chart.js", meta: "Spending visuals · PocketPal", direct: true },
    { abbr: "GT", name: "Git & GitHub", meta: "Repos & Pages · Used daily", direct: true },
    { abbr: "UI", name: "UI/UX Principles", meta: "Layout & hierarchy · Applied", direct: true }
  ],

  skillsRowB: [
    { abbr: "EX", name: "Node.js & Express 5", meta: "REST API · PocketPal backend", direct: false },
    { abbr: "SB", name: "Supabase", meta: "Auth JWT & Postgres · PocketPal", direct: false },
    { abbr: "SK", name: "Scikit-learn", meta: "TF-IDF & Naive Bayes · Prototype", direct: false },
    { abbr: "PD", name: "Pandas & Plotly", meta: "Data & charts · SpamShield", direct: false },
    { abbr: "C+", name: "C++", meta: "Coursework & problem solving", direct: false },
    { abbr: "SQ", name: "SQL / PostgreSQL", meta: "Data modeling · Developing", direct: false },
    { abbr: "FG", name: "Figma", meta: "Wireframes & UI planning", direct: false },
    { abbr: "AI", name: "AI Literacy & Prompts", meta: "Ongoing exploration", direct: false }
  ],

  skillGroups: [
    {
      title: "Frontend Development",
      subtitle: "Applied directly in PocketPal & portfolio builds",
      items: [
        { name: "HTML5", direct: true },
        { name: "CSS3", direct: true },
        { name: "JavaScript (ES6+)", direct: true },
        { name: "Responsive Design", direct: true },
        { name: "Chart.js", direct: true }
      ]
    },
    {
      title: "Programming & Backend",
      subtitle: "Core coursework and REST API practice",
      items: [
        { name: "Python", direct: true },
        { name: "Node.js", direct: false },
        { name: "Express 5", direct: false },
        { name: "C++", direct: false },
        { name: "SQL / PostgreSQL", direct: false },
        { name: "DSA Foundations", direct: false }
      ]
    },
    {
      title: "AI & Data",
      subtitle: "Applied NLP prototype and visualization",
      items: [
        { name: "AI Literacy", direct: true },
        { name: "Streamlit", direct: true },
        { name: "Scikit-learn", direct: false },
        { name: "TF-IDF & Naive Bayes", direct: false },
        { name: "Pandas & Plotly", direct: false },
        { name: "Prompt Engineering", direct: false }
      ]
    },
    {
      title: "Design & Tools",
      subtitle: "Workflow, UI craft, and version control",
      items: [
        { name: "Git & GitHub", direct: true },
        { name: "GitHub Pages", direct: true },
        { name: "UI/UX Principles", direct: true },
        { name: "VS Code", direct: true },
        { name: "Figma", direct: false },
        { name: "SEO Basics", direct: false }
      ]
    }
  ],

  projects: [
    {
      id: "pocketpal",
      num: "01 / 04",
      stat: "Full-Stack",
      statSub: "Frontend + Express 5 + Supabase",
      kicker: "Web Development",
      category: "web",
      status: "In Progress",
      pillClass: "pill-info",
      theme: "pocketpal",
      previewBadge: "Interactive UI Concept",
      title: "PocketPal — Smart Expense Tracker",
      summary:
        "A personal expense tracking app designed to record everyday spending, organize categories, manage budgets, and visualize trends — backed by a REST API and Supabase Auth.",
      problem:
        "Daily spending is easy to lose track of without a clean, centralized view of categories and budgets.",
      role:
        "Solo repository owner — built the responsive frontend, Express 5 REST API, and Supabase integration.",
      tech: ["HTML5", "CSS3", "JavaScript", "Chart.js", "Node.js", "Express 5", "Supabase"],
      highlights: [
        "Protected CRUD endpoints: GET, POST, PUT, DELETE /api/expenses.",
        "Supabase Auth JWT verification scoping every expense record to its authenticated user.",
        "Dedicated budget interface, category grouping, and Chart.js spending visualizations.",
        "Environment-variable separation keeps Supabase secret keys strictly on the backend."
      ],
      note:
        "Honesty note: Frontend is live on GitHub Pages and the Express + Supabase backend is implemented in the repository. Further testing and production hardening are ongoing.",
      githubUrl: "https://github.com/darjihoney02-web/pocketpal",
      demoUrl: "https://darjihoney02-web.github.io/pocketpal/",
      demoLabel: "Live Demo"
    },
    {
      id: "spamshield",
      num: "02 / 04",
      stat: "NLP / ML",
      statSub: "Explainable Spam Classifier",
      kicker: "AI / Machine Learning",
      category: "ai",
      status: "Prototype",
      pillClass: "pill-hot",
      theme: "spamshield",
      previewBadge: "Client-Side Signal Demo",
      title: "SpamShield AI — Explainable Spam Detector",
      summary:
        "An interactive Python + Streamlit app that classifies messages using TF-IDF and Multinomial Naive Bayes while surfacing trigger terms and phishing, urgency, or promotional cues.",
      problem:
        "Silent spam filters rarely explain why a message was flagged, leaving users unsure what looks suspicious.",
      role:
        "Published modular repository separating UI (app.py), ML pipeline (model.py), and formatting helpers (utils.py).",
      tech: ["Python", "Streamlit", "Scikit-learn", "TF-IDF", "Naive Bayes", "Pandas", "Plotly"],
      highlights: [
        "Single-message prediction with spam/ham probability scores and risk-level tiers.",
        "Explainability layer highlighting top TF-IDF terms plus urgency, phishing, and promo signals.",
        "Interactive Plotly analytics dashboard and session review log.",
        "Bulk CSV upload for analyzing multiple messages at once."
      ],
      note:
        "Honesty note: The dataset.csv bundled in the public repo is a compact 12-row sample (6 ham, 6 spam), so accuracy percentages are intentionally omitted. The interactive widget on this card is a lightweight JS keyword preview, not the live Python ML backend.",
      githubUrl: "https://github.com/darjihoney02-web/AI-Spam-Detector",
      demoUrl: "https://ai-spam-detector-pwcgtj6xuyded9guup4m6d.streamlit.app/",
      demoLabel: "Live Demo"
    },
    {
      id: "webforge",
      num: "03 / 04",
      stat: "Challenge",
      statSub: "Portfolio-Building Entry",
      kicker: "UI/UX & Frontend",
      category: "ui",
      status: "Completed",
      pillClass: "pill-ok",
      theme: "webforge",
      previewBadge: "Theme Toggle Illustration",
      title: "AI-WebForge Portfolio",
      summary:
        "An earlier single-page developer portfolio created for the AI-WebForge portfolio-building challenge — featuring dark/light theming, canvas visuals, and a keyword Q&A helper.",
      problem:
        "Presenting early skills, coursework, and exploration under a structured portfolio-building challenge.",
      role:
        "Designed and built the standalone HTML/CSS/JavaScript website and deployed it to GitHub Pages.",
      tech: ["HTML5", "CSS3", "JavaScript", "Canvas API", "GitHub Pages"],
      highlights: [
        "Dark and light theme switching powered by CSS custom properties.",
        "Rule-based keyword assistant helping visitors jump to sections.",
        "Lightweight HTML5 canvas particle backdrop and scroll-reveal animations.",
        "Important clarification: AI-WebForge was a portfolio-building challenge, not a hackathon."
      ],
      note:
        "Verification note: Unverified award, rank, score, and participant-count claims from the older README are intentionally omitted here pending independent evidence.",
      githubUrl: "https://github.com/darjihoney02-web/Webforge_portfolio",
      demoUrl: "https://darjihoney02-web.github.io/Webforge_portfolio/",
      demoLabel: "Live Archive"
    },
    {
      id: "vendorgo",
      num: "04 / 04",
      stat: "Concept",
      statSub: "No Public Codebase Yet",
      kicker: "Product Ideation",
      category: "concept",
      status: "Concept",
      pillClass: "pill-warn",
      theme: "vendorgo",
      previewBadge: "Concept Flow Diagram",
      title: "VendorGo — Local Vendor Digital Concept",
      summary:
        "A product concept exploring how local vendors and micro-retailers could establish a simple online presence using low-friction onboarding and WhatsApp-friendly catalogue flows.",
      problem:
        "Small local sellers often lack affordable, easy-to-use tools to share product listings digitally.",
      role:
        "Early ideation and workflow concept referenced in the WebForge portfolio (no public source code published).",
      tech: ["Product Ideation", "UI/UX Flow", "WhatsApp Concept", "Web Basics"],
      highlights: [
        "Focuses on low-barrier onboarding without complex dashboard training.",
        "Explores simple digital catalogues paired with familiar messaging workflows.",
        "Presented strictly as an ideation-stage concept."
      ],
      note:
        "Verification note: Earlier unverified metrics and claims regarding deployment, field testing, live WhatsApp API integration, latency, and vendor counts have been completely excluded.",
      githubUrl: null,
      demoUrl: null,
      demoLabel: null
    }
  ],

  journey: [
    {
      step: "01",
      when: "2025",
      title: "Started BCA at CHARUSAT — CMPICA",
      description:
        "Enrolled at CHARUSAT University (CMPICA) in 2025, building foundations in programming, web technologies, and joining Nirman Club as a Member."
    },
    {
      step: "02",
      when: "2025 — 2026",
      title: "Academic Milestones",
      description:
        "Earned 8.64 CGPA in Semester 1, followed by 9.09 SGPA and 2nd Rank in Semester 2."
    },
    {
      step: "03",
      when: "Competition",
      title: "PU-CODE Hackathon",
      description:
        "Participated in the PU-CODE 3.0 competitive coding hackathon at Parul University, practicing logic-driven problem solving under time pressure."
    },
    {
      step: "04",
      when: "April 2026",
      title: "PocketPal & SpamShield AI",
      description:
        "Published the initial PocketPal repository and built the modular Python + Streamlit SpamShield AI prototype on GitHub."
    },
    {
      step: "05",
      when: "Oct — Dec 2026",
      title: "WebForge & Full-Stack Expansion",
      description:
        "Submitted the AI-WebForge portfolio challenge (October), expanded PocketPal with Express 5 + Supabase Auth (December), and rebuilt this portfolio."
    }
  ],

  activities: [
    {
      title: "Smart India Hackathon (SIH)",
      detail: "Hackathon participation focused on real-world problem solving."
    },
    {
      title: "36-Hr Orchestrate Hackathon",
      detail: "Collaborative 36-hour hackathon sprint."
    },
    {
      title: "Innovation Nexus",
      detail: "Poster competition exploring technical ideas."
    },
    {
      title: "CMPICA Web Designing",
      detail: "College web designing competition at CHARUSAT."
    },
    {
      title: "AI-WebForge",
      detail: "Portfolio-building challenge focused on designing and publishing a personal developer site."
    },
    {
      title: "Seva First Innovation Challenge",
      detail: "Registered and participated in the innovation challenge."
    },
    {
      title: "Tech-Tonic & GDG Hackathon",
      detail: "Team prototyping and developer community hackathon participation."
    },
    {
      title: "Future Clash AI Quiz & Youth Day",
      detail: "Participated in Techedge AI quiz and CHARUSAT National Youth Day pitching."
    },
    {
      title: "PU-CODE 3.0 (Parul University)",
      detail: "Competitive coding hackathon focused on logic-driven problem solving."
    },
    {
      title: "HackTheRank",
      detail: "Competitive programming event participation."
    }
  ],

  quickAnswers: [
    {
      keys: ["pocket", "expense", "finance", "supabase", "express", "full-stack", "fullstack"],
      answer: "<strong>PocketPal</strong> is Honey's ongoing full-stack expense tracker built with HTML/CSS/JS, Chart.js, Node.js/Express 5, and Supabase Auth/PostgreSQL.",
      label: "View Case Study",
      href: "#work"
    },
    {
      keys: ["spam", "shield", "ml", "nlp", "python", "streamlit", "ai"],
      answer: "<strong>SpamShield AI</strong> is a working Python + Streamlit prototype using TF-IDF and Naive Bayes with explainable trigger-word and phishing/urgency cues.",
      label: "View Case Study",
      href: "#work"
    },
    {
      keys: ["academic", "cgpa", "sgpa", "rank", "grade", "score", "result", "sem"],
      answer: "Verified academics: <strong>Sem 1 CGPA: 8.64</strong>, <strong>Sem 2 SGPA: 9.09</strong>, and <strong>Sem 2: 2nd Rank</strong> (no overall CGPA estimated).",
      label: "Academic Bento",
      href: "#about"
    },
    {
      keys: ["nirman", "club", "role", "college", "charusat", "cmpica", "bca", "2025"],
      answer: "Honey studies <strong>BCA at CHARUSAT University — CMPICA (2025–Present)</strong> and serves as a <strong>Member</strong> of the Nirman Club.",
      label: "About Honey",
      href: "#about"
    },
    {
      keys: ["webforge", "challenge", "portfolio"],
      answer: "<strong>AI-WebForge</strong> was a <strong>portfolio-building challenge</strong> (not a hackathon). Unverified placement/participant-count claims are intentionally omitted.",
      label: "See WebForge",
      href: "#work"
    },
    {
      keys: ["vendor", "vendorgo", "whatsapp"],
      answer: "<strong>VendorGo</strong> is currently presented strictly as a product <strong>concept</strong> for local vendors — no unverified deployment or metric claims are shown.",
      label: "See Concept",
      href: "#work"
    },
    {
      keys: ["skill", "stack", "tech", "tool", "figma", "c++", "sql"],
      answer: "Honey works with <strong>HTML5, CSS3, JavaScript, Python, Streamlit</strong> and is building experience in <strong>Node.js, Express 5, Supabase, Scikit-learn, C++, SQL & Figma</strong>.",
      label: "View Stack Band",
      href: "#skills"
    },
    {
      keys: ["contact", "email", "hire", "github", "linkedin", "reach"],
      answer: "Reach Honey directly at <strong>honeydarji02@gmail.com</strong>, on GitHub (<strong>darjihoney02-web</strong>), or LinkedIn.",
      label: "Jump to Contact",
      href: "#contact"
    }
  ]
};
