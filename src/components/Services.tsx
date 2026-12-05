"use client";

import { motion } from "motion/react";
import { Bot, BrainCircuit, Layers, MessageCircle, Server, Workflow, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading, spotlight } from "./ui";

const icons: Record<string, React.ElementType> = {
  brain: BrainCircuit, bot: Bot, message: MessageCircle, workflow: Workflow, layers: Layers, server: Server,
};

// bento spans for a 6-col grid on desktop
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        label="Services" title="What I can" accent="build for you."
        kicker="From a chatbot that answers your customers tonight to a private AI platform for your whole company — designed, built and deployed end to end."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <motion.article
              key={s.id}
              onMouseMove={spotlight}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={`spotlight beam group relative overflow-hidden rounded-3xl glass p-7 transition-transform duration-300 hover:-translate-y-1 md:p-9 ${spans[i]}`}
            >
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-violet/15 to-cyan/10 text-violet ring-1 ring-fg/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="size-6" />
                </span>
                <span className="grid size-10 place-items-center rounded-full border border-fg/10 text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-fg group-hover:text-ink"><ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" /></span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-md text-muted">{s.blurb}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li key={p} className="rounded-full border border-fg/10 px-3 py-1 text-xs text-fg/80">{p}</li>
                ))}
              </ul>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm text-fg/70 transition group-hover:text-cyan">
                Discuss your project <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </a>
              <div className="pointer-events-none absolute -bottom-24 -right-24 size-64 rounded-full bg-violet/0 blur-3xl transition-all duration-500 group-hover:bg-violet/10" />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
