"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Download, MapPin, Sparkles } from "lucide-react";
import NeuralCanvas from "./NeuralCanvas";
import { GithubIcon, LinkedinIcon, Magnetic, Tilt } from "./ui";
import { LocalTime } from "./LocalTime";
import { profile } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

/** Letters rise from a mask — pure CSS, so it plays on first paint. */
function Letters({ word, delay, className }: { word: string; delay: number; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.06em] ${className ?? ""}`} aria-hidden>
      {word.split("").map((ch, i) => (
        <span key={i} className="rise inline-block" style={{ animationDelay: `${delay + i * 0.018}s` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.rotating.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease }}
          className="whitespace-nowrap font-serif italic text-gradient"
        >
          {profile.rotating[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const orbit = ["Django", "Ollama", "RAG", "React", "n8n", "PostgreSQL", "MCP", "Next.js"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Cursor-lit grid: write the mouse position into CSS variables (no re-renders).
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28">
      {/* ── background: aurora + grid + spotlight + network ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[15%] -top-[10%] size-[60vmax] rounded-full bg-violet/15 blur-[120px] [animation:aurora-a_18s_ease-in-out_infinite]" />
        <div className="absolute -right-[20%] top-[20%] size-[50vmax] rounded-full bg-cyan/10 blur-[130px] [animation:aurora-b_22s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-30%] left-[30%] size-[45vmax] rounded-full bg-pink/10 blur-[140px] [animation:aurora-c_26s_ease-in-out_infinite]" />
        <div className="absolute inset-0 grid-bg" />
        <div
          className="absolute inset-0 [background-image:linear-gradient(rgb(81_52_232/0.16)_1px,transparent_1px),linear-gradient(90deg,rgb(81_52_232/0.16)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(260px_circle_at_var(--mx,-999px)_var(--my,-999px),black,transparent)]"
        />
        <NeuralCanvas />
      </div>

      <motion.div style={{ y, opacity: fade }} className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-5 pb-10 md:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <div className="fade-up mb-8 inline-flex items-center gap-3 rounded-full glass py-1.5 pl-2 pr-4 text-sm" style={{ animationDelay: "0s" }}>
            <span className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-700">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse-dot" /> AVAILABLE
            </span>
            <span className="text-fg/80">{profile.available}</span>
          </div>

          <h1 className="font-display text-[clamp(3.6rem,11.5vw,10rem)] font-bold leading-[0.86] tracking-[-0.045em]">
            <span className="sr-only">{profile.name}</span>
            <Letters word={profile.first} delay={0.05} />
            <br />
            <span className="flex items-end gap-4">
              <Letters word={profile.last} delay={0.14} className="font-serif font-normal italic tracking-[-0.02em] text-gradient" />
              <span className="pop mb-[0.2em] text-[0.32em] text-star" style={{ animationDelay: "0.32s" }} aria-hidden>✦</span>
            </span>
          </h1>

          <p className="fade-up mt-8 font-display text-2xl font-medium text-fg/90 md:text-4xl" style={{ animationDelay: "0.2s" }}>
            I build <Rotator />
          </p>

          <p className="fade-up mt-5 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "0.25s" }}>
            {profile.intro}
          </p>

          <div className="fade-up mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.3s" }}>
            <Magnetic>
              <a href="#work" data-cursor="Explore" className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-violet to-cyan px-7 py-4 font-medium text-ink shadow-[0_12px_36px_-12px_rgb(81_52_232/0.55)]">
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                View my work
                <ArrowDownRight className="size-5 transition-transform group-hover:rotate-[-45deg]" />
              </a>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => window.dispatchEvent(new Event("open-assistant"))}
                data-cursor="Chat"
                className="group flex items-center gap-3 rounded-full glass px-7 py-4 font-medium hover:bg-fg/10"
              >
                <Sparkles className="size-5 text-star transition-transform group-hover:rotate-12" />
                Ask my AI about me
              </button>
            </Magnetic>
            <div className="flex items-center gap-2 pl-1">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-cursor="Open" className="grid size-12 place-items-center rounded-full glass transition hover:text-cyan"><GithubIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-cursor="Open" className="grid size-12 place-items-center rounded-full glass transition hover:text-cyan"><LinkedinIcon /></a>
              <a href={profile.cv} download aria-label="Download CV" data-cursor="CV" className="grid size-12 place-items-center rounded-full glass transition hover:text-cyan"><Download className="size-5" /></a>
            </div>
          </div>
        </div>

        {/* portrait */}
        <div className="pop relative mx-auto aspect-square w-full max-w-[420px]" style={{ animationDelay: "0.08s" }}>
        <Tilt max={6} className="relative size-full">
          <div className="absolute -inset-8 animate-spin-slow rounded-full border border-dashed border-fg/10">
            {orbit.map((t, i) => {
              const a = (i / orbit.length) * Math.PI * 2;
              return (
                <span key={t} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
                  <span className="block animate-[spin_22s_linear_infinite_reverse] whitespace-nowrap rounded-full border border-fg/10 bg-ink-2/90 px-3 py-1 font-mono text-[11px] text-fg/85">{t}</span>
                </span>
              );
            })}
          </div>
          <div className="absolute inset-0 rounded-[2.5rem] bg-[conic-gradient(from_0deg,var(--color-violet),var(--color-cyan),var(--color-star),var(--color-violet))] p-[2px] animate-float">
            <div className="relative size-full overflow-hidden rounded-[2.4rem] bg-ink-2">
              <Image src="/mahnoor.webp" alt="Illustrated portrait of Mahnoor Naeem" fill priority fetchPriority="high" className="object-cover" sizes="420px" />
            </div>
          </div>
          <div className="theme-dark fade-up absolute -bottom-6 -left-4 w-60 rounded-2xl glass p-4 font-mono text-[11px] leading-relaxed shadow-2xl sm:-left-10" style={{ animationDelay: "0.4s" }}>
            <div className="mb-2 flex gap-1.5"><i className="size-2 rounded-full bg-red-400/80" /><i className="size-2 rounded-full bg-yellow-300/80" /><i className="size-2 rounded-full bg-emerald-400/80" /></div>
            <p className="text-muted">$ ollama run llama3.1</p>
            <p className="text-cyan">→ answer grounded in</p>
            <p className="caret text-fg">&nbsp;&nbsp;policy_2026.pdf · p.4 ✓</p>
          </div>
          <div className="fade-up absolute -right-2 top-6 rounded-2xl glass px-4 py-3 text-sm shadow-2xl sm:-right-8" style={{ animationDelay: "0.45s" }}>
            <p className="font-display text-2xl font-bold text-star">100%</p>
            <p className="text-xs text-muted">on-prem · private AI</p>
          </div>
        </Tilt>
        </div>
      </motion.div>

      {/* now strip */}
      <div className="fade-up relative border-t border-fg/10 bg-ink-2/70 backdrop-blur" style={{ animationDelay: "0.45s" }}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:px-8">
          <span className="flex items-center gap-1.5"><MapPin className="size-3.5" /> Karachi · <LocalTime /> PKT</span>
          <span className="hidden md:inline">Now building → <span className="text-cyan">AgentDesk · MCP agents</span></span>
          <span className="hidden sm:inline">Press <kbd className="rounded border border-fg/20 px-1.5 py-0.5 text-fg">Ctrl K</kbd> to navigate</span>
          <span className="flex items-center gap-2">scroll <span className="relative h-4 w-px overflow-hidden bg-fg/20"><span className="absolute inset-x-0 top-0 h-1/2 bg-cyan [animation:drop_1.6s_ease-in-out_infinite]" /></span></span>
        </div>
      </div>
    </section>
  );
}
