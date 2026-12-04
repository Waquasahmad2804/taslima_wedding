import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { wedding } from "@/lib/wedding-config";
import { cn } from "@/lib/utils";
import { Crescent, Particles, Pattern } from "./Ornaments";

export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [stage, setStage] = useState<0 | 1>(0);
  const open = () => {
    if (stage) return;
    setStage(1);
    setTimeout(onOpen, 2800);
  };
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-x-clip overflow-y-auto bg-emerald-glow px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6"
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.85 }}
    >
      <Pattern />
      <Particles />
      <motion.p
        className="max-w-[min(100%,22rem)] px-2 text-center font-serif text-2xl text-accent sm:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: stage ? 0.25 : 1, y: 0 }}
        transition={{ delay: 0.2, duration: stage ? 0.4 : 1 }}
      >
        You Are Cordially Invited
      </motion.p>
      <motion.p
        className="mt-2 max-w-xs px-2 text-center font-serif text-base italic text-beige sm:text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage ? 0.2 : 1 }}
        transition={{ delay: 0.6, duration: stage ? 0.4 : 1 }}
      >
        A Celebration of Love &amp; Faith
      </motion.p>

      <button
        type="button"
        onClick={open}
        aria-label="Open invitation"
        className={cn(
          "relative mt-8 h-[200px] w-full max-w-[340px] shrink-0 [perspective:1200px] sm:mt-12 sm:h-[280px] sm:max-w-[420px]",
          stage && "overflow-visible",
        )}
      >
        {/* Envelope body */}
        <div className="absolute inset-0 z-0 rounded-md bg-beige shadow-2xl" />

        {/* Invitation card — rises above envelope layers when opening */}
        <motion.div
          className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-sm border-2 border-primary bg-ivory p-3 text-center shadow-lg sm:inset-x-6 sm:top-4 sm:bottom-4 sm:p-4"
          style={{ zIndex: stage ? 50 : 10 }}
          animate={stage ? { y: "-58%", scale: 1.04 } : { y: 0, scale: 1 }}
          transition={{ delay: 0.55, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-script text-3xl leading-none text-deep sm:text-4xl">Taslima &amp; Wasim</p>
          <p className="mt-2 max-w-[14rem] font-serif text-xs leading-snug text-deep sm:max-w-none sm:text-sm">{wedding.mainDateLabel}</p>
        </motion.div>

        {/* Front pocket — fades so the card stays readable */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 rounded-md bg-beige [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]"
          animate={{ opacity: stage ? 0 : 1 }}
          transition={{ delay: stage ? 0.45 : 0, duration: 0.35 }}
        />

        {/* Top flap */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%] origin-top rounded-t-md bg-beige brightness-95 [clip-path:polygon(0_0,100%_0,50%_100%)]"
          style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
          animate={stage ? { rotateX: -165, opacity: 0, y: -8 } : { rotateX: 0, opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
        />

        <AnimatePresence>
          {!stage && (
            <motion.div
              key="seal"
              className="absolute left-1/2 top-[56%] z-40 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[image:var(--gradient-gold)] shadow-glow sm:size-20"
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-primary-foreground"><Crescent size={40} /></span>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <motion.button
        type="button"
        onClick={open}
        disabled={stage === 1}
        className="mt-8 rounded-full border border-primary bg-primary/10 px-6 py-3 font-serif text-base tracking-wide text-accent backdrop-blur-sm disabled:pointer-events-none disabled:opacity-40 sm:mt-14 sm:px-8 sm:text-lg"
        animate={stage ? { opacity: 0 } : { opacity: 1, boxShadow: ["0 0 0px var(--primary)", "0 0 28px var(--primary)", "0 0 0px var(--primary)"] }}
        transition={{ duration: stage ? 0.3 : 2.4, repeat: stage ? 0 : Infinity }}
      >
        Open Invitation
      </motion.button>
    </motion.div>
  );
}