// Single source of truth for everything shown on the site.
// Content mirrors the current CV (AI/ML Engineer · Full-Stack Developer).

export const profile = {
  name: "Omodolapo Odunayo Odushile",
  displayName: "Omodolapo Odushile",
  monogram: "OO",
  headline: "AI/ML Engineer & Full-Stack Developer",
  roles: [
    "AI/ML Engineer",
    "Agentic RAG & LLM Developer",
    "Full-Stack Product Engineer",
    "FastAPI Backend Developer",
    "Data Annotator & AI Trainer",
  ],
  location: "Lagos, Nigeria",
  timezone: "WAT · UTC+1",
  availability: "Open to junior AI and full-stack engineering roles",
  availabilityShort: "Open to work",
  email: "odushileomodolapo1995@gmail.com",
  phone: "+234 810 114 3265",
  phoneDial: "+2348101143265",
  whatsapp: "https://wa.me/2348101143265",
  github: "https://github.com/Farfesadee",
  githubRepos: "https://github.com/Farfesadee?tab=repositories",
  linkedin: "https://www.linkedin.com/in/omodolapo-odushile-8a9494383",
  livePortfolio: "https://my-portfolio-lac-nine-73.vercel.app",
  resume: "/resume.pdf",
  summary:
    "AI/ML engineer and full-stack developer with hands-on experience building production-grade AI applications. Completed a 7-month intensive Generative AI fellowship and delivered real systems across agentic RAG, LLM integration, full-stack web development, and data annotation.",
  intro:
    "I build AI systems that hold up outside the demo: grounded retrieval, tool-using agents, and the FastAPI and React applications around them. My work runs from an event platform handling 400+ guests to a maths tutor that solves and explains problems step by step.",
  focus:
    "Currently focused on agentic RAG, LLM tooling, and production full-stack delivery in growth-focused teams.",
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Yoruba", level: "Fluent" },
    { name: "Spanish", level: "Basic" },
  ],
};

export const stats = [
  { value: "7", label: "Production systems shipped", note: "AI, events, education" },
  { value: "28", label: "Public repositories", note: "Python · AI · full-stack" },
  { value: "400+", label: "Guests onboarded", note: "RSVP & accreditation" },
  { value: "7", label: "Month AI fellowship", note: "10Alytics · AI track" },
];

export const capabilities = [
  {
    title: "AI systems & agents",
    icon: "agent",
    summary:
      "Agentic RAG, tool-using LLM workflows, and vector search that keep answers grounded in real data.",
    points: ["LangChain · LangGraph", "FAISS · Qdrant · Chroma", "Gemini · Groq · Claude"],
  },
  {
    title: "Full-stack engineering",
    icon: "stack",
    summary:
      "FastAPI services and React interfaces designed together: schema, auth, and UI shipped as one product.",
    points: ["Python · FastAPI", "React · Tailwind CSS", "Supabase · PostgreSQL · MySQL"],
  },
  {
    title: "Data & model quality",
    icon: "data",
    summary:
      "Annotation, labelling guidelines, and review cycles that make training data consistent and useful.",
    points: ["NLP dataset annotation", "African-language corpora", "Quality review workflows"],
  },
  {
    title: "Integrations & automation",
    icon: "automation",
    summary:
      "Payments, messaging, QR accreditation, and background jobs wired into systems people depend on.",
    points: ["Twilio · Termii · Africa's Talking", "Paystack · Flutterwave", "Redis · Celery"],
  },
];

export const experience = [
  {
    role: "AI / Full-Stack Developer",
    company: "WristbandsNG",
    period: "May 2026 - Present",
    location: "Lagos, Nigeria",
    summary:
      "Building AI-powered event and activation products for The Wristband Company, from database schema to deployed frontend.",
    points: [
      "Designed and delivered a complete wedding RSVP and accreditation system for a 400+ guest traditional Igbo wedding: AI-assisted guest data cleaning with Groq/LLaMA 3, automated WhatsApp and email invitations via Twilio, animated QR access passes, a real-time admin dashboard with bulk send, CSV/XLSX upload, delivery tracking, and venue check-in. Built with Python (FastAPI), React, SQLite, and deployed to cPanel.",
      "Built a tablet-first field activation PWA for Nestlé Golden Morn's “Spin the Wheel” campaign: GPS agent check-in, participant registration, a Canvas-drawn weighted spin wheel, and a 9-tab admin dashboard with agent CRUD, demographic analytics, map view, and a Groq-powered AI panel for campaign summaries and anomaly detection. Built with React (Vite, Zustand, Recharts, Leaflet), FastAPI, PostgreSQL, and JWT auth.",
      "Built Accredit.vip, a premium event infrastructure platform spanning an Organizer Portal, Admin Portal, public event discovery app, messaging worker, and QR verification service: Next.js, TypeScript, Tailwind CSS and ShadCN UI on the front, FastAPI/SQLAlchemy/Alembic and Supabase PostgreSQL behind it, with Redis + Celery jobs, Twilio/Termii/Africa's Talking messaging, and Paystack/Flutterwave payments.",
    ],
  },
  {
    role: "Data Annotator",
    company: "Awarri",
    period: "Nov 2025 - Jan 2026",
    location: "Remote",
    summary:
      "Annotated and labelled AI training datasets supporting NLP and machine learning model development.",
    points: [
      "Applied annotation guidelines consistently and ran review cycles to protect data quality.",
      "Contributed to high-quality African language datasets supporting inclusive AI development.",
    ],
  },
  {
    role: "Social Media Manager",
    company: "Mr. & Mrs. Arigbede",
    period: "Jan 2024 - Sep 2024",
    location: "Remote · Canada",
    summary:
      "Ran content operations for a remote client across time zones.",
    points: [
      "Managed content calendars, scheduled posts, and tracked engagement metrics to improve online visibility.",
      "Coordinated digital assets and maintained professional communication in a fully remote setup.",
    ],
  },
  {
    role: "Corps Member (NYSC) - Mathematics Teacher",
    company: "Army Barrack Grammar School, Mokola",
    period: "2023 - 2024",
    location: "Ibadan, Nigeria",
    summary:
      "Taught Mathematics to secondary school students while supporting school administration.",
    points: [
      "Used structured, results-focused teaching methods to improve academic outcomes.",
      "Mentored students and supported school administrative activities.",
    ],
  },
  {
    role: "Leadership Development Trainee",
    company: "LEAP Africa",
    period: "Jan 2023 - Apr 2023",
    location: "Nigeria",
    summary:
      "Completed structured civic and leadership training.",
    points: [
      "Built skills in teamwork, advocacy, and social impact planning.",
    ],
  },
  {
    role: "Head Teacher",
    company: "Castle of Kings and Queens Montessori School",
    period: "2017 - 2018",
    location: "Sagamu, Nigeria",
    summary:
      "Led academic operations and supervised teaching staff.",
    points: [
      "Maintained curriculum standards and quality control across classrooms.",
      "Coordinated parent-teacher communication and school events.",
    ],
  },
];

export const education = [
  {
    title: "Generative AI Fellowship - AI Developer Track",
    school: "10Alytics AI Fellowship Programme",
    period: "Aug 2025 - Mar 2026",
    detail:
      "Seven-month intensive covering Python, HTML, CSS, JavaScript, React, Tailwind CSS, FastAPI, MySQL, Supabase, Firebase, Git/GitHub, deep learning, LangChain, LangGraph, RAG, and agentic RAG. Shipped multiple version-controlled full-stack and AI projects, collaborated in an agile remote team, and competed in a 10Alytics hackathon.",
  },
  {
    title: "B.Sc. (Ed.) Mathematics Education",
    school: "University of Ilorin",
    period: "2018 - 2023",
    detail: "Ilorin, Nigeria",
  },
  {
    title: "NCE - Economics / Mathematics",
    school: "College of Education, Ilemona",
    period: "2014 - 2017",
    detail: "Kwara State, Nigeria",
  },
];

export const certifications = [
  {
    title: "micro1 AI Interview Certification",
    issuer: "micro1",
    date: "Jul 2026",
    note: "Outstanding performance in micro1's AI interview.",
  },
  {
    title: "Certified Nomba Developer",
    issuer: "Nomba × DevCareer Hackathon",
    date: "Jun 2026",
    note: "Nomba developer certification.",
  },
  {
    title: "Mastercard Foundation Associates Program",
    issuer: "Mastercard Foundation × Jobberman",
    date: "May 2026",
    note: "Associates programme participant.",
  },
  {
    title: "Prep2Soar - Certificate of Achievement",
    issuer: "Jobberman Nigeria",
    date: "May 2026",
    note: "Self-awareness, growth mindset, emotional intelligence, work ethics, communication, critical thinking, digital safety, and time management.",
  },
  {
    title: "Generative AI Fellowship - Certificate of Completion",
    issuer: "10Alytics",
    date: "Dec 2025",
    note: "AI Developer track.",
  },
  {
    title: "10Alytics Hackathon Participant",
    issuer: "10Alytics",
    date: "2025",
    note: "Built and submitted TechVault VEGA, a full-stack agentic RAG application.",
  },
  {
    title: "Youth Leadership Development Programme",
    issuer: "LEAP Africa",
    date: "Apr 2023",
    note: "Certificate of participation, virtual programme.",
  },
];

export const focusStack = [
  {
    name: "Python · FastAPI",
    context: "Production APIs",
    detail: "Auth middleware, modular routes, Pydantic models, background jobs.",
  },
  {
    name: "Agentic RAG · LangChain",
    context: "AI systems",
    detail: "Tool-calling agents, FAISS/Qdrant retrieval, grounded answers.",
  },
  {
    name: "React · Tailwind CSS",
    context: "Product UI",
    detail: "Data-dense dashboards, PWAs, accessible component systems.",
  },
  {
    name: "Supabase · PostgreSQL",
    context: "Data layer",
    detail: "Relational schema, row-level security, pgvector, auth.",
  },
];

export const skillGroups = [
  {
    title: "AI & Machine Learning",
    tag: "Core",
    description: "Designing retrieval and agent workflows that stay grounded and testable.",
    skills: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Agentic RAG",
      "Tool-use agents",
      "ReAct agents",
      "Multi-agent systems",
      "Human-in-the-loop",
      "FAISS",
      "ChromaDB",
      "Qdrant",
      "Sentence Transformers",
      "Deep Learning",
      "Prompt engineering",
      "LLM integration",
    ],
  },
  {
    title: "LLM providers",
    tag: "Core",
    description: "Working across hosted and open models, including fine-tuned inference.",
    skills: [
      "Google Gemini",
      "Groq / LLaMA 3",
      "Claude",
      "OpenAI-compatible APIs",
      "Mistral 7B (Hugging Face)",
      "Faster-Whisper",
    ],
  },
  {
    title: "Backend",
    tag: "Production",
    description: "APIs and services built to be read, extended, and deployed.",
    skills: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Uvicorn",
      "Pydantic",
      "SQLAlchemy",
      "Alembic",
      "JWT authentication",
      "Celery",
    ],
  },
  {
    title: "Frontend",
    tag: "Production",
    description: "Interfaces for real operators: dashboards, forms, and field tools.",
    skills: [
      "React",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "Zustand",
      "Recharts",
      "Leaflet",
      "ShadCN UI",
    ],
  },
  {
    title: "Data & storage",
    tag: "Working",
    description: "Schemas, auth, and persistence across relational and document stores.",
    skills: [
      "PostgreSQL",
      "Supabase (pgvector, RLS)",
      "MySQL",
      "SQLite",
      "Firebase (Firestore & Auth)",
      "Redis",
    ],
  },
  {
    title: "Tools & delivery",
    tag: "Daily",
    description: "Version control, deployment, and the tooling around shipping.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Vercel",
      "cPanel",
      "PWA",
      "SymPy",
      "Web Speech API",
    ],
  },
];

export const currently = [
  "Deepening agent evaluation: measuring retrieval quality and tool-call accuracy, not just response quality.",
  "Sharpening system design for AI products: caching, background workers, and failure handling.",
  "Broadening cloud deployment beyond cPanel and Vercel toward containerised services.",
];
