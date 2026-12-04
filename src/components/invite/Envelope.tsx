import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Sparkles, DoorOpen } from "lucide-react";
import { wedding } from "@/lib/wedding-config";
import { cn } from "@/lib/utils";
import { AuroraGlow, Crescent, Divider, MandalaBackdrop, Particles, Pattern } from "./Ornaments";

/**
 * Royal double-gate invitation reveal.
 * Tapping the central wax seal, gates, or button unseals the ribbon and swings
 * both velvet-emerald filigree doors open in 3D perspective to welcome guests inside.
 */
export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [stage, setStage] = useState<0 | 1>(0);
  const prefersReduced = useReducedMotion();

  const open = () => {
    if (stage) return;
    setStage(1);
    window.setTimeout(onOpen, prefersReduced ? 650 : 2100);
  };

  const gateTransition = {
    delay: 0.32,
    duration: 1.25,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-x-clip overflow-y-auto bg-emerald-glow px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6"
      exit={{ opacity: 0, scale: prefersReduced ? 1 : 1.08 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <Pattern />
      <MandalaBackdrop />
      <AuroraGlow />
      <Particles count={28} />

      {/* Header Intro */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: stage ? 0.15 : 1, y: stage ? -10 : 0 }}
        transition={{ delay: 0.1, duration: stage ? 0.45 : 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/45 bg-deep/65 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.26em] text-accent backdrop-blur-md sm:text-xs">
          <Sparkles className="size-3 text-primary" aria-hidden="true" />
          Nikah Invitation
        </span>

        <h1 className="mt-3.5 max-w-[min(100%,24rem)] px-2 font-serif text-3xl font-medium tracking-wide text-ivory sm:text-5xl">
          You Are Cordially Invited
        </h1>
        <p className="mt-1.5 max-w-xs px-2 font-serif text-base italic text-beige sm:text-lg">
          Open the doors to our celebration of love &amp; faith
        </p>
        <Divider className="mt-3.5" />
      </motion.div>

      {/* Royal Double-Gate Portal */}
      <motion.button
        type="button"
        onClick={open}
        aria-label="Open wedding invitation doors"
        animate={stage && !prefersReduced ? { scale: 1.07 } : { scale: 1 }}
        transition={{ delay: 0.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "group relative z-10 mt-6 flex h-[285px] w-full max-w-[290px] shrink-0 cursor-pointer items-stretch justify-center rounded-t-[145px] rounded-b-2xl border-2 border-primary/75 bg-deep/90 p-2 shadow-[0_30px_90px_-10px_rgba(0,0,0,0.85),0_0_50px_oklch(0.81_0.088_78/22%)] [perspective:1500px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-deep sm:mt-8 sm:h-[340px] sm:max-w-[330px] sm:rounded-t-[165px]",
          stage && "pointer-events-none",
        )}
      >
        {/* Outer Archway Inner Trim */}
        <div className="relative flex h-full w-full overflow-hidden rounded-t-[136px] rounded-b-xl border border-primary/45 bg-deep [transform-style:preserve-3d] sm:rounded-t-[156px]">
          {/* Illuminated Interior Card Revealed Behind the Opening Doors */}
          <div
            className="absolute inset-0 z-0 flex flex-col items-center justify-center px-4 text-center"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, oklch(0.36 0.085 162 / 90%) 0%, oklch(0.2 0.05 165) 55%, oklch(0.13 0.035 167) 100%)",
            }}
          >
            {/* Warm golden light spill blooming when gates unseal */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0.15, scale: 0.6 }}
              animate={stage ? { opacity: 1, scale: 1.15 } : { opacity: 0.15, scale: 0.6 }}
              transition={{ delay: 0.25, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, oklch(0.92 0.08 84 / 45%) 0%, oklch(0.81 0.088 78 / 15%) 42%, transparent 72%)",
              }}
            />

            <motion.div
              className="relative z-10 flex flex-col items-center"
              initial={{ opacity: 0.35, scale: 0.92 }}
              animate={stage ? { opacity: 1, scale: 1 } : { opacity: 0.35, scale: 0.92 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Crescent size={42} />
              <p className="mt-3 font-serif text-[10px] uppercase tracking-[0.28em] text-accent">
                Bismillah
              </p>
              <p className="mt-2 font-script text-4xl leading-none text-gold-gradient sm:text-5xl">
                Taslima &amp; Wasim
              </p>
              <div className="my-2.5 h-px w-20 bg-gradient-to-r from-transparent via-accent/80 to-transparent" />
              <p className="font-serif text-xs font-medium tracking-wide text-ivory sm:text-sm">
                {wedding.mainDateLabel}
              </p>
            </motion.div>
          </div>

          {/* Left Gate Leaf */}
          <motion.div
            className="relative z-20 h-full w-1/2 origin-left overflow-hidden border-r border-primary/50"
            style={{
              backfaceVisibility: "hidden",
              background:
                "linear-gradient(155deg, oklch(0.27 0.062 164) 0%, oklch(0.18 0.048 166) 55%, oklch(0.13 0.036 167) 100%)",
            }}
            animate={
              stage
                ? prefersReduced
                  ? { opacity: 0 }
                  : { rotateY: -108, opacity: 0.88 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={gateTransition}
          >
            {/* Subtle Islamic lattice texture on door */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, oklch(0.81 0.088 78 / 45%) 0 1px, transparent 1px 18px), repeating-linear-gradient(-45deg, oklch(0.81 0.088 78 / 45%) 0 1px, transparent 1px 18px)",
              }}
              aria-hidden="true"
            />
            {/* Inner Gold Molding Panel */}
            <div className="pointer-events-none absolute inset-y-4 right-2 left-3 rounded-tl-[115px] rounded-bl-md border border-primary/55 sm:inset-y-5 sm:left-4">
              <div className="absolute inset-2 rounded-tl-[105px] border border-primary/30" />
            </div>
            {/* Left Door Handle Ring */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 rounded-full border border-accent/85 bg-gold-deep/60 shadow-glow"
            />
          </motion.div>

          {/* Right Gate Leaf */}
          <motion.div
            className="relative z-20 h-full w-1/2 origin-right overflow-hidden border-l border-primary/50"
            style={{
              backfaceVisibility: "hidden",
              background:
                "linear-gradient(205deg, oklch(0.27 0.062 164) 0%, oklch(0.18 0.048 166) 55%, oklch(0.13 0.036 167) 100%)",
            }}
            animate={
              stage
                ? prefersReduced
                  ? { opacity: 0 }
                  : { rotateY: 108, opacity: 0.88 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={gateTransition}
          >
            {/* Subtle Islamic lattice texture on door */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, oklch(0.81 0.088 78 / 45%) 0 1px, transparent 1px 18px), repeating-linear-gradient(-45deg, oklch(0.81 0.088 78 / 45%) 0 1px, transparent 1px 18px)",
              }}
              aria-hidden="true"
            />
            {/* Inner Gold Molding Panel */}
            <div className="pointer-events-none absolute inset-y-4 right-3 left-2 rounded-tr-[115px] rounded-br-md border border-primary/55 sm:inset-y-5 sm:right-4">
              <div className="absolute inset-2 rounded-tr-[105px] border border-primary/30" />
            </div>
            {/* Right Door Handle Ring */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 rounded-full border border-accent/85 bg-gold-deep/60 shadow-glow"
            />
          </motion.div>

          {/* Horizontal Gold Silk Ribbon Band Across Doors */}
          <AnimatePresence>
            {!stage && (
              <motion.div
                key="ribbon"
                aria-hidden="true"
                exit={{ scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-5 -translate-y-1/2 border-y border-accent/60 shadow-lg"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.66 0.105 74 / 85%) 0%, oklch(0.89 0.075 84 / 95%) 50%, oklch(0.66 0.105 74 / 85%) 100%)",
                }}
              />
            )}
          </AnimatePresence>

          {/* Central Sculpted Maroon & Gold Wax Seal Lock */}
          <AnimatePresence>
            {!stage && (
              <motion.div
                key="seal"
                className="absolute top-1/2 left-1/2 z-40 grid size-[4.75rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-accent/90 shadow-[0_12px_32px_rgba(0,0,0,0.7),0_0_30px_oklch(0.81_0.088_78/50%)] transition-transform duration-300 group-hover:scale-105 sm:size-22"
                style={{
                  background:
                    "radial-gradient(circle at 32% 28%, #9b293f 0%, #6E1929 52%, #420c16 100%)",
                }}
                exit={{ scale: 1.5, rotate: 22, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="pointer-events-none absolute inset-1.5 rounded-full border border-accent/60" />
                <Crescent size={36} className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.button>

      {/* Primary Open Button */}
      <motion.button
        type="button"
        onClick={open}
        disabled={stage === 1}
        className="btn-sheen relative z-10 mt-7 inline-flex items-center gap-2.5 rounded-full border border-accent/75 bg-gradient-to-r from-gold-deep via-primary to-accent px-7 py-3.5 font-serif text-base font-semibold tracking-wider text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 sm:mt-9 sm:px-9 sm:text-lg"
        initial={{ opacity: 0, y: 12 }}
        animate={stage ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: stage ? 0.25 : 0.7 }}
      >
        <DoorOpen className="size-4" aria-hidden="true" />
        Open Invitation
      </motion.button>

      <motion.p
        className="relative z-10 mt-2.5 text-[11px] tracking-[0.22em] text-beige/80 uppercase"
        animate={{ opacity: stage ? 0 : 0.85 }}
        transition={{ duration: 0.3 }}
      >
        Tap the wax seal to unseal &amp; enter
      </motion.p>
    </motion.div>
  );
}
