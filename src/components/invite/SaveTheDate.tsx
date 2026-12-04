import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Sparkles, ArrowDown } from "lucide-react";
import { wedding, venue } from "@/lib/wedding-config";
import { ScratchCard } from "./ScratchCard";
import { CornerFiligree, Divider, reveal } from "./Ornaments";

const [weekday, day, month, year] = (() => {
  const d = new Date(wedding.mainDate);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-IN", { ...o, timeZone: "Asia/Kolkata" }).format(d);
  return [
    f({ weekday: "long" }),
    f({ day: "2-digit" }),
    f({ month: "long" }),
    f({ year: "numeric" }),
  ];
})();

export function SaveTheDate() {
  const [found, setFound] = useState(0);
  const [revealAll, setRevealAll] = useState(false);
  const [summaryReady, setSummaryReady] = useState(false);

  useEffect(() => {
    if (found < 3) {
      setSummaryReady(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryReady(true), 450);
    return () => clearTimeout(id);
  }, [found]);

  const parts = [
    { k: "Day", v: day },
    { k: "Month", v: month },
    { k: "Year", v: year },
  ];

  return (
    <section
      id="date"
      className="relative mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24"
    >
      <motion.div {...reveal}>
        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-primary sm:text-xs sm:tracking-[0.38em]">
          A Little Surprise
        </p>
        <h2 className="mt-3 text-balance font-serif text-3xl font-medium text-ivory sm:text-4xl md:text-5xl">
          Scratch to Reveal the Nikah Date
        </h2>
        <Divider className="mt-5" />
        <p className="mt-4 text-sm text-beige/90 sm:text-base">
          Gently rub the gold foil with your finger or cursor to uncover the blessed date.
        </p>
      </motion.div>

      <motion.div
        {...reveal}
        className="glass-royal relative mt-8 rounded-[2rem] border border-primary/40 p-4 sm:mt-10 sm:p-8"
      >
        <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
          {parts.map((p) => (
            <ScratchCard
              key={p.k}
              label="Scratch"
              forceReveal={revealAll}
              className="aspect-square min-w-0"
              onReveal={() => setFound((n) => Math.min(3, n + 1))}
            >
              <div className="w-full px-0.5">
                <p
                  className={
                    p.k === "Month"
                      ? "mx-auto w-full max-w-full text-center font-serif font-semibold text-[clamp(0.85rem,2.8vw,2.25rem)] leading-snug text-gold-gradient"
                      : "mx-auto w-full text-center font-serif text-2xl font-semibold leading-none text-gold-gradient sm:text-4xl md:text-5xl"
                  }
                >
                  {p.v}
                </p>
                <p className="mt-2 text-center text-[9px] uppercase tracking-[0.14em] text-beige/85 sm:text-xs sm:tracking-[0.3em]">
                  {p.k}
                </p>
              </div>
            </ScratchCard>
          ))}
        </div>

        {/* Progress dots + quick reveal button */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2" aria-label={`${found} of 3 revealed`}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx < found ? "w-6 bg-accent shadow-glow" : "w-2 bg-primary/30"
                }`}
              />
            ))}
          </div>
          {found < 3 && (
            <button
              type="button"
              onClick={() => setRevealAll(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-deep/60 px-3.5 py-1 text-xs text-accent transition-colors hover:border-accent/70 hover:bg-primary/15"
            >
              <Sparkles className="size-3" aria-hidden="true" />
              Reveal all
            </button>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {summaryReady && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className="glass-royal relative mt-8 overflow-hidden rounded-[2rem] border border-accent/60 px-6 py-8 shadow-glow sm:px-10 sm:py-10"
          >
            <CornerFiligree />
            <p className="animate-gold-shimmer font-script text-4xl text-gold-gradient sm:text-6xl">
              Save the Date!
            </p>
            <p className="mt-3 text-balance font-serif text-xl font-medium text-ivory sm:text-2xl">
              {weekday}, {day} {month} {year} · Nikah at 7:00 PM
            </p>
            <p className="mt-1.5 text-balance text-sm text-beige/90 sm:text-base">
              {venue.name}, {venue.city}
            </p>
            <a
              href="#events"
              className="btn-sheen mt-5 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-deep/70 px-5 py-2 text-xs font-medium uppercase tracking-widest text-accent transition-colors hover:border-accent hover:bg-primary/15"
            >
              View Programme
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
