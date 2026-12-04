import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { CalendarPlus, MapPin, Moon, Sparkles, Flower2 } from "lucide-react";
import { wedding, enabledEvents, mapsLink, mapsEmbed, calendarLink, venue } from "@/lib/wedding-config";
import { Crescent, Divider, Particles, Pattern, reveal } from "./Ornaments";
import { ScratchCard } from "./ScratchCard";

function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`relative mx-auto w-full max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24 ${className}`}>{children}</section>;
}
function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div {...reveal} className="mb-10 sm:mb-12">
      <p className="text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs sm:tracking-[0.35em]">{kicker}</p>
      <h2 className="mt-3 text-balance font-serif text-3xl text-ivory sm:text-4xl md:text-5xl">{title}</h2>
      <Divider className="mt-5" />
    </motion.div>
  );
}

export function Hero() {
  return (
    <header className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-6 sm:py-20">
      <Pattern />
      <Particles />
      <div className="pointer-events-none absolute inset-x-4 top-8 bottom-8 mx-auto max-w-2xl rounded-t-[50%] border-2 border-primary/50 sm:inset-x-6 sm:top-10 sm:bottom-10 md:inset-x-0" aria-hidden />
      <div className="relative w-full max-w-2xl">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} dir="rtl" lang="ar"
          className="font-arabic text-3xl leading-relaxed text-accent drop-shadow-[0_0_14px_var(--primary)] sm:text-5xl">{wedding.bismillahArabic}</motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} className="mt-3 px-1 font-serif text-base italic text-beige sm:text-lg">{wedding.bismillahEnglish}</motion.p>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-8 text-[10px] uppercase tracking-[0.2em] text-primary sm:mt-10 sm:text-xs sm:tracking-[0.35em]">Together with their families</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.1 }}
          className="mt-5 text-balance font-script text-5xl leading-tight text-gold-gradient sm:mt-6 sm:text-7xl md:text-8xl">{wedding.bride.name}</motion.h1>
        <motion.p initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8 }} className="my-1 font-script text-4xl text-primary sm:my-2 sm:text-5xl">&amp;</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1, duration: 1.1 }}
          className="text-balance font-script text-4xl leading-tight text-gold-gradient sm:text-5xl md:text-6xl">{wedding.groom.name}</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>
          <p className="mt-8 font-serif text-lg text-beige sm:mt-10 sm:text-xl">Request the honour of your presence</p>
          <Divider className="my-5" />
          <p className="text-balance font-serif text-xl text-ivory sm:text-2xl">{wedding.mainDateLabel}</p>
          <p className="mt-1 text-xs tracking-[0.15em] text-primary sm:text-sm sm:tracking-widest">{venue.city.toUpperCase()}</p>
        </motion.div>
      </div>
    </header>
  );
}

export function Blessing() {
  return (
    <Section>
      <motion.div {...reveal} className="relative rounded-[2rem] border border-primary/50 bg-card/40 px-4 py-10 sm:px-14 sm:py-14">
        <Crescent />
        <p dir="rtl" lang="ar" className="mt-6 font-arabic text-xl leading-[2.2] text-accent sm:text-3xl">{wedding.verseArabic}</p>
        <Divider className="my-6" />
        <p className="mx-auto max-w-2xl font-serif text-lg italic text-beige sm:text-xl">“{wedding.verseEnglish}”</p>
        <p className="mt-4 text-xs tracking-[0.15em] text-primary sm:text-sm sm:tracking-widest">{wedding.verseRef.toUpperCase()}</p>
      </motion.div>
    </Section>
  );
}

const ICONS = { mehndi: Flower2, haldi: Flower2, nikah: Moon, dinner: Sparkles, barat: Sparkles } as Record<string, typeof Moon>;

const DIRECTIONS_FROM_EVENT_ID = "barat";

export function Events() {
  const evs = enabledEvents();
  const directionsFromIndex = evs.findIndex((e) => e.id === DIRECTIONS_FROM_EVENT_ID);
  return (
    <Section id="events">
      <Heading kicker="Join us" title="Programme" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {evs.map((e, i) => {
          const Icon = ICONS[e.id] ?? Moon;
          return (
            <motion.article key={e.id} {...reveal} transition={{ ...reveal.transition, delay: i * 0.15 }}
              className="overflow-hidden rounded-[2rem] border border-primary/60 bg-card/50 text-left">
              <div className="p-5 text-center sm:p-8">
                <motion.span className="mx-auto grid size-16 place-items-center rounded-full border border-primary text-primary" whileInView={{ rotate: [0, 12, -12, 0] }} viewport={{ once: true }} transition={{ duration: 1.4 }}>
                  <Icon className="size-7" />
                </motion.span>
                <h3 className="mt-4 text-balance font-script text-3xl text-accent sm:text-4xl">{e.name}</h3>
                <ScratchCard className="mx-auto mt-4 w-full max-w-[260px]" label="Scratch for date">
                  <p className="text-balance font-serif text-base text-ivory sm:text-xl">{e.dateLabel}</p>
                  <p className="text-sm text-primary sm:text-base">{e.timeLabel}</p>
                </ScratchCard>
                <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
                  {directionsFromIndex >= 0 && i >= directionsFromIndex && (
                    <a href={mapsLink(e)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary px-3 py-2 text-xs text-accent hover:bg-primary/15 sm:px-4 sm:text-sm"><MapPin className="size-4 shrink-0" />Directions</a>
                  )}
                  <a href={calendarLink(e)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs text-primary-foreground hover:opacity-90 sm:px-4 sm:text-sm"><CalendarPlus className="size-4 shrink-0" />Add to calendar</a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
      {evs[0] && (
        <motion.div {...reveal} className="mt-12 overflow-hidden rounded-[2rem] border border-primary/60 bg-card/50">
          <div className="p-5 sm:p-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs sm:tracking-[0.3em]">Venue</p>
            <p className="mt-2 text-balance font-script text-3xl text-accent sm:text-5xl">{venue.name}</p>
            <p className="mt-2 text-balance text-sm text-beige sm:text-base">{venue.address}</p>
            <a href={mapsLink(evs[0])} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground"><MapPin className="size-4" />Get directions</a>
          </div>
          <iframe title={`Map of ${venue.name}`} src={mapsEmbed(evs[0])} loading="lazy" className="h-72 w-full border-0" />
        </motion.div>
      )}
    </Section>
  );
}

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return { ms, d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
}
export function Countdown() {
  const target = new Date(wedding.mainDate).getTime();
  const [v, setV] = useState<ReturnType<typeof diff> | null>(null);
  useEffect(() => { setV(diff(target)); const id = setInterval(() => setV(diff(target)), 1000); return () => clearInterval(id); }, [target]);
  return (
    <Section>
      <Heading kicker="Counting the moments" title="Until the Nikah" />
      {v && v.ms === 0 ? (
        <p className="text-balance px-2 font-script text-3xl text-accent sm:text-5xl">Alhamdulillah — the blessed day is here!</p>
      ) : (
        <div className="mx-auto grid w-full max-w-2xl grid-cols-4 gap-2 sm:gap-6">
          {(["d", "h", "m", "s"] as const).map((k) => (
            <div key={k} className="min-w-0 rounded-2xl border border-primary/60 bg-deep/60 px-1 py-4 sm:py-6">
              <p className="font-serif text-2xl text-gold-gradient tabular-nums sm:text-4xl md:text-6xl">{v ? String(v[k]).padStart(2, "0") : "--"}</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-beige sm:text-xs sm:tracking-[0.3em]">{{ d: "Days", h: "Hours", m: "Minutes", s: "Seconds" }[k]}</p>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

export function Family() {
  return (
    <Section>
      <Heading kicker="With the blessings of" title="Our Families" />
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { title: "Bride's Family", name: wedding.bride.name, lines: [wedding.bride.relation] },
          { title: "Groom's Family", name: wedding.groom.name, lines: [wedding.groom.relation, wedding.groom.address] },
        ].map((f) => (
          <motion.div key={f.title} {...reveal} className="rounded-[2rem] border border-primary/50 bg-card/40 p-5 sm:p-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs sm:tracking-[0.3em]">{f.title}</p>
            <p className="mt-3 text-balance font-script text-3xl text-accent sm:text-4xl">{f.name}</p>
            {f.lines.map((l) => <p key={l} className="mt-1 text-beige">{l}</p>)}
          </motion.div>
        ))}
      </div>
      <motion.p {...reveal} className="mx-auto mt-10 max-w-2xl font-serif text-lg italic text-beige">
        With hearts full of gratitude, our families come together to celebrate this sacred bond and invite you to share in our joy.
      </motion.p>
    </Section>
  );
}

export function Closing() {
  return (
    <footer className="relative overflow-hidden px-4 py-20 text-center sm:px-6 sm:py-28">
      <Particles count={20} />
      <motion.div {...reveal} className="relative">
        <Crescent size={72} />
        <h2 className="mt-6 text-balance font-serif text-3xl text-ivory sm:text-4xl md:text-5xl">We Would Be Honoured by Your Presence</h2>
        <p className="mx-auto mt-5 max-w-xl font-serif text-base italic text-beige sm:text-lg">{wedding.blessing}</p>
        <Divider className="my-8" />
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs sm:tracking-[0.3em]">With love and best wishes</p>
        <p className="mt-3 text-balance font-script text-4xl text-gold-gradient sm:text-5xl">{wedding.complimentsFrom} &amp; Family</p>
        <ul className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          {wedding.closingFamily.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </motion.div>
    </footer>
  );
}
