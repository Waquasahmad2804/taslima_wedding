import { motion } from "motion/react";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3 text-primary", className)}
      aria-hidden="true"
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent via-primary/80 to-primary sm:w-28" />
      <span className="size-1 rounded-full bg-accent/80" />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        className="shrink-0 text-accent drop-shadow-[0_0_8px_oklch(0.81_0.088_78/60%)]"
      >
        <path
          fill="currentColor"
          d="M12 1.5 14.9 9.1 22.5 12 14.9 14.9 12 22.5 9.1 14.9 1.5 12 9.1 9.1Z"
        />
        <circle cx="12" cy="12" r="2.1" fill="var(--deep)" />
      </svg>
      <span className="size-1 rounded-full bg-accent/80" />
      <span className="h-px w-16 bg-gradient-to-l from-transparent via-primary/80 to-primary sm:w-28" />
    </div>
  );
}

export function Crescent({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn(
        "mx-auto text-accent drop-shadow-[0_0_16px_oklch(0.81_0.088_78/65%)]",
        className,
      )}
    >
      <defs>
        <linearGradient id="crescentGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="50%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--gold-deep)" />
        </linearGradient>
      </defs>
      <path fill="url(#crescentGold)" d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6z" />
      <path
        fill="var(--accent)"
        d="m48 20 2.1 5.2 5.4.4-4.2 3.5 1.3 5.3-4.6-2.9-4.6 2.9 1.3-5.3-4.2-3.5 5.4-.4z"
      />
    </svg>
  );
}

export function CornerFiligree({ className = "" }: { className?: string }) {
  const corner = (pos: string) => (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("pointer-events-none absolute size-10 text-primary/70 sm:size-14", pos)}
    >
      <path d="M4 44V12C4 7.6 7.6 4 12 4H44" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 34V14C10 11.8 11.8 10 14 10H34"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.7"
      />
      <path
        d="M14 14c4 0 7 3 7 7-4 0-7-3-7-7zm0 0c0 4 3 7 7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="10" cy="10" r="2.2" fill="var(--accent)" />
    </svg>
  );
  return (
    <div
      className={cn("pointer-events-none absolute inset-3 sm:inset-4", className)}
      aria-hidden="true"
    >
      {corner("top-0 left-0")}
      {corner("top-0 right-0 -scale-x-100")}
      {corner("bottom-0 left-0 -scale-y-100")}
      {corner("bottom-0 right-0 -scale-x-100 -scale-y-100")}
    </div>
  );
}

export function MandalaBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.09]",
        className,
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        className="animate-mandala-spin size-[min(96vw,680px)] text-primary"
      >
        <g transform="translate(200,200)" fill="none" stroke="currentColor">
          <circle r="185" strokeWidth="0.8" strokeDasharray="4 6" />
          <circle r="160" strokeWidth="1" />
          <circle r="122" strokeWidth="0.8" strokeDasharray="2 5" />
          <circle r="80" strokeWidth="0.9" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <path d="M0 -185 Q24 -130 0 -80 Q-24 -130 0 -185 Z" strokeWidth="0.9" />
              <path d="M0 -150 L14 -112 L0 -74 L-14 -112 Z" strokeWidth="0.7" opacity="0.7" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export function Lantern({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div
      className={cn(
        "animate-lantern-sway pointer-events-none flex flex-col items-center",
        className,
      )}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <span className="h-10 w-px bg-gradient-to-b from-primary/10 via-primary/60 to-primary sm:h-16" />
      <svg
        width="34"
        height="58"
        viewBox="0 0 36 60"
        className="text-primary drop-shadow-[0_0_12px_oklch(0.81_0.088_78/55%)]"
      >
        <circle cx="18" cy="4" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 12 L18 7 L24 12 Z" fill="currentColor" opacity="0.85" />
        <path
          d="M10 14 H26 L29 24 L25 46 H11 L7 24 Z"
          fill="oklch(0.24 0.058 164 / 75%)"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <ellipse cx="18" cy="29" rx="4.5" ry="9" fill="oklch(0.92 0.08 84 / 75%)" />
        <ellipse cx="18" cy="30" rx="2" ry="5" fill="var(--ivory)" />
        <path d="M13 46 L18 53 L23 46 Z" fill="currentColor" opacity="0.85" />
        <line x1="18" y1="53" x2="18" y2="58" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function MihrabFrame() {
  return (
    <div
      className="pointer-events-none absolute inset-x-3 top-5 bottom-5 mx-auto max-w-[46rem] sm:inset-x-6 sm:top-8 sm:bottom-8"
      aria-hidden="true"
    >
      {/* Outer pointed Islamic arch */}
      <svg
        viewBox="0 0 600 840"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 28 820 L 28 240 Q 28 110 155 72 Q 255 42 300 12 Q 345 42 445 72 Q 572 110 572 240 L 572 820 Z"
          fill="oklch(0.16 0.04 166 / 28%)"
          stroke="url(#archGrad)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 42 806 L 42 246 Q 42 126 162 88 Q 258 58 300 30 Q 342 58 438 88 Q 558 126 558 246 L 558 806 Z"
          fill="none"
          stroke="var(--primary)"
          strokeOpacity="0.35"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Hanging lanterns inside the arch shoulders */}
      <div className="absolute top-14 left-6 hidden sm:block md:left-12">
        <Lantern delay={0} />
      </div>
      <div className="absolute top-14 right-6 hidden sm:block md:right-12">
        <Lantern delay={1.8} />
      </div>
    </div>
  );
}

export function AuroraGlow({ className = "" }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div
        className="animate-aurora absolute -top-24 left-1/2 h-[420px] w-[min(92vw,760px)] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.81 0.088 78 / 16%) 0%, oklch(0.38 0.085 162 / 26%) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}

export function Particles({ count = 30, paused = false }: { count?: number; paused?: boolean }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 37 + 7) % 100,
        delay: (i * 0.65) % 9,
        dur: 10 + ((i * 13) % 11),
        size: 2 + (i % 4),
        drift: ((i % 5) - 2) * 14,
        warm: i % 3 === 0,
      })),
    [count],
  );
  if (paused) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className={cn(
            "absolute bottom-0 rounded-full",
            d.warm
              ? "bg-accent shadow-[0_0_10px_oklch(0.92_0.058_84/80%)]"
              : "bg-primary/80 shadow-[0_0_8px_oklch(0.81_0.088_78/65%)]",
          )}
          style={{ left: `${d.left}%`, width: d.size, height: d.size }}
          animate={{
            y: [0, -920],
            x: [0, d.drift, 0],
            opacity: [0, 0.9, 0.55, 0],
            scale: [0.6, 1.15, 0.7],
          }}
          transition={{
            duration: d.dur,
            delay: d.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

export function Pattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-primary opacity-[0.065]"
      aria-hidden="true"
    >
      <defs>
        <pattern id="geo" width="88" height="88" patternUnits="userSpaceOnUse">
          <path
            d="M44 8 52 36 80 44 52 52 44 80 36 52 8 44 36 36Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <rect
            x="26"
            y="26"
            width="36"
            height="36"
            transform="rotate(45 44 44)"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="44" cy="44" r="5" fill="none" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#geo)" />
    </svg>
  );
}

export const reveal = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
};
