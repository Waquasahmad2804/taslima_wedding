import { motion } from "motion/react";
import { useMemo } from "react";

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-primary ${className}`} aria-hidden>
      <span className="h-px w-16 bg-primary/70 sm:w-28" />
      <span className="size-2.5 rotate-45 bg-primary" />
      <span className="h-px w-16 bg-primary/70 sm:w-28" />
    </div>
  );
}

export function Crescent({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className="mx-auto text-primary drop-shadow-[0_0_12px_var(--primary)]">
      <path fill="currentColor" d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6z" />
      <path fill="currentColor" d="m48 22 2 5 5 .4-4 3.3 1.3 5-4.3-2.8-4.3 2.8 1.3-5-4-3.3 5-.4z" />
    </svg>
  );
}

export function Particles({ count = 36 }: { count?: number }) {
  const dots = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      left: (i * 37) % 100, delay: (i * 0.7) % 9, dur: 9 + ((i * 13) % 10), size: 2 + (i % 4),
    })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-full bg-accent shadow-glow"
          style={{ left: `${d.left}%`, width: d.size, height: d.size }}
          animate={{ y: [0, -900], opacity: [0, 1, 0] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

export function Pattern() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full text-primary opacity-[0.08]" aria-hidden>
      <defs>
        <pattern id="geo" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M40 8 48 32 72 40 48 48 40 72 32 48 8 40 32 32Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="24" y="24" width="32" height="32" transform="rotate(45 40 40)" fill="none" stroke="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#geo)" />
    </svg>
  );
}

export const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};
