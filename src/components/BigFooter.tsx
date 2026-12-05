"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { nav, profile } from "@/lib/content";
import { LocalTime } from "./LocalTime";

/** Giant name that fills with gradient as you reach the bottom of the page. */
export default function BigFooter() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clip = useTransform(scrollYProgress, [0.1, 0.9], [100, 0], { clamp: true });
  const clipPath = useTransform(clip, (v) => `inset(0 ${v}% 0 0)`);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <footer ref={ref} className="theme-dark relative overflow-hidden bg-ink pt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-semibold leading-tight md:text-4xl">
            Let&apos;s build something <span className="font-serif font-normal italic text-gradient">intelligent.</span>
          </p>
          <a href={`mailto:${profile.email}`} data-cursor="Email" className="group mt-6 inline-flex items-center gap-2 text-lg text-cyan">
            {profile.email} <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
          </a>
        </div>
        <div>
          <p className="eyebrow mb-4">Menu</p>
          <ul className="space-y-2">
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className="text-fg/75 transition hover:text-fg">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2">
            <li><a href={profile.github} target="_blank" rel="noreferrer" className="text-fg/75 hover:text-fg">GitHub ↗</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-fg/75 hover:text-fg">LinkedIn ↗</a></li>
            <li><a href={profile.cv} download className="text-fg/75 hover:text-fg">CV (PDF) ↓</a></li>
          </ul>
          <p className="eyebrow mb-1 mt-6">Local time</p>
          <p className="font-mono text-fg"><LocalTime seconds /> PKT</p>
        </div>
      </div>

      <motion.div style={{ y }} className="relative mt-16 select-none px-3" aria-hidden>
        <p className="whitespace-nowrap text-center font-display text-[12.4vw] font-bold leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.14)]">
          Mahnoor Naeem
        </p>
        <motion.p
          style={{ clipPath }}
          className="absolute inset-0 whitespace-nowrap px-3 text-center font-display text-[12.4vw] font-bold leading-[0.8] tracking-[-0.05em] text-gradient"
        >
          Mahnoor Naeem
        </motion.p>
      </motion.div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 pb-28 pt-8 text-sm text-muted md:px-8">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.role}</p>
        <p className="hidden md:block">Built with Next.js, Motion & a lot of ✦</p>
        <a href="#top" className="flex items-center gap-2 rounded-full glass px-4 py-2 text-fg hover:bg-fg/10">Back to top <ArrowUp className="size-4" /></a>
      </div>
    </footer>
  );
}
