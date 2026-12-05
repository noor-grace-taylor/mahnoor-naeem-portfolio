"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FileText, FileSpreadsheet, Database, Globe, Brain, ScanLine, Check, Wrench, Sparkles, Film } from "lucide-react";

/** Steps 0..n-1 on a loop while visible. */
function useLoop(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setStep((s) => (s + 1) % n), ms);
    return () => clearInterval(t);
  }, [inView, n, ms]);
  return { ref, step };
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-fg/10 bg-ink shadow-2xl">
      <div className="flex items-center gap-2 border-b border-fg/10 px-4 py-3">
        <i className="size-2.5 rounded-full bg-red-400/70" /><i className="size-2.5 rounded-full bg-yellow-300/70" /><i className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 truncate rounded-md bg-fg/5 px-3 py-0.5 font-mono text-[11px] text-muted">{title}</span>
      </div>
      <div className="relative flex-1 p-4 md:p-5">{children}</div>
    </div>
  );
}

const fade = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.45 } };

function RagMock() {
  const { ref, step } = useLoop(5, 1500);
  return (
    <div ref={ref} className="h-full">
      <Window title="macrocosm.local / ask">
        <div className="flex h-full flex-col gap-3 text-sm">
          <div className="flex flex-wrap gap-2">
            {[{ i: FileText, n: "HR_Policy.pdf" }, { i: FileSpreadsheet, n: "Q3_sales.xlsx" }, { i: FileText, n: "SOP.docx" }].map(({ i: I, n }) => (
              <span key={n} className="flex items-center gap-1.5 rounded-lg border border-fg/10 bg-fg/5 px-2 py-1 text-[11px] text-fg/80"><I className="size-3.5 text-violet" />{n}</span>
            ))}
          </div>
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-violet/80 px-4 py-2.5 text-ink">How many annual leaves do new staff get?</div>
          <AnimatePresence mode="wait">
            {step < 2 ? (
              <motion.div key="t" {...fade} className="flex w-16 gap-1 rounded-2xl bg-fg/5 px-4 py-3">
                {[0, 1, 2].map((d) => <motion.i key={d} className="size-1.5 rounded-full bg-muted" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}
              </motion.div>
            ) : (
              <motion.div key="a" {...fade} className="max-w-[88%] rounded-2xl rounded-bl-sm bg-fg/[0.06] px-4 py-3 leading-relaxed">
                New employees get <b className="text-cyan">18 paid annual leaves</b>, credited monthly after probation.
                {step >= 3 && (
                  <motion.div {...fade} className="mt-3 flex flex-wrap gap-2">
                    <span className="flex items-center gap-1 rounded-md bg-cyan/10 px-2 py-0.5 font-mono text-[10px] text-cyan"><Check className="size-3" /> HR_Policy.pdf · p.4</span>
                    <span className="rounded-md bg-fg/5 px-2 py-0.5 font-mono text-[10px] text-muted">llama3.1:8b · local</span>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-auto flex items-center gap-2 rounded-xl border border-fg/10 px-3 py-2 text-muted">
            <span className="flex-1 text-[12px]">Ask your documents…</span>
            <span className="rounded-md bg-gradient-to-r from-violet to-cyan px-2 py-0.5 text-[11px] text-ink">Ask</span>
          </div>
        </div>
      </Window>
    </div>
  );
}

function RouterMock() {
  const { ref, step } = useLoop(5, 1100);
  const nodes = [
    { i: FileText, t: "User documents", s: "no match" },
    { i: Database, t: "Customer records", s: "match ✓" },
    { i: Globe, t: "Web search", s: "skipped" },
    { i: Brain, t: "Model knowledge", s: "skipped" },
  ];
  const hit = 1;
  return (
    <div ref={ref} className="h-full">
      <Window title="microcosm / source-router">
        <div className="flex h-full flex-col gap-3">
          <p className="font-mono text-[11px] text-muted">query → &quot;Which plan is client ACME on?&quot;</p>
          {nodes.map((n, i) => {
            const on = step >= i && i <= hit;
            const done = step > hit && i === hit;
            return (
              <motion.div
                key={n.t}
                animate={{ borderColor: on ? (i === hit ? "rgba(94,231,247,.7)" : "rgba(255,255,255,.2)") : "rgba(255,255,255,.08)", opacity: i > hit && step > hit ? 0.35 : 1 }}
                className="flex items-center gap-3 rounded-xl border bg-fg/[0.03] px-4 py-3"
              >
                <span className={`grid size-9 place-items-center rounded-lg ${on ? "bg-cyan/15 text-cyan" : "bg-fg/5 text-muted"}`}><n.i className="size-4" /></span>
                <span className="flex-1 text-sm">{i + 1}. {n.t}</span>
                <span className={`font-mono text-[10px] ${i === hit && on ? "text-cyan" : "text-muted"}`}>{on || step > hit ? n.s : "…"}</span>
              </motion.div>
            );
          })}
          <AnimatePresence>
            {done(step, hit) && (
              <motion.div {...fade} className="rounded-xl bg-gradient-to-r from-cyan/15 to-violet/15 px-4 py-3 text-sm">
                ACME is on the <b>Pro annual plan</b>. <span className="font-mono text-[10px] text-cyan">[source: customers#ACME]</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Window>
    </div>
  );
}
const done = (s: number, h: number) => s > h;

function ReceiptMock() {
  const { ref, step } = useLoop(6, 900);
  const fields = [["store", "\"Imtiaz Super Market\""], ["date", "\"2026-09-14\""], ["items", "7"], ["total", "4,830.00 PKR"]];
  return (
    <div ref={ref} className="h-full">
      <Window title="lector / upload">
        <div className="grid h-full grid-cols-2 gap-4">
          <div className="relative overflow-hidden rounded-xl bg-[#f4f1ea] p-3 font-mono text-[9px] leading-relaxed text-neutral-700">
            <p className="text-center font-bold">IMTIAZ SUPER MARKET</p>
            <p className="text-center">14/09/2026 18:42</p>
            <p className="my-1 border-t border-dashed border-neutral-400" />
            {["Milk 1L ...... 290", "Bread ....... 180", "Eggs x12 .... 520", "Rice 5kg ... 1,950", "Tea 475g .... 890", "Soap x3 ..... 600", "Bag ........ 400"].map((l) => <p key={l}>{l}</p>)}
            <p className="my-1 border-t border-dashed border-neutral-400" />
            <p className="font-bold">TOTAL ... 4,830.00</p>
            <motion.div
              className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-cyan/50 to-transparent"
              animate={{ top: ["-15%", "100%"] }} transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
            />
          </div>
          <div className="flex flex-col gap-2 font-mono text-[11px]">
            <span className="flex items-center gap-1.5 text-muted"><ScanLine className="size-3.5 text-star" /> qwen2.5-vl · extracting</span>
            <p className="text-muted">{"{"}</p>
            {fields.map(([k, v], i) => (
              <motion.p key={k} animate={{ opacity: step > i ? 1 : 0.1, x: step > i ? 0 : -6 }} className="pl-3">
                <span className="text-violet">&quot;{k}&quot;</span>: <span className="text-star">{v}</span>
              </motion.p>
            ))}
            <p className="text-muted">{"}"}</p>
            <motion.span animate={{ opacity: step >= 5 ? 1 : 0 }} className="mt-auto flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-1 text-emerald-300">
              <Check className="size-3" /> saved · auto-delete in 24h
            </motion.span>
          </div>
        </div>
      </Window>
    </div>
  );
}

function AgentMock() {
  const { ref, step } = useLoop(7, 1000);
  const lines = [
    { k: "plan", c: "text-violet", t: "Find overdue invoices and total them" },
    { k: "tool", c: "text-pink", t: "sql_query(\"SELECT … WHERE due < now()\")" },
    { k: "result", c: "text-muted", t: "12 rows · 0.03s" },
    { k: "tool", c: "text-pink", t: "calculator(sum(amounts))" },
    { k: "result", c: "text-muted", t: "PKR 1,284,500" },
    { k: "answer", c: "text-cyan", t: "12 invoices are overdue, PKR 1.28M in total." },
  ];
  return (
    <div ref={ref} className="h-full">
      <Window title="agentdesk / trace  ·  mcp: 4 tools">
        <div className="flex h-full flex-col gap-2 font-mono text-[11px]">
          {lines.map((l, i) => (
            <motion.div key={i} animate={{ opacity: step > i ? 1 : 0, y: step > i ? 0 : 8 }} className="flex gap-2 rounded-lg bg-fg/[0.03] px-3 py-2">
              {l.k === "tool" ? <Wrench className="size-3.5 shrink-0 text-pink" /> : l.k === "answer" ? <Sparkles className="size-3.5 shrink-0 text-cyan" /> : <span className="w-3.5 shrink-0 text-center text-muted">›</span>}
              <span className="w-12 shrink-0 uppercase text-muted">{l.k}</span>
              <span className={l.c}>{l.t}</span>
            </motion.div>
          ))}
        </div>
      </Window>
    </div>
  );
}

function AnimeMock() {
  const { ref, step } = useLoop(7, 800);
  const stages = ["script", "characters", "keyframes", "voice", "music", "motion", "mp4"];
  const hues = ["from-pink/60 to-violet/60", "from-star/60 to-pink/50", "from-cyan/50 to-violet/60", "from-violet/60 to-ink-3"];
  return (
    <div ref={ref} className="h-full">
      <Window title="anime-studio / render">
        <div className="flex h-full flex-col gap-3">
          <p className="rounded-lg bg-fg/5 px-3 py-2 text-[12px] text-fg/80">&quot;A shy girl finds a glowing fox spirit in a forest at night.&quot;</p>
          <div className="grid flex-1 grid-cols-2 gap-2">
            {hues.map((h, i) => (
              <motion.div key={i} animate={{ opacity: step >= 2 + i * 0.5 ? 1 : 0.15 }} className={`relative overflow-hidden rounded-lg bg-gradient-to-br ${h}`}>
                <span className="absolute left-2 top-1.5 font-mono text-[9px] text-white/80">scene {i + 1}</span>
                <motion.span className="absolute bottom-2 right-3 text-lg" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}>
                  {["🦊", "🌙", "🌲", "✨"][i]}
                </motion.span>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stages.map((s, i) => (
              <span key={s} className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${step >= i ? "bg-star/20 text-star" : "bg-fg/5 text-muted"}`}>
                {i === stages.length - 1 ? <Film className="mr-1 inline size-3" /> : null}{s}
              </span>
            ))}
          </div>
        </div>
      </Window>
    </div>
  );
}

export default function Mock({ kind }: { kind: "rag" | "router" | "receipt" | "anime" | "agent" }) {
  switch (kind) {
    case "rag": return <RagMock />;
    case "router": return <RouterMock />;
    case "receipt": return <ReceiptMock />;
    case "agent": return <AgentMock />;
    case "anime": return <AnimeMock />;
  }
}
