import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { Envelope } from "@/components/invite/Envelope";
import { Hero, Blessing, Events, Countdown, Family, Closing } from "@/components/invite/Sections";
import { SaveTheDate } from "@/components/invite/SaveTheDate";
import { MusicPlayer } from "@/components/invite/MusicPlayer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Taslima & Wasim — Wedding Invitation" },
      {
        name: "description",
        content:
          "Join us for the Nikah of Taslima Fatima & Mohammad Wasim Ansari on 12 December 2026 in Jamshedpur.",
      },
      { property: "og:title", content: "Taslima & Wasim — Wedding Invitation" },
      {
        property: "og:description",
        content:
          "You are cordially invited to the Nikah of Taslima Fatima & Mohammad Wasim Ansari.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://taslimawedding.vercel.app/" },
      { property: "og:image", content: "https://taslimawedding.vercel.app/taslima_wedding.png" },
      { property: "og:image:width", content: "1265" },
      { property: "og:image:height", content: "1243" },
      {
        property: "og:image:alt",
        content: "Wedding invitation for Taslima and Wasim — Saturday, 12 December 2026",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://taslimawedding.vercel.app/taslima_wedding.png" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { href: "#blessing", label: "Blessing" },
  { href: "#date", label: "Date" },
  { href: "#events", label: "Programme" },
  { href: "#countdown", label: "Countdown" },
  { href: "#family", label: "Families" },
];

function TopNav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <motion.nav
      aria-label="Invitation sections"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-30 border-b border-primary/25 bg-deep/95"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a
          href="#top"
          className="font-script text-2xl leading-none text-gold-gradient transition-opacity hover:opacity-85"
        >
          T &amp; W
        </a>
        <div className="flex items-center gap-3 overflow-x-auto sm:gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 text-[11px] font-medium uppercase tracking-[0.16em] text-beige/85 transition-colors hover:text-accent sm:text-xs"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-gold-deep via-accent to-primary"
      />
    </motion.nav>
  );
}

function Index() {
  const [envelopeClosing, setEnvelopeClosing] = useState(false);
  const [contentReady, setContentReady] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-svh w-full overflow-x-clip bg-emerald-glow text-foreground">
        <AnimatePresence onExitComplete={() => setContentReady(true)}>
          {!envelopeClosing && <Envelope key="envelope" onOpen={() => setEnvelopeClosing(true)} />}
        </AnimatePresence>

        {contentReady && (
          <>
            <TopNav />
            <motion.main
              className="w-full overflow-x-clip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Hero motionPaused={motionPaused} />
              <Blessing />
              <SaveTheDate />
              <Events />
              <Countdown />
              <Family />
              <Closing motionPaused={motionPaused} />
            </motion.main>
          </>
        )}

        <MusicPlayer
          start={contentReady}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
        />
      </div>
    </MotionConfig>
  );
}
