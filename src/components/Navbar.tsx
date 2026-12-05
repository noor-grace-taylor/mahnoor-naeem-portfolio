"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { nav, profile } from "@/lib/content";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setScrolled(y > 30);
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <nav
          className={`flex w-full max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 ${
            scrolled ? "glass shadow-[0_10px_30px_-14px_rgb(17_17_24/0.25)]" : "border border-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-3 rounded-full pl-1 pr-3">
            <span className="grid size-9 place-items-center rounded-full bg-fg font-display text-sm font-bold text-ink transition-transform duration-300 group-hover:rotate-[-8deg]">
              MN
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-[15px] font-semibold tracking-tight">Mahnoor Naeem</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">AI Engineer</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 rounded-full border border-fg/[0.08] bg-fg/[0.03] p-1 lg:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={`relative isolate block rounded-full px-4 py-1.5 text-sm transition-colors ${active === n.id ? "text-fg" : "text-fg/60 hover:text-fg"}`}>
                  {active === n.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink-2 shadow-[0_1px_3px_rgb(17_17_24/0.12)] ring-1 ring-fg/[0.06]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.dispatchEvent(new Event("open-palette"))}
              aria-label="Open command palette"
              data-cursor="Search"
              className="hidden items-center gap-2 rounded-full glass px-3 py-2 font-mono text-xs text-muted transition hover:text-fg md:flex"
            >
              <Search className="size-3.5" /> <kbd>Ctrl K</kbd>
            </button>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgb(17_17_24/0.6)] md:flex"
            >
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse-dot" />
              Hire me
            </a>
            <button
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full glass lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 5%)" }}
            animate={{ clipPath: "circle(150% at 95% 5%)" }}
            exit={{ clipPath: "circle(0% at 95% 5%)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col bg-ink-2 px-6 pb-10 pt-6"
          >
            <div className="flex justify-end">
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full glass" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-10 flex flex-1 flex-col gap-2">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.03, duration: 0.3 }}>
                  <a onClick={() => setOpen(false)} href={`#${n.id}`} className="group flex items-center justify-between border-b border-fg/10 py-4 font-display text-4xl font-semibold">
                    {n.label}
                    <ArrowUpRight className="size-6 text-muted transition-transform group-hover:rotate-45 group-hover:text-cyan" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="eyebrow">{profile.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
