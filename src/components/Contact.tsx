"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile, services } from "@/lib/content";
import { Marquee } from "./Marquee";
import { GithubIcon, LinkedinIcon, Magnetic, Reveal, SplitText } from "./ui";

// Free key from https://web3forms.com (enter your email, the key arrives in your inbox).
// Put it in .env.local as NEXT_PUBLIC_WEB3FORMS_KEY=... and rebuild. Without it the
// form falls back to opening the visitor's email app.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

// WhatsApp click-to-chat with a pre-filled greeting.
const WHATSAPP = `https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hi Mahnoor! I saw your portfolio and would like to discuss a project.",
)}`;

function WhatsappIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 1 1 7.99 4.42Zm8.02-17.45A11.32 11.32 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.94 1.52 5.66L.62 23.62l6.02-1.58a11.3 11.3 0 0 0 5.41 1.38h.01c6.24 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01Z" />
    </svg>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `Portfolio inquiry from ${form.name}`;
    const interested = picked.join(", ") || "—";
    const mailto = () => {
      const body = `Hi Mahnoor,\n\n${form.message}\n\nInterested in: ${interested}\n\n${form.name}\n${form.email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };
    // No form key configured → fall back to the visitor's email app.
    if (!WEB3FORMS_KEY) return mailto();
    // Honeypot: bots fill the hidden field, people don't.
    if ((e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement)?.checked) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY, subject, from_name: "Portfolio website",
          name: form.name, email: form.email, interested_in: interested, message: form.message,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setPicked([]);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="absolute left-1/2 top-40 size-[700px] -translate-x-1/2 rounded-full bg-violet/20 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="eyebrow mb-6 flex items-center gap-3"><span className="text-star">✦</span><span>(07)</span><span className="h-px w-10 bg-fg/20" /><span>Get in touch</span></div>
        </Reveal>
        <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-8xl">
          <SplitText text="Have an idea?" /><br />
          <span className="font-serif font-normal italic text-gradient"><SplitText text="Let's make it intelligent." delay={0.2} /></span>
        </h2>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex flex-col gap-4">
            <button onClick={copy} className="group flex items-center justify-between gap-4 rounded-3xl glass p-6 text-left transition hover:bg-fg/10">
              <span className="flex min-w-0 items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-violet/20 text-violet"><Mail /></span>
                <span className="min-w-0">
                  <span className="eyebrow block text-[10px]">Email</span>
                  <span className="block truncate text-lg">{profile.email}</span>
                </span>
              </span>
              <AnimatePresence mode="wait">
                <motion.span key={String(copied)} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="grid size-10 shrink-0 place-items-center rounded-full bg-fg/10">
                  {copied ? <Check className="size-4 text-emerald-700" /> : <Copy className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" data-cursor="Chat" className="flex items-center gap-4 rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-6 transition hover:bg-emerald-500/20">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-500/20 text-emerald-700"><WhatsappIcon /></span>
                <span><span className="eyebrow block text-[10px]">WhatsApp</span><span className="text-lg">Chat with me</span></span>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} data-cursor="Call" className="flex items-center gap-4 rounded-3xl glass p-6 transition hover:bg-fg/10">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan/15 text-cyan"><Phone /></span>
                <span><span className="eyebrow block text-[10px]">Phone</span><span className="text-lg">{profile.phone}</span></span>
              </a>
            </div>
            <div className="flex items-center gap-4 rounded-3xl glass p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-star/15 text-star"><MapPin /></span>
              <span><span className="eyebrow block text-[10px]">Based in</span><span className="text-lg">{profile.location}</span></span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <a href={profile.github} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 rounded-3xl glass p-5 text-sm transition hover:text-cyan"><GithubIcon className="size-6" />GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 rounded-3xl glass p-5 text-sm transition hover:text-cyan"><LinkedinIcon className="size-6" />LinkedIn</a>
              <a href={profile.cv} download className="flex flex-col items-center gap-2 rounded-3xl glass p-5 text-sm transition hover:text-cyan"><Download className="size-6" />CV (PDF)</a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={send} className="rounded-[2rem] glass p-6 md:p-8">
              <p className="mb-3 text-sm text-muted">I&apos;m interested in…</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {services.map((s) => {
                  const on = picked.includes(s.title);
                  return (
                    <button type="button" key={s.id} onClick={() => toggle(s.title)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-cyan bg-cyan/15 text-cyan" : "border-fg/10 hover:border-fg/30"}`}>
                      {s.title}
                    </button>
                  );
                })}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-2xl border border-fg/10 bg-fg/[0.03] px-5 py-4 outline-none transition placeholder:text-muted focus:border-violet" />
                <input required type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-2xl border border-fg/10 bg-fg/[0.03] px-5 py-4 outline-none transition placeholder:text-muted focus:border-violet" />
              </div>
              <textarea required rows={5} placeholder="Tell me about your project or role…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-4 w-full resize-none rounded-2xl border border-fg/10 bg-fg/[0.03] px-5 py-4 outline-none transition placeholder:text-muted focus:border-violet" />
              {/* honeypot for spam bots — hidden from people */}
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <button type="submit" disabled={status === "sending"} className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-violet to-cyan px-8 py-4 font-medium text-ink disabled:opacity-60">
                    {status === "sending" ? "Sending…" : "Send message"}
                    <Send className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </Magnetic>
                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="flex items-center gap-2 text-sm text-emerald-700">
                      <Check className="size-4" /> Thanks! Your message reached me — I&apos;ll reply within 24 hours.
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="text-sm text-red-700">
                      Couldn&apos;t send right now. Please <a href={WHATSAPP} target="_blank" rel="noreferrer" className="underline">message me on WhatsApp</a> or email {profile.email}.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <div className="mt-28 border-y border-fg/10 py-8">
        <Marquee items={["Let's build something great", "Private AI", "Agents", "Chatbots", "Automation", "Full-stack"]} />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative mx-auto max-w-7xl px-5 py-12 md:px-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-2xl font-semibold">{profile.name}</p>
          <p className="text-sm text-muted">{profile.role} · © {new Date().getFullYear()}</p>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-fg">GitHub <ArrowUpRight className="size-3" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-fg">LinkedIn <ArrowUpRight className="size-3" /></a>
          <a href="#top" className="flex items-center gap-2 rounded-full glass px-4 py-2 text-fg hover:bg-fg/10">Back to top <ArrowUp className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
