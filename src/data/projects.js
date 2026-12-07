// Default project catalogue. Admin-added projects layer on top of this list
// and are stored locally, then rendered by the same component.
export const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: "Accredit.vip",
    tagline: "Event infrastructure platform",
    category: "Event Tech",
    year: "2026",
    role: "Full-stack developer · WristbandsNG",
    description:
      "A premium event infrastructure platform for invitation distribution, guest management, QR accreditation, and public event discovery.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "ShadCN UI",
      "FastAPI",
      "SQLAlchemy",
      "Supabase",
      "Redis",
      "Celery",
      "Twilio",
      "Paystack",
    ],
    repo_url: "",
    live_url: "https://accredit.vip",
    img: "/projects/accredit.jpg",
    live_events: [
      {
        title: "Warri Again? The Grand Spectacle (26th Edition)",
        meta: "Concert · Eko Convention Centre, Lagos · Dec 2026",
        url: "https://accredit.vip/events/105",
        img: "/projects/accredit-warriagain.jpg",
      },
      {
        title: "BLACK MARKET Movie World Record Attempt",
        meta: "Movie · Tafawa Balewa Square, Lagos · Sep 2026",
        url: "https://accredit.vip/events/77",
        img: "/projects/accredit-blackmarket.jpg",
      },
      {
        title: "OBI's HOUSE",
        meta: "Party · Hakuna Matata Theme Park, Lagos · Nov 2026",
        url: "https://accredit.vip/events/106",
        img: "/projects/accredit-obihouse.jpg",
      },
    ],
    readme: {
      overview:
        "Architected a multi-portal system covering an Organizer Portal, Admin Portal, public web app, messaging worker, and QR verification service.",
      features: [
        "Multi-channel invite delivery over WhatsApp, SMS, and email",
        "Signed QR code generation and venue verification",
        "RSVP tracking with role-based access control and row-level security",
        "Audit logging across organizer and admin actions",
        "Public event discovery layer with ticketing and venue maps",
        "Private weddings, birthdays, and corporate celebrations through invite-only pages",
        "Payments via Paystack and Flutterwave",
      ],
      highlights:
        "Built across Next.js, FastAPI, Supabase PostgreSQL, Redis + Celery, and three messaging providers: one platform, five coordinated services. Live events run on it, from Warri Again? The Grand Spectacle to BLACK MARKET's world record attempt.",
    },
  },
  {
    id: 2,
    title: "Wedding RSVP & Accreditation",
    tagline: "400+ guest traditional Igbo wedding",
    category: "Event Tech",
    year: "2026",
    role: "Solo build · WristbandsNG",
    description:
      "End-to-end guest management for a 400+ guest wedding: AI-cleaned guest data, automated invitations, QR access passes, and live venue check-in.",
    tech: ["Python", "FastAPI", "React", "SQLite", "Groq", "LLaMA 3", "Twilio"],
    repo_url: "",
    live_url: "",
    img: "",
    readme: {
      overview:
        "Designed and delivered the full system, from database schema and REST API to the React admin experience and production deployment on cPanel.",
      features: [
        "AI-powered guest data cleaning with Groq / LLaMA 3",
        "Automated WhatsApp and email invitations via Twilio",
        "Animated QR code access passes",
        "Real-time admin dashboard with bulk send",
        "CSV and XLSX guest upload with delivery tracking",
        "Venue check-in flow for event day",
      ],
      highlights:
        "Handled a live 400+ guest event end to end on a small, self-owned stack.",
    },
  },
  {
    id: 3,
    title: "Golden Morn “Spin the Wheel”",
    tagline: "Tablet-first field activation PWA",
    category: "Event Tech",
    year: "2026",
    role: "Solo build · WristbandsNG × Nestlé",
    description:
      "A field activation PWA for Nestlé Golden Morn: GPS agent check-in, participant registration, a weighted spin wheel, and a nine-tab operations dashboard.",
    tech: [
      "React",
      "Vite",
      "Zustand",
      "Recharts",
      "Leaflet",
      "FastAPI",
      "PostgreSQL",
      "JWT",
      "Groq",
    ],
    repo_url: "",
    live_url: "",
    img: "",
    readme: {
      overview:
        "Built for brand agents working in the field on tablets, with offline capability and a full operations back office.",
      features: [
        "GPS-based agent check-in",
        "Participant registration at activation points",
        "Canvas-drawn animated spin wheel with weighted reward probability",
        "Nine-tab admin dashboard with agent CRUD",
        "Demographic analytics and map view of activations",
        "Groq-powered AI panel for campaign summaries and anomaly detection",
        "Offline-capable PWA installed on tablets",
      ],
      highlights:
        "Weighted probability logic drawn on Canvas, deployed as an offline PWA on cPanel.",
    },
  },
  {
    id: 4,
    title: "MathGenius",
    tagline: "AI mathematics learning platform",
    category: "AI & Agents",
    year: "2026",
    role: "Solo build",
    description:
      "A full-stack maths learning platform for Nigerian students preparing for WAEC, JAMB, NECO, BECE, and NABTEB: AI tutoring, CBT practice, and progress tracking.",
    tech: [
      "Python",
      "FastAPI",
      "Groq",
      "Qdrant",
      "SymPy",
      "React 19",
      "Tailwind CSS 4",
      "Supabase",
    ],
    repo_url: "https://github.com/Farfesadee",
    live_url: "https://mathgenius.guru",
    img: "/projects/mathgenius.jpg",
    readme: {
      overview:
        "Architected a RAG pipeline over real textbook PDFs: ingestion, embedding, retrieval, and curriculum-aligned answers through Groq inference.",
      features: [
        "AI solver with step-by-step explanations using Groq LLMs + SymPy",
        "AI tutor answering at the student's level, grounded in textbook content",
        "CBT module with timed MCQs, auto-marking, and difficulty classification",
        "Past questions across five Nigerian exam bodies with filtering",
        "Theory practice with model-answer comparison",
        "XP, streaks, leaderboards, battle mode, and study groups",
        "Dashboard with topic mastery, weak topics, and weekly reports",
        "AI-generated study planner and PWA offline support",
      ],
      highlights:
        "Combines symbolic computation with retrieval-grounded generation so answers are both exact and explainable.",
    },
  },
  {
    id: 5,
    title: "TechVault VEGA",
    tagline: "Multilingual agentic RAG support agent",
    category: "AI & Agents",
    year: "2025",
    role: "Full-stack build · 10Alytics hackathon",
    description:
      "An agentic RAG customer support chatbot for a tech e-commerce store, where Gemini decides which tool to call before answering, with voice input in six languages.",
    tech: ["Python", "FastAPI", "Google Gemini", "FAISS", "React", "Tailwind CSS"],
    repo_url: "https://github.com/Farfesadee",
    live_url: "",
    img: "",
    readme: {
      overview:
        "Built as a hackathon submission with a tool-using agent at its core rather than a single-shot prompt.",
      features: [
        "Four agent tools: FAISS semantic search, order tracking by ID, product recommendation, and human escalation",
        "Six languages: English, Yoruba, Hausa, Igbo, Nigerian Pidgin, French",
        "Multilingual voice input via the Web Speech API",
        "Password-protected admin dashboard with live analytics",
        "Session viewer, message logs, tool-usage charts, language distribution",
      ],
      highlights:
        "The agent chooses its own tool path per message; the admin layer makes those decisions observable.",
    },
  },
  {
    id: 6,
    title: "ForexGPT",
    tagline: "AI-powered forex trading platform",
    category: "AI & Agents",
    year: "2025",
    role: "Backend developer · team of 8",
    description:
      "A forex trading platform built in a three-week agile sprint by four full-stack and four AI engineers, with a fine-tuned model behind the assistant.",
    tech: ["Python", "FastAPI", "Supabase", "LangChain", "Google Gemini", "Mistral 7B"],
    repo_url: "https://github.com/Farfesadee",
    live_url: "",
    img: "",
    readme: {
      overview:
        "Owned the FastAPI backend and authentication layer while coordinating with AI engineers on model integration.",
      features: [
        "Authentication middleware with protected routes",
        "Signal extraction, AI mentor, code generation, backtesting, and quant finance modules",
        "Fine-tuned Mistral 7B integration via the Hugging Face Inference API",
        "Supabase PostgreSQL data layer with row-level security",
        "Git branch workflow with pull requests and team code review",
      ],
      highlights:
        "Shipped five backend modules in three weeks as part of an eight-person team.",
    },
  },
  {
    id: 7,
    title: "Live Bible STT",
    tagline: "Offline speech-to-text verse lookup",
    category: "AI & Agents",
    year: "2025",
    role: "Solo build",
    description:
      "An offline application that listens for spoken Bible references and retrieves matching verses in real time, with no internet connection required.",
    tech: ["Python", "Faster-Whisper", "FAISS", "Web Speech API", "OBS"],
    repo_url: "https://github.com/Farfesadee",
    live_url: "",
    img: "",
    readme: {
      overview:
        "A full local pipeline: verse flattening, embedding generation, FAISS index building, microphone capture, speech-to-text inference, and semantic search.",
      features: [
        "Local Faster-Whisper transcription with no network dependency",
        "Semantic vector search over an embedded Bible corpus",
        "Real-time verse retrieval from spoken references",
        "Text output consumed by OBS Studio as a live overlay",
      ],
      highlights:
        "Runs entirely on-device, designed for live church presentations where connectivity cannot be assumed.",
    },
  },
  {
    id: 8,
    title: "Expense Tracker",
    tagline: "Auth-protected full-stack tracker",
    category: "Full-Stack",
    year: "2025",
    role: "Solo build",
    description:
      "An expense tracker with authentication and persistent storage, built to practise full-stack architecture and protected routes.",
    tech: ["React", "FastAPI", "MySQL"],
    repo_url: "https://github.com/Farfesadee/My_React/tree/master/Mini_Project_1",
    live_url: "",
    img: "",
    readme: {
      overview: "Secure expense tracking with backend persistence and API-driven data flow.",
      features: [
        "User authentication and protected routes",
        "API-based data storage",
        "Filtering and category-based views",
      ],
      highlights: "An early full-stack build that established the auth and API patterns used later.",
    },
  },
  {
    id: 9,
    title: "Foodie",
    tagline: "Responsive restaurant landing page",
    category: "Frontend",
    year: "2024",
    role: "Solo build",
    description:
      "A static restaurant design image turned into a responsive, semantic HTML and CSS website.",
    tech: ["HTML", "CSS"],
    repo_url: "https://github.com/Eleventh-landlord/Foodie.git",
    live_url: "",
    img: "",
    readme: {
      overview: "A layout-accuracy exercise: mobile-first responsive structure with clean CSS.",
      features: ["Mobile-first responsive layout", "Semantic HTML structure", "Clean, minimal CSS"],
      highlights: "Where the frontend fundamentals were sharpened.",
    },
  },
  {
    id: 10,
    title: "Flaring",
    tagline: "Invite-only network for people who build",
    category: "Full-Stack",
    year: "2026",
    role: "Solo build",
    description:
      "A quiet social network for people who build. Anyone can read, while vouched contributors post, reply, and start topics across Flares, Embers, Beams, and Sparks.",
    tech: [],
    repo_url: "",
    live_url: "https://flaring.myspaak.com",
    img: "/projects/flaring.jpg",
    readme: {
      overview:
        "Built a deliberately quiet alternative to algorithmic social feeds, organised around long-form ideas rather than engagement loops.",
      features: [
        "Flares, Embers, Beams, and Sparks as first-class post types",
        "Read free, contribute by invitation: only vouched accounts can post or reply",
        "Weekly Flare editorial feature with a public archive",
        "No ads and no algorithm: a chronological, high-signal feed",
        "Topics and conversations with save and share tools",
      ],
      highlights:
        "High signal, low noise, and no open sign-ups: access is earned through an invite or a vouch.",
    },
  },
];
