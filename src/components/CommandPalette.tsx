"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Copy, Download, Hash, Search, Sparkles } from "lucide-react";
import { nav, profile } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "./ui";

type Cmd = { id: string; label: string; group: string; icon: React.ReactNode; run: () => void };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/** ⌘K / Ctrl+K palette — jump anywhere, copy email, download CV. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = useMemo(() => [
    { id: "top", label: "Home", group: "Navigate", icon: <Hash className="size-4" />, run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    ...nav.map((n) => ({ id: n.id, label: n.label, group: "Navigate", icon: <Hash className="size-4" />, run: () => go(n.id) })),
    { id: "skills", label: "Skills & toolbox", group: "Navigate", icon: <Hash className="size-4" />, run: () => go("skills") },
    { id: "ai", label: "Ask my AI assistant", group: "Actions", icon: <Sparkles className="size-4" />, run: () => window.dispatchEvent(new Event("open-assistant")) },
    {
      id: "copy", label: "Copy email address", group: "Actions", icon: <Copy className="size-4" />,
      run: () => { navigator.clipboard?.writeText(profile.email).catch(() => {}); setToast("Email copied ✓"); setTimeout(() => setToast(""), 1800); },
    },
    { id: "cv", label: "Download CV (PDF)", group: "Actions", icon: <Download className="size-4" />, run: () => { const a = document.createElement("a"); a.href = profile.cv; a.download = ""; a.click(); } },
    { id: "gh", label: "Open GitHub", group: "Links", icon: <GithubIcon className="size-4" />, run: () => window.open(profile.github, "_blank") },
    { id: "li", label: "Open LinkedIn", group: "Links", icon: <LinkedinIcon className="size-4" />, run: () => window.open(profile.linkedin, "_blank") },
  ], []);

  const shown = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    const o = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", o);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-palette", o); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);

  const run = (c?: Cmd) => { if (!c) return; setOpen(false); setTimeout(c.run, 120); };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-fg/30 px-4 pt-[14vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -20, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: -20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-fg/10 bg-ink-2 shadow-2xl"
              role="dialog" aria-label="Command palette"
            >
              <div className="flex items-center gap-3 border-b border-fg/10 px-4">
                <Search className="size-4 text-muted" />
                <input
                  ref={input} value={q}
                  onChange={(e) => { setQ(e.target.value); setSel(0); }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, shown.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                    if (e.key === "Enter") run(shown[sel]);
                  }}
                  placeholder="Type a command or search…"
                  className="flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-muted"
                />
                <kbd className="rounded border border-fg/15 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
              </div>
              <ul data-lenis-prevent className="max-h-[50vh] overflow-y-auto p-2">
                {shown.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results</li>}
                {shown.map((c, i) => (
                  <li key={c.id + c.label}>
                    {(i === 0 || shown[i - 1].group !== c.group) && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{c.group}</p>}
                    <button
                      onMouseEnter={() => setSel(i)} onClick={() => run(c)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${sel === i ? "bg-fg/10 text-fg" : "text-fg/75"}`}
                    >
                      <span className={sel === i ? "text-cyan" : "text-muted"}>{c.icon}</span>
                      <span className="flex-1">{c.label}</span>
                      {sel === i && <ArrowRight className="size-4 text-cyan" />}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full glass px-5 py-2.5 text-sm">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
