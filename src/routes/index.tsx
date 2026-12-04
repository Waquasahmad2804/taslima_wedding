import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Envelope } from "@/components/invite/Envelope";
import { Hero, Blessing, Events, Countdown, Family, Closing } from "@/components/invite/Sections";
import { SaveTheDate } from "@/components/invite/SaveTheDate";
import { MusicPlayer } from "@/components/invite/MusicPlayer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Taslima & Wasim — Wedding Invitation" },
      { name: "description", content: "Join us for the Nikah of Taslima Fatima & Mohammad Wasim Ansari on 12 December 2026 in Jamshedpur." },
      { property: "og:title", content: "Taslima & Wasim — Wedding Invitation" },
      { property: "og:description", content: "You are cordially invited to the Nikah of Taslima Fatima & Mohammad Wasim Ansari." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [envelopeClosing, setEnvelopeClosing] = useState(false);
  const [contentReady, setContentReady] = useState(false);

  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-emerald-glow text-foreground">
      <AnimatePresence onExitComplete={() => setContentReady(true)}>
        {!envelopeClosing && (
          <Envelope
            key="envelope"
            onOpen={() => setEnvelopeClosing(true)}
          />
        )}
      </AnimatePresence>
      {contentReady && (
        <motion.main
          className="w-full overflow-x-clip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Hero />
          <Blessing />
          <SaveTheDate />
          <Events />
          <Countdown />
          <Family />
          <Closing />
        </motion.main>
      )}
      <MusicPlayer start={contentReady} />
    </div>
  );
}
