import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { wedding, venue } from "@/lib/wedding-config";
import { ScratchCard } from "./ScratchCard";
import { Divider, reveal } from "./Ornaments";

const [weekday, day, month, year] = (() => {
  const d = new Date(wedding.mainDate);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { ...o, timeZone: "Asia/Kolkata" }).format(d);
  return [f({ weekday: "long" }), f({ day: "2-digit" }), f({ month: "long" }), f({ year: "numeric" })];
})();

export function SaveTheDate() {
  const [found, setFound] = useState(0);
  const [summaryReady, setSummaryReady] = useState(false);

  useEffect(() => {
    if (found < 3) {
      setSummaryReady(false);
      return;
    }
    const id = window.setTimeout(() => setSummaryReady(true), 700);
    return () => clearTimeout(id);
  }, [found]);

  const parts = [
    { k: "Day", v: day },
    { k: "Month", v: month },
    { k: "Year", v: year },
  ];
  return (
    <section className="relative mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
      <motion.div {...reveal}>
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs sm:tracking-[0.35em]">A little surprise</p>
        <h2 className="mt-3 text-balance font-serif text-3xl text-ivory sm:text-4xl md:text-5xl">Scratch to Reveal the Nikah Date</h2>
        <Divider className="mt-5" />
        <p className="mt-4 text-sm text-beige sm:text-base">Use your finger or mouse to scratch away the gold.</p>
      </motion.div>
      <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-6">
        {parts.map((p) => (
          <ScratchCard
            key={p.k}
            label="Scratch"
            className="min-w-0 aspect-square"
            onReveal={() => setFound((n) => n + 1)}
          >
            <div className="w-full px-0.5">
              <p
                className={
                  p.k === "Month"
                    ? "mx-auto w-full max-w-full text-center font-serif text-[clamp(0.7rem,2.6vw,2.25rem)] leading-snug text-gold-gradient"
                    : "mx-auto w-full text-center font-serif text-xl leading-none text-gold-gradient sm:text-3xl md:text-5xl"
                }
              >
                {p.v}
              </p>
              <p className="mt-1.5 text-center text-[9px] uppercase tracking-[0.12em] text-beige sm:text-xs sm:tracking-[0.3em]">{p.k}</p>
            </div>
          </ScratchCard>
        ))}
      </div>
      <motion.div
        initial={false}
        animate={summaryReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-live="polite"
        className="mt-10"
      >
        {summaryReady && (
          <>
            <p className="font-script text-4xl text-accent sm:text-6xl">Save the Date!</p>
            <p className="mt-3 text-balance font-serif text-lg text-ivory sm:text-xl">{weekday}, {day} {month} {year} · Nikah at 7:00 PM</p>
            <p className="mt-1 text-balance text-sm text-beige sm:text-base">{venue.name}, {venue.city}</p>
          </>
        )}
      </motion.div>
    </section>
  );
}
