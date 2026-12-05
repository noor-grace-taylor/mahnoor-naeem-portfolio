import { marquee } from "@/lib/content";

export function Marquee({ items = marquee, reverse = false, className = "" }: { items?: string[]; reverse?: boolean; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] ${className}`}>
      <div className={`flex shrink-0 items-center gap-10 pr-10 ${reverse ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-medium text-fg/60 md:text-4xl">
            {t}
            <span className="text-base text-star md:text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechBand() {
  return (
    <div className="relative z-10 -rotate-1 border-y border-fg/10 bg-ink-2/80 py-6 backdrop-blur">
      <Marquee />
    </div>
  );
}
