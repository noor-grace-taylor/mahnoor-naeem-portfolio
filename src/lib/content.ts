// ─────────────────────────────────────────────────────────────
//  All portfolio text lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Mahnoor Naeem",
  first: "Mahnoor",
  last: "Naeem",
  role: "AI Engineer & Full-Stack Developer",
  location: "Karachi, Pakistan · Remote worldwide",
  email: "mahnoormuhammadnaeem99@gmail.com",
  phone: "+92 315 3154540",
  github: "https://github.com/engr-mahnoor-naeem",
  linkedin: "https://linkedin.com/in/engr-mahnoor-naeem",
  cv: "/Mahnoor_Naeem_CV.pdf",
  available: "Open to full-time roles & freelance projects",
  rotating: [
    "private RAG engines",
    "AI agents",
    "WhatsApp & web chatbots",
    "vision-LLM tools",
    "n8n automations",
    "full-stack web apps",
  ],
  intro:
    "I build private, on-premise generative AI — RAG engines, agents and chatbots that run on your own servers — and the Django, React and PostgreSQL products around them.",
  about:
    "I'm a software and AI engineer from NED University who ships AI that companies can actually trust. At SireSoft I designed and deployed three production AI tools on the company's own Linux server, so no document or record ever leaves the network. I think in systems: retrieval routers, grounding gates, data-retention rules, admin consoles and automated checks — not just prompts. Whether it's a WhatsApp bot answering customers at 3 a.m. or a vision model reading receipts, I care about one thing: software that works on Monday morning.",
};

export const stats = [
  { value: 3, suffix: "", label: "production AI tools shipped on-prem" },
  { value: 89, suffix: "", label: "automated checks guarding one release" },
  { value: 10, suffix: "+", label: "AI, automation & web projects" },
  { value: 100, suffix: "%", label: "private — data never leaves the server" },
];

export type Service = {
  id: string;
  title: string;
  blurb: string;
  points: string[];
  icon: string;
};

export const services: Service[] = [
  {
    id: "rag",
    title: "Private RAG & Generative AI",
    blurb:
      "Ask your company's documents and records questions in plain English — answered by a local LLM, with the source named.",
    points: ["Ollama · Llama 3.1 / Qwen", "Source-grounded answers", "On-prem, zero data leakage"],
    icon: "brain",
  },
  {
    id: "agents",
    title: "AI Agents & Voice Agents",
    blurb:
      "Agents that call tools, query databases and take actions — from lead qualification to resume screening.",
    points: ["Tool calling & MCP", "Multi-step workflows", "Voice & call agents"],
    icon: "bot",
  },
  {
    id: "chatbots",
    title: "Website & WhatsApp Chatbots",
    blurb:
      "A chat widget on your site and a bot on WhatsApp that answer customers instantly, 24/7, in your brand's voice.",
    points: ["Embeddable JS widget", "WhatsApp Business API", "Hand-off to humans"],
    icon: "message",
  },
  {
    id: "automation",
    title: "Workflow Automation",
    blurb:
      "n8n and Make.com pipelines that remove repetitive work: emails, scheduling, onboarding, CRM updates and reports.",
    points: ["n8n · Make.com", "Email & calendar flows", "API integrations"],
    icon: "workflow",
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Apps",
    blurb:
      "Fast, secure products end to end — React / Next.js front ends on Django or Flask back ends with PostgreSQL.",
    points: ["React · Next.js · Tailwind", "Django · DRF · Flask", "Auth, roles, admin panels"],
    icon: "layers",
  },
  {
    id: "data",
    title: "APIs, Data & Deployment",
    blurb:
      "REST APIs, full-text search, Hadoop HDFS and PySpark pipelines — deployed on Linux with nginx, Gunicorn and systemd.",
    points: ["PostgreSQL FTS · JSONB", "Hadoop HDFS · PySpark", "Linux · nginx · systemd"],
    icon: "server",
  },
];

export type Project = {
  slug: string;
  name: string;
  tag: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  mock: "rag" | "router" | "receipt" | "anime" | "agent";
  accent: string;
  link?: string;
};

export const featured: Project[] = [
  {
    slug: "macrocosm",
    name: "Macrocosm AI",
    tag: "Enterprise RAG · Big Data",
    year: "2026",
    summary:
      "A private AI engine where staff upload PDF, Word, Excel, CSV and text files and ask questions in plain English — every answer names its source.",
    problem:
      "Staff needed answers buried in thousands of internal files, but company policy forbade sending documents to any cloud AI.",
    solution:
      "Built an on-prem RAG engine with Apache Hadoop HDFS as the system of record, PostgreSQL full-text search over text chunks and Llama 3.1 8B on Ollama — with per-user isolation in every query.",
    highlights: [
      "HDFS over WebHDFS as system of record",
      "tsvector + GIN full-text index",
      "5-minute HDFS ↔ PostgreSQL sync",
      "PySpark job writing Parquet for analytics",
    ],
    stack: ["Django", "Hadoop HDFS", "PostgreSQL", "Ollama", "Llama 3.1 8B", "PySpark"],
    mock: "rag",
    accent: "#5134e8",
  },
  {
    slug: "microcosm",
    name: "Microcosm AI",
    tag: "Multi-source RAG · Architecture",
    year: "2026",
    summary:
      "A modular-monolith Django app that answers from documents and customer records first, then the web, then the model's own knowledge.",
    problem:
      "LLMs confidently mix up sources. The business needed to know exactly where every answer came from.",
    solution:
      "Designed a four-step source router and a grounding gate that keeps a source label only when the answer really used it — built with Strategy, Adapter, Pipeline, Repository and Middleware patterns.",
    highlights: [
      "Docs → records → web → model routing",
      "Grounding gate for honest citations",
      "PBKDF2, CSRF & role-based access",
      "Flask → Django data migration",
    ],
    stack: ["Django 5.2", "PostgreSQL", "Ollama", "Brave Search", "Wikipedia API", "Gunicorn"],
    mock: "router",
    accent: "#0b6e86",
  },
  {
    slug: "lector",
    name: "Lector — Scan Tool",
    tag: "Vision LLM · Document AI",
    year: "2026",
    summary:
      "Upload a photo or PDF of a receipt and a local vision-language model extracts the store, date, items and total into PostgreSQL.",
    problem:
      "Finance staff were typing receipts into spreadsheets by hand — slow, error-prone and impossible to audit.",
    solution:
      "A DRF API with a background worker running Qwen2.5-VL on Ollama; PyMuPDF rasterises PDFs, Pillow decodes WebP, and every receipt auto-deletes 24 hours after upload.",
    highlights: [
      "Qwen2.5-VL running fully local",
      "Background worker queue",
      "History with edit & delete + admin view",
      "24-hour automatic data retention",
    ],
    stack: ["Django REST Framework", "Ollama", "Qwen2.5-VL", "PostgreSQL", "nginx", "systemd"],
    mock: "receipt",
    accent: "#b45309",
  },
  {
    slug: "agentdesk",
    name: "AgentDesk",
    tag: "Agentic AI · MCP",
    year: "2026",
    summary:
      "A local-first AI agent that plans, calls tools over the Model Context Protocol (MCP), queries PostgreSQL and files, and shows every step it takes.",
    problem:
      "Chatbots can talk but can't act. Teams want agents that use real tools — without shipping data to a third-party cloud.",
    solution:
      "An MCP server exposes safe tools (document search, read-only SQL, calculator, notes) to an agent loop running on Ollama tool calling, with a live streaming trace UI.",
    highlights: [
      "Model Context Protocol tool server",
      "Read-only SQL guardrails",
      "Streaming step-by-step agent trace",
      "Runs 100% locally on Ollama",
    ],
    stack: ["Python", "MCP", "FastAPI", "Ollama", "SQLite / PostgreSQL", "SSE"],
    mock: "agent",
    accent: "#be185d",
  },
  {
    slug: "anime-studio",
    name: "Anime Video Studio",
    tag: "Generative Media · Pipeline",
    year: "2026",
    summary:
      "Type one sentence and get a finished anime-style MP4: storyboard, consistent characters, keyframes, narration, music and animation.",
    problem:
      "Creators need short animated videos fast, but every AI tool solves only one piece of the pipeline.",
    solution:
      "A modular pipeline where every stage — script, characters, keyframes, voice, music, motion, assembly — is an interface that a real AI model can replace one at a time. Runs offline with no API keys.",
    highlights: [
      "Prompt → storyboard → MP4",
      "Character consistency across scenes",
      "Swappable stage interfaces",
      "Web UI + CLI, 46 starter prompts",
    ],
    stack: ["Python", "Flask", "Pillow", "ffmpeg", "Pipeline pattern"],
    mock: "anime",
    accent: "#c2410c",
  },
];

export type MiniProject = {
  name: string;
  tag: string;
  text: string;
  stack: string[];
  image?: string;
};

export const moreProjects: MiniProject[] = [
  {
    name: "SireSoft Website Chatbot",
    tag: "Chat widget",
    text: "Dependency-free floating chat widget embedded on the company site, answering visitor questions in real time from company facts.",
    stack: ["Vanilla JS", "Django REST", "LLM API"],
    image: "/work/2_AI_Knowledge_Chatbot.webp",
  },
  {
    name: "WhatsApp Customer Bot",
    tag: "Conversational AI",
    text: "WhatsApp chatbot that handles customer queries automatically through a Django webhook.",
    stack: ["WhatsApp API", "Django", "Webhooks"],
  },
  {
    name: "HR Automation Suite",
    tag: "n8n workflows",
    text: "Interview scheduling, onboarding and automated email reminders that cut manual HR and recruitment work.",
    stack: ["n8n", "PostgreSQL", "Gmail API"],
    image: "/work/4_HR_Automation_n8n.webp",
  },
  {
    name: "AI Resume Analyzer",
    tag: "AI agent",
    text: "Processes, scores and manages candidate CVs with an LLM, backed by a PostgreSQL candidate store and Flask APIs.",
    stack: ["Python", "Flask", "OpenAI API", "PostgreSQL"],
  },
  {
    name: "Voice & Lead Agents",
    tag: "Voice AI",
    text: "Voice agents and workflow bots for lead management, customer data and decision workflows.",
    stack: ["Voice AI", "n8n", "REST APIs"],
  },
  {
    name: "SireSoft Company Website",
    tag: "Full-stack",
    text: "Company website built end to end — React front end on a Django and PostgreSQL back end.",
    stack: ["React.js", "Django", "PostgreSQL"],
  },
  {
    name: "Business Management Tool",
    tag: "Final-year project",
    text: "Inventory & business system for SMBs: invoices, barcode inventory, HR attendance, PDF/Excel reports and a dashboard.",
    stack: ["PHP", "MySQL", "JavaScript"],
    image: "/work/5_Business_Management_System.webp",
  },
];

export const process = [
  {
    title: "Discover",
    text: "We map the problem, the data you have and what 'done' looks like.",
    points: ["Goals & success metrics", "Data & privacy audit", "Scope and timeline"],
  },
  {
    title: "Design",
    text: "Architecture first: data flow, model choice, retrieval strategy and UX.",
    points: ["System & data design", "Model / RAG strategy", "Clickable UI flow"],
  },
  {
    title: "Build",
    text: "Short iterations with working demos you can click every week.",
    points: ["Clean, typed code", "Automated checks", "Weekly demos"],
  },
  {
    title: "Ship",
    text: "Deployed on your server or cloud — hardened, monitored, documented.",
    points: ["Linux · nginx · systemd", "Security & retention rules", "Run & verify guide"],
  },
  {
    title: "Grow",
    text: "Measure real usage, then tune prompts, retrieval and workflows.",
    points: ["Usage insights", "Model & prompt tuning", "New automations"],
  },
];

export const experience = [
  {
    role: "AI Engineer",
    company: "SireSoft",
    period: "Jan 2026 — Oct 2026",
    place: "Karachi",
    text: "Built and deployed three private AI applications (Macrocosm, Microcosm, Lector) on the company Linux server. Designed RAG pipelines with a four-step source router, 24-hour data retention, per-user limits and an admin console — verified with 89 automated checks. Shipped the website chat widget, a WhatsApp bot, the company website (React + Django) and n8n email pipelines.",
    tags: ["RAG", "Ollama", "Django", "React", "n8n"],
  },
  {
    role: "Agentic AI Engineer",
    company: "Zyne Ventures",
    period: "Nov 2025 — Dec 2025",
    place: "Karachi · On-site",
    text: "Built an AI resume analysis system backed by PostgreSQL, REST APIs in Flask, and n8n workflows for interview scheduling, onboarding and automated reminders.",
    tags: ["AI agents", "Flask", "n8n", "PostgreSQL"],
  },
  {
    role: "AI Automation Engineer",
    company: "UTF Labs",
    period: "Aug 2025 — Oct 2025",
    place: "Karachi · On-site",
    text: "Built voice agents, workflow bots and data pipelines; AI agents for resumes, customer data and decisions; n8n flows for leads, email and scheduling.",
    tags: ["Voice agents", "Automation", "REST APIs"],
  },
  {
    role: "AI Intern",
    company: "Alright Tech",
    period: "Mar 2025",
    place: "Islamabad · Remote",
    text: "Developed AI chatbots with the OpenAI API and a Flask integration API.",
    tags: ["OpenAI API", "Flask"],
  },
  {
    role: "Intern",
    company: "Pakistan International Airlines",
    period: "Aug 2024",
    place: "Karachi",
    text: "Hands-on industry training as part of the PIA internship program.",
    tags: ["Industry training"],
  },
];

export const education = {
  degree: "BSc Computer Software Engineering",
  school: "NED University of Engineering & Technology",
  period: "2021 — 2025",
  certs: ["Data Analysis with Python — IBM", "Project Management — Udemy"],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI & LLMs",
    items: [
      "RAG", "AI Agents", "MCP", "Voice Agents", "Prompt Engineering", "Ollama",
      "Llama 3.1", "Qwen2.5-VL", "OpenAI API", "Hugging Face", "PyTorch", "TensorFlow",
    ],
  },
  {
    group: "Backend",
    items: ["Python", "Django", "Django REST", "Flask", "FastAPI", "REST APIs", "Jinja2", "PyMuPDF"],
  },
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Full-text search", "JSONB", "MySQL", "Hadoop HDFS", "PySpark", "Pandas", "NumPy"],
  },
  {
    group: "DevOps",
    items: ["Linux", "nginx", "Gunicorn", "systemd", "Bash", "Git / GitHub", "Vercel"],
  },
  {
    group: "Automation & Security",
    items: ["n8n", "Make.com", "ClickUp", "Jira", "PBKDF2 / scrypt", "CSRF", "RBAC", "Data retention (TTL)"],
  },
];

export const marquee = [
  "Python", "Django", "React", "Next.js", "PostgreSQL", "Ollama", "Llama 3.1", "Qwen2.5-VL",
  "RAG", "MCP", "n8n", "Hadoop HDFS", "PySpark", "FastAPI", "Flask", "Tailwind", "nginx", "Linux",
];

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services", count: services.length },
  { id: "work", label: "Work", count: featured.length + moreProjects.length },
  { id: "process", label: "Process", count: process.length },
  { id: "experience", label: "Experience", count: experience.length },
  { id: "contact", label: "Contact" },
];
