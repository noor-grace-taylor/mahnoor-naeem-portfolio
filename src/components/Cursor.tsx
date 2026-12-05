"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** A ring that trails the pointer, grows over links and shows a label (data-cursor="View"). Desktop only. */
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, textarea");
      setHover(!!t && !t.matches("input, textarea"));
      setLabel(t?.dataset.cursor ?? "");
    };
    const d = () => setDown(true), u = () => setDown(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", d); window.removeEventListener("pointerup", u); };
  }, [x, y]);

  if (!on) return null;
  const size = label ? 76 : hover ? 52 : 30;
  return (
    <motion.div
      aria-hidden
      style={{ left: sx, top: sy }}
      animate={{ width: size, height: size, scale: down ? 0.85 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={`pointer-events-none fixed z-[100] grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border ${
        label ? "border-transparent bg-fg text-ink" : hover ? "border-cyan bg-cyan/10" : "border-fg/40"
      }`}
    >
      <AnimatePresence>
        {label && (
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="font-mono text-[11px] font-semibold uppercase tracking-wider">
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
