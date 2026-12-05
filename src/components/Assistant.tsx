"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import { answer, suggestions } from "@/lib/assistant";

type Msg = { role: "bot" | "user"; text: string };

/** Floating "Ask my AI" chat — answers instantly from the portfolio content. */
export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi! I'm Mahnoor's AI assistant ✦ Ask me anything about her work, skills or availability." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [hint, setHint] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = () => setOpen(true);
    window.addEventListener("open-assistant", o);
    const t = setTimeout(() => setHint(true), 6000); // gentle nudge for first-time visitors
    return () => { window.removeEventListener("open-assistant", o); clearTimeout(t); };
  }, []);
  useEffect(() => { scroller.current?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [msgs, typing]);

  const ask = (q: string) => {
    if (!q.trim() || typing) return;
    setInput("");
    setHint(false);
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setTyping(true);
    const full = answer(q);
    // stream the answer word by word, like a real LLM
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: "bot", text: "" }]);
      const words = full.split(/(\s+)/);
      let i = 0;
      const id = setInterval(() => {
        i += 2;
        setMsgs((m) => { const c = [...m]; c[c.length - 1] = { role: "bot", text: words.slice(0, i).join("") }; return c; });
        if (i >= words.length) clearInterval(id);
      }, 28);
    }, 550);
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 18 }}
            onClick={() => setOpen(true)}
            data-cursor="Chat"
            aria-label="Ask my AI assistant"
            className="fixed bottom-5 right-5 z-[75] flex items-center gap-2 rounded-full bg-fg p-1 pr-5 text-sm font-medium text-ink shadow-[0_12px_32px_-10px_rgb(17_17_24/0.5)] ring-1 ring-white/10 transition-transform hover:-translate-y-0.5"
          >
            <span className="relative grid size-10 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan text-white">
              <Sparkles className="size-5" />
              <span className="absolute inset-0 rounded-full animate-pulse-dot" />
            </span>
            Ask my AI
            <AnimatePresence>
              {hint && (
                <motion.span
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="absolute -top-12 right-0 whitespace-nowrap rounded-xl glass px-3 py-2 text-xs text-fg"
                >
                  Questions? Ask my AI assistant
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed bottom-4 right-4 z-[85] flex h-[min(600px,calc(100svh-2rem))] w-[min(400px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-fg/10 bg-ink-2/95 shadow-2xl backdrop-blur-xl"
            role="dialog" aria-label="AI assistant"
          >
            <div className="flex items-center gap-3 border-b border-fg/10 px-5 py-4">
              <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan text-ink"><Sparkles className="size-5" /></span>
              <div className="flex-1">
                <p className="font-display font-semibold">Mahnoor&apos;s AI</p>
                <p className="flex items-center gap-1.5 text-xs text-muted"><span className="size-1.5 rounded-full bg-emerald-400" /> online · answers instantly</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-fg/10"><X className="size-4" /></button>
            </div>

            <div ref={scroller} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "ml-auto rounded-br-sm bg-gradient-to-r from-violet to-cyan text-ink" : "rounded-bl-sm bg-fg/[0.06]"
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-16 gap-1 rounded-2xl bg-fg/[0.06] px-4 py-3">
                  {[0, 1, 2].map((d) => <motion.i key={d} className="size-1.5 rounded-full bg-muted" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />)}
                </div>
              )}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => ask(s)} className="rounded-full border border-fg/10 px-3 py-1.5 text-xs text-fg/80 transition hover:border-cyan hover:text-cyan">{s}</button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex items-center gap-2 border-t border-fg/10 p-3">
              <input
                value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about skills, projects, hiring…"
                className="min-w-0 flex-1 rounded-full bg-fg/[0.05] px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:ring-1 focus:ring-violet"
              />
              <button type="submit" aria-label="Send" className="grid size-10 place-items-center rounded-full bg-gradient-to-r from-violet to-cyan text-ink"><Send className="size-4" /></button>
            </form>
            <p className="pb-2 text-center text-[10px] text-muted">Runs in your browser · a demo of the chat widgets I build</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
