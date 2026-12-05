"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { BrainCircuit, Database, LayoutTemplate, Server, ShieldCheck, Terminal } from "lucide-react";
import { experience, skills } from "@/lib/content";
import { Chip, Reveal, SectionHeading, spotlight } from "./ui";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading label="Experience" title="Where I've" accent="made impact." />
      <div ref={ref} className="relative pl-8 md:pl-0">
        <div className="absolute left-0 top-0 h-full w-px bg-fg/10 md:left-[calc(30%-0.5px)]" />
        <motion.div style={{ scaleY }} className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-violet via-cyan to-star md:left-[calc(30%-0.5px)]" />
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={0.05} className="relative grid gap-4 pb-16 md:grid-cols-[30%_70%]">
            <span className="absolute -left-8 top-2 size-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_0_5px_rgb(11_110_134/0.15)] md:left-[30%]" />
            <div className="md:pr-12 md:text-right">
              <p className="font-mono text-sm text-cyan">{e.period}</p>
              <p className="mt-1 text-sm text-muted">{e.place}</p>
            </div>
            <div className="md:pl-12">
              <h3 className="font-display text-3xl font-semibold tracking-tight">
                {e.role} <span className="text-muted">@</span> <span className={i === 0 ? "text-gradient" : ""}>{e.company}</span>
              </h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{e.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const groupIcons: Record<string, React.ElementType> = {
  "AI & LLMs": BrainCircuit, Backend: Server, Frontend: LayoutTemplate, Data: Database, DevOps: Terminal, "Automation & Security": ShieldCheck,
};

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading label="Toolbox" title="The stack" accent="I work with." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={(gi % 3) * 0.05}>
            <div onMouseMove={spotlight} className="spotlight beam h-full rounded-3xl glass p-7">
              <div className="flex items-center gap-3">
                {(() => { const I = groupIcons[g.group] ?? Server; return <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet/15 to-cyan/10 text-violet ring-1 ring-fg/10"><I className="size-5" /></span>; })()}
                <h3 className="font-display text-xl font-semibold">{g.group}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.012, duration: 0.25 }}
                    whileHover={{ y: -3 }}
                    className="cursor-default rounded-xl border border-fg/10 bg-ink-2 px-3 py-1.5 text-sm transition-colors hover:border-cyan/50 hover:text-cyan"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
