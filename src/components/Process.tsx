"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { process } from "@/lib/content";
import { SectionHeading } from "./ui";

function Step({ s, i, onActive }: { s: (typeof process)[number]; i: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-50% 0px -50% 0px" });
  useEffect(() => { if (inView) onActive(i); }, [inView, i, onActive]);
  return (
    <motion.div
      ref={ref}
      animate={{ opacity: inView ? 1 : 0.35 }}
      transition={{ duration: 0.2 }}
      className="border-t border-fg/10 py-10 md:py-14"
    >
      <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-violet to-cyan" />
      <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">{s.title}</h3>
      <p className="mt-4 max-w-lg text-lg text-muted">{s.text}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {s.points.map((p) => <li key={p} className="rounded-full glass px-4 py-1.5 text-sm">{p}</li>)}
      </ul>
    </motion.div>
  );
}

export default function Process() {
  const [active, setActive] = useState(0);
  return (
    <section id="process" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <SectionHeading label="Process" title="Built to" accent="last." kicker="A calm, transparent process — you always know what's being built, why, and when it ships." />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="hidden lg:block">
          <div className="sticky top-32 overflow-hidden rounded-[2rem] glass p-10">
            <p className="eyebrow">now in</p>
            <div className="relative mt-4 h-[9rem] overflow-hidden">
              <motion.div animate={{ y: `-${active * 9}rem` }} transition={{ type: "spring", stiffness: 260, damping: 28 }}>
                {process.map((s) => (
                  <p key={s.title} className="h-[9rem] font-display text-8xl font-bold leading-[9rem] tracking-tight text-gradient">{s.title}</p>
                ))}
              </motion.div>
            </div>
            <div className="mt-8 flex gap-2">
              {process.map((_, i) => (
                <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-fg/10">
                  <motion.span className="block h-full bg-gradient-to-r from-violet to-cyan" animate={{ width: i <= active ? "100%" : "0%" }} transition={{ duration: 0.3 }} />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div>
          {process.map((s, i) => <Step key={s.title} s={s} i={i} onActive={setActive} />)}
        </div>
      </div>
    </section>
  );
}
