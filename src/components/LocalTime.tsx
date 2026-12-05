"use client";

import { useEffect, useState } from "react";

/** Live clock in Karachi time (renders a placeholder on the server). */
export function LocalTime({ seconds = false }: { seconds?: boolean }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", ...(seconds ? { second: "2-digit" } : {}),
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);
  return <span suppressHydrationWarning className="tabular-nums">{t}</span>;
}
