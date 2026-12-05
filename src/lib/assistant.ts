// A tiny in-browser "AI" for the portfolio: keyword intent matching over the
// portfolio content. No API key, no server, instant answers.
import { profile, services, featured, moreProjects, experience, education, skills } from "./content";

type Intent = { keys: string[]; answer: () => string };

const list = (xs: string[]) => xs.map((x) => `• ${x}`).join("\n");

const intents: Intent[] = [
  {
    keys: ["hello", "hi", "hey", "salam", "assalam", "aoa"],
    answer: () => `Hi! 👋 I'm Mahnoor's portfolio assistant. Ask me about her services, projects, experience or how to hire her.`,
  },
  {
    keys: ["service", "offer", "help", "what do", "what can", "build for"],
    answer: () => `Mahnoor offers:\n${list(services.map((s) => `${s.title} — ${s.blurb}`))}`,
  },
  {
    keys: ["rag", "document", "retrieval", "knowledge", "pdf", "private ai", "on-prem", "onprem"],
    answer: () =>
      `Private RAG is her specialty. She built Macrocosm (Hadoop HDFS + PostgreSQL full-text search + Llama 3.1 on Ollama) and Microcosm (a four-step source router with a grounding gate) — both run fully on-prem, so no document leaves the company network, and every answer names its source.`,
  },
  {
    keys: ["agent", "mcp", "tool", "agentic", "voice"],
    answer: () =>
      `She builds AI agents that call real tools. AgentDesk is her latest: a local agent that uses tools over the Model Context Protocol (document search, read-only SQL, calculator, notes) with a live step-by-step trace. She has also built voice agents and resume-screening agents at UTF Labs and Zyne Ventures.`,
  },
  {
    keys: ["chatbot", "whatsapp", "widget", "bot", "customer support"],
    answer: () =>
      `Yes — she builds website chat widgets and WhatsApp bots. At SireSoft she shipped the company's embeddable website chatbot and a WhatsApp bot that answers customer queries automatically. (I'm a small example of a chat widget myself 🙂)`,
  },
  {
    keys: ["n8n", "automation", "make.com", "workflow", "zapier"],
    answer: () =>
      `Workflow automation with n8n and Make.com: interview scheduling, onboarding, email reminders, lead management and reporting pipelines — built at Zyne Ventures, UTF Labs and SireSoft.`,
  },
  {
    keys: ["receipt", "vision", "lector", "ocr", "scan", "qwen"],
    answer: () =>
      `Lector reads receipts: upload a photo or PDF and a local vision model (Qwen2.5-VL) extracts store, date, items and total into PostgreSQL. It has a background worker, history with edit/delete, an admin view, and auto-deletes each receipt after 24 hours.`,
  },
  {
    keys: ["project", "portfolio", "work", "built", "made", "shipped"],
    answer: () =>
      `Featured projects:\n${list(featured.map((p) => `${p.name} — ${p.tag}`))}\nPlus ${moreProjects.length} more: ${moreProjects.map((m) => m.name).join(", ")}. Scroll to the Work section to see them in action.`,
  },
  {
    keys: ["stack", "tech", "skill", "language", "framework", "know", "tools"],
    answer: () => skills.map((g) => `${g.group}: ${g.items.slice(0, 7).join(", ")}`).join("\n"),
  },
  {
    keys: ["react", "next", "frontend", "front-end", "website", "web app", "full stack", "fullstack", "django", "backend"],
    answer: () =>
      `Full-stack: React / Next.js + Tailwind on the front end, Django / DRF / Flask with PostgreSQL on the back end, deployed on Linux with nginx, Gunicorn and systemd. She built the SireSoft company website end to end (React + Django + PostgreSQL).`,
  },
  {
    keys: ["experience", "job", "company", "worked", "career", "siresoft", "zyne", "utf"],
    answer: () => experience.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join("\n"),
  },
  {
    keys: ["education", "degree", "university", "ned", "study", "certif"],
    answer: () => `${education.degree} — ${education.school} (${education.period}).\nCertifications: ${education.certs.join("; ")}.`,
  },
  {
    keys: ["hire", "available", "freelance", "job", "role", "open to", "remote", "work with"],
    answer: () => `${profile.available}. She works remotely worldwide from Karachi (PKT, UTC+5). The fastest way to start: email ${profile.email} or use the form in the Contact section.`,
  },
  {
    keys: ["price", "rate", "cost", "budget", "charge", "fee"],
    answer: () => `Pricing depends on scope. Share a short description of your project at ${profile.email} and she'll reply with an estimate and timeline.`,
  },
  {
    keys: ["contact", "email", "phone", "reach", "linkedin", "github", "whatsapp number"],
    answer: () => `Email: ${profile.email}\nWhatsApp: https://wa.me/${profile.phone.replace(/\D/g, "")}\nPhone: ${profile.phone}\nLinkedIn: ${profile.linkedin}\nOr use the form in the Contact section.`,
  },
  {
    keys: ["cv", "resume"],
    answer: () => `You can download her CV from the download button in the hero or the Contact section (PDF).`,
  },
  {
    keys: ["where", "location", "based", "country", "city", "time zone", "timezone"],
    answer: () => `${profile.location}. Time zone: PKT (UTC+5) — overlaps with UK mornings and US East Coast early mornings.`,
  },
  {
    keys: ["who", "about", "yourself", "mahnoor", "introduce"],
    answer: () => profile.about,
  },
];

export const suggestions = [
  "What services do you offer?",
  "Tell me about your RAG projects",
  "Do you build WhatsApp chatbots?",
  "What's your tech stack?",
  "Are you available to hire?",
];

export function answer(q: string): string {
  const s = q.toLowerCase();
  let best: Intent | null = null;
  let bestScore = 0;
  for (const it of intents) {
    const score = it.keys.reduce((n, k) => n + (s.includes(k) ? k.length : 0), 0);
    if (score > bestScore) { best = it; bestScore = score; }
  }
  return best
    ? best.answer()
    : `I'm not sure about that one — I only know what's on this portfolio. Try asking about services, projects, skills or availability, or email Mahnoor at ${profile.email}.`;
}
