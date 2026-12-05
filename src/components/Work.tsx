"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { featured, moreProjects, type Project } from "@/lib/content";
import Mock from "./Mocks";
import { Chip, Reveal, SectionHeading } from "./ui";

function CaseCard({ p, i, n, progress, stack }: { p: Project; i: number; n: number; progress: MotionValue<number>; stack: boolean }) {
  const scale = useTransform(progress, [i / n, 1], [1, stack ? 1 - (n - i) * 0.035 : 1]);
  const [tab, setTab] = useState<"problem" | "solution">("solution");
  return (
    <div className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 22}px)` }}>
      <motion.article
        style={{ scale }}
        className="relative grid origin-top grid-cols-[minmax(0,1fr)] gap-8 overflow-hidden rounded-[2rem] border border-fg/10 bg-ink-2 p-5 shadow-[0_-10px_40px_-22px_rgb(17_17_24/0.22)] md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full blur-[110px]" style={{ background: p.accent, opacity: 0.1 }} />
        <div className="relative flex flex-col">
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="size-2 rounded-full" style={{ background: p.accent }} />
            <span className="uppercase tracking-[0.14em]">{p.tag}</span>
            <span className="ml-auto">{p.year}</span>
          </div>
          <h3 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">{p.name}</h3>
          <p className="mt-4 text-lg text-fg/85">{p.summary}</p>

          <div className="mt-6 inline-flex w-fit rounded-full border border-fg/10 p-1 text-sm">
            {(["problem", "solution"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} className="relative rounded-full px-4 py-1.5 capitalize">
                {tab === t && <motion.span layoutId={`tab-${p.slug}`} className="absolute inset-0 -z-0 rounded-full bg-fg/10" />}
                <span className="relative">{t === "problem" ? "The challenge" : "What I built"}</span>
              </button>
            ))}
          </div>
          <motion.p key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="mt-4 min-h-[6rem] text-muted">
            {p[tab]}
          </motion.p>

          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-fg/85">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" style={{ color: p.accent }} />{h}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => <Chip key={s}>{s}</Chip>)}
          </div>
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-cyan">
              View project <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
        <div className="theme-dark relative h-[360px] md:h-[440px]">
          <Mock kind={p.mock} />
        </div>
      </motion.article>
    </div>
  );
}

function FeaturedStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [stack, setStack] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setStack(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return (
    <div ref={ref} className="relative flex flex-col gap-8 lg:gap-[12vh]">
      {featured.map((p, i) => <CaseCard key={p.slug} p={p} i={i} n={featured.length} progress={scrollYProgress} stack={stack} />)}
    </div>
  );
}

function MoreRail() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  useEffect(() => {
    const measure = () => setDist(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth + 40));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={outer} className="relative mt-32" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between px-5 md:px-8">
          <h3 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">More things <span className="font-serif font-normal italic text-gradient">I&apos;ve shipped</span></h3>
          <div className="hidden h-1 w-40 overflow-hidden rounded-full bg-fg/10 md:block">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-gradient-to-r from-violet to-cyan" />
          </div>
        </div>
        <motion.div ref={track} style={{ x }} className="flex gap-5 pl-5 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {moreProjects.map((m) => (
            <article key={m.name} className="group flex w-[82vw] shrink-0 flex-col overflow-hidden rounded-3xl glass transition-transform duration-300 hover:-translate-y-1.5 sm:w-[420px]">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-fg/10 bg-ink-3">
                {m.image ? (
                  <Image src={m.image} alt={`${m.name} preview`} fill sizes="420px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(81_52_232/0.22),transparent_55%),radial-gradient(circle_at_80%_90%,rgb(11_110_134/0.18),transparent_50%)]">
                    <span className="font-display text-6xl font-bold tracking-tight text-fg/15 transition-transform duration-500 group-hover:scale-110">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow text-[10px] text-cyan">{m.tag}</p>
                <h4 className="mt-2 font-display text-2xl font-semibold">{m.name}</h4>
                <p className="mt-2 text-sm text-muted">{m.text}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">{m.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          label="Selected work" title="Products I've" accent="designed & shipped."
          kicker="Real systems running on real servers — each one built around a business problem, not a demo."
        />
        <FeaturedStack />
        <Reveal className="mt-10 text-center text-sm text-muted">Want the technical deep-dive on any of these? <a href="#contact" className="text-cyan underline-offset-4 hover:underline">Ask me</a>.</Reveal>
      </div>
      <MoreRail />
    </section>
  );
}
