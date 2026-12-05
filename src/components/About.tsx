"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";
import { profile, stats, education } from "@/lib/content";
import { Counter, Reveal } from "./ui";

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{children}</motion.span>;
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = profile.about.split(" ");

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <Reveal>
        <div className="eyebrow mb-10 flex items-center gap-3">
          <span className="text-star">✦</span><span>(01)</span><span className="h-px w-10 bg-fg/20" /><span>About me</span>
        </div>
      </Reveal>

      <p ref={ref} className="font-display text-3xl font-medium leading-[1.25] tracking-tight md:text-5xl">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </p>

      <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-fg/10 bg-fg/10 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} className="bg-ink-2 p-6 md:p-10">
            <p className="font-display text-5xl font-bold tracking-tight md:text-7xl">
              <span className="text-gradient"><Counter to={s.value} suffix={s.suffix} /></span>
            </p>
            <p className="mt-3 max-w-[14rem] text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Reveal className="flex items-start gap-5 rounded-3xl glass p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-violet/10 text-violet"><GraduationCap /></span>
          <div>
            <p className="font-display text-xl font-semibold">{education.degree}</p>
            <p className="text-muted">{education.school} · {education.period}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex items-start gap-5 rounded-3xl glass p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan/10 text-cyan"><Award /></span>
          <div>
            <p className="font-display text-xl font-semibold">Certifications</p>
            {education.certs.map((c) => <p key={c} className="text-muted">{c}</p>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
