import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUp,
  CalendarPlus,
  Check,
  ChevronDown,
  Copy,
  Crown,
  Flower2,
  Heart,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Utensils,
} from "lucide-react";
import {
  wedding,
  enabledEvents,
  mapsLink,
  mapsEmbed,
  calendarLink,
  venue,
  type WeddingEvent,
} from "@/lib/wedding-config";
import { cn } from "@/lib/utils";
import {
  AuroraGlow,
  CornerFiligree,
  Crescent,
  Divider,
  MandalaBackdrop,
  MihrabFrame,
  Particles,
  Pattern,
  reveal,
} from "./Ornaments";
import { ScratchCard } from "./ScratchCard";

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24",
        className,
      )}
    >
      {children}
    </section>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div {...reveal} className="mb-10 sm:mb-14">
      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-primary sm:text-xs sm:tracking-[0.38em]">
        {kicker}
      </p>
      <h2 className="mt-3 text-balance font-serif text-3xl font-medium text-ivory sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <Divider className="mt-5" />
    </motion.div>
  );
}

export function Hero({ motionPaused = false }: { motionPaused?: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <header
      ref={heroRef}
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden px-4 pt-20 pb-16 text-center sm:min-h-dvh sm:px-6 sm:py-24"
    >
      <Pattern />
      <MandalaBackdrop />
      <AuroraGlow />
      <Particles count={34} paused={motionPaused} />
      <MihrabFrame />

      <motion.div
        style={motionPaused ? {} : { y: contentY }}
        className="relative z-10 w-full max-w-2xl px-2"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          dir="rtl"
          lang="ar"
          className="font-arabic text-3xl leading-relaxed text-accent drop-shadow-[0_0_18px_oklch(0.81_0.088_78/55%)] sm:text-5xl"
        >
          {wedding.bismillahArabic}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="mt-2.5 px-1 font-serif text-base italic text-beige/90 sm:text-lg"
        >
          {wedding.bismillahEnglish}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/45 bg-deep/65 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.26em] text-accent backdrop-blur-md sm:mt-9 sm:text-xs"
        >
          <Sparkles className="size-3 text-primary" aria-hidden="true" />
          Together with their families
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="animate-gold-shimmer mt-5 text-balance font-script text-5xl leading-tight text-gold-gradient drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:mt-6 sm:text-7xl md:text-8xl"
        >
          {wedding.bride.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="my-2 flex items-center justify-center gap-3 sm:my-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/70 sm:w-16" />
          <span className="grid size-11 place-items-center rounded-full border border-primary/60 bg-deep/70 font-script text-2xl text-accent shadow-glow sm:size-13 sm:text-3xl">
            &amp;
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary/70 sm:w-16" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="animate-gold-shimmer text-balance font-script text-4xl leading-tight text-gold-gradient drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-6xl md:text-7xl"
        >
          {wedding.groom.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.9 }}
        >
          <p className="mt-7 font-serif text-lg italic text-beige sm:mt-9 sm:text-xl">
            Request the honour of your presence
          </p>
          <Divider className="my-4" />
          <p className="text-balance font-serif text-xl font-medium tracking-wide text-ivory sm:text-2xl">
            {wedding.mainDateLabel}
          </p>
          <p className="mt-1.5 text-xs font-medium tracking-[0.22em] text-primary uppercase sm:text-sm">
            {venue.city}
          </p>

          <a
            href="#blessing"
            aria-label="Scroll to wedding blessing"
            className="mt-8 inline-flex size-10 items-center justify-center rounded-full border border-primary/50 bg-deep/60 text-accent transition-transform hover:-translate-y-0.5 hover:border-accent hover:bg-primary/15"
          >
            <ChevronDown className="size-5 motion-safe:animate-bounce" aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>
    </header>
  );
}

export function Blessing() {
  return (
    <Section id="blessing">
      <motion.div
        {...reveal}
        className="glass-royal relative overflow-hidden rounded-[2rem] border border-primary/50 px-5 py-12 sm:px-14 sm:py-16"
      >
        <CornerFiligree />
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-primary/12 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <Crescent />
          <p
            dir="rtl"
            lang="ar"
            className="mt-7 font-arabic text-2xl leading-[2.3] text-accent drop-shadow-[0_2px_14px_oklch(0.81_0.088_78/30%)] sm:text-3xl md:text-4xl"
          >
            {wedding.verseArabic}
          </p>
          <Divider className="my-7" />
          <p className="mx-auto max-w-2xl font-serif text-lg italic leading-relaxed text-ivory/95 sm:text-xl">
            “{wedding.verseEnglish}”
          </p>
          <p className="mt-5 inline-block rounded-full border border-primary/35 bg-deep/60 px-4 py-1 text-[11px] font-medium tracking-[0.22em] text-primary uppercase sm:text-xs">
            {wedding.verseRef}
          </p>
        </div>
      </motion.div>
    </Section>
  );
}

const ICONS: Record<string, typeof Moon> = {
  "miladun-nabi": Moon,
  haldi: Sun,
  mehndi: Flower2,
  barat: Crown,
  nikah: Heart,
  dinner: Utensils,
  rukhsati: Sparkles,
};

const DEFAULT_SHADE = {
  glow: "radial-gradient(circle at 50% 0%, oklch(0.42 0.08 164 / 26%), transparent 70%)",
  border: "border-primary/45 hover:border-accent/70",
  badge: "Spiritual Gathering",
  iconBg: "from-emerald-950/90 to-deep border-primary/60 text-accent",
};

const EVENT_SHADES: Record<
  string,
  { glow: string; border: string; badge: string; iconBg: string }
> = {
  "miladun-nabi": DEFAULT_SHADE,
  haldi: {
    glow: "radial-gradient(circle at 50% 0%, oklch(0.68 0.14 82 / 22%), transparent 70%)",
    border: "border-primary/50 hover:border-accent/80",
    badge: "Saffron Blessings",
    iconBg: "from-amber-950/80 to-deep border-primary/70 text-accent",
  },
  mehndi: {
    glow: "radial-gradient(circle at 50% 0%, oklch(0.48 0.12 150 / 26%), transparent 70%)",
    border: "border-primary/45 hover:border-accent/75",
    badge: "Henna & Joy",
    iconBg: "from-emerald-900/80 to-deep border-primary/65 text-accent",
  },
  barat: {
    glow: "radial-gradient(circle at 50% 0%, oklch(0.45 0.13 18 / 28%), transparent 70%)",
    border: "border-primary/55 hover:border-accent/85",
    badge: "Royal Procession",
    iconBg: "from-maroon/80 to-deep border-accent/65 text-accent",
  },
  nikah: {
    glow: "radial-gradient(circle at 50% 0%, oklch(0.81 0.11 78 / 30%), transparent 72%)",
    border: "border-accent/80 shadow-glow hover:border-accent",
    badge: "The Sacred Union",
    iconBg: "from-gold-deep/45 to-deep border-accent text-ivory",
  },
  dinner: {
    glow: "radial-gradient(circle at 50% 0%, oklch(0.62 0.11 65 / 22%), transparent 70%)",
    border: "border-primary/50 hover:border-accent/80",
    badge: "Celebration Feast",
    iconBg: "from-amber-950/75 to-deep border-primary/65 text-accent",
  },
  rukhsati: {
    glow: "radial-gradient(circle at 50% 0%, oklch(0.55 0.08 28 / 24%), transparent 70%)",
    border: "border-rose-gold/45 hover:border-rose-gold/80",
    badge: "Warm Farewell",
    iconBg: "from-maroon/65 to-deep border-rose-gold/60 text-rose-gold",
  },
};

type DayFilter = "all" | "pre" | "nikah-day" | "farewell";

const FILTER_TABS: { id: DayFilter; label: string }[] = [
  { id: "all", label: "All Ceremonies" },
  { id: "pre", label: "Dec 9–11 · Festivities" },
  { id: "nikah-day", label: "Dec 12 · Nikah Day" },
  { id: "farewell", label: "Dec 13 · Rukhsati" },
];

function matchesFilter(e: WeddingEvent, filter: DayFilter) {
  if (filter === "all") return true;
  if (filter === "pre") return ["miladun-nabi", "haldi", "mehndi"].includes(e.id);
  if (filter === "nikah-day") return ["barat", "nikah", "dinner"].includes(e.id);
  return e.id === "rukhsati";
}

const DIRECTIONS_FROM_EVENT_ID = "barat";

export function Events() {
  const evs = enabledEvents();
  const directionsFromIndex = evs.findIndex((e) => e.id === DIRECTIONS_FROM_EVENT_ID);
  const [filter, setFilter] = useState<DayFilter>("all");
  const [copied, setCopied] = useState(false);

  const visibleEvents = evs.filter((e) => matchesFilter(e, filter));

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${venue.address}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <Section id="events">
      <Heading kicker="Join Us" title="Wedding Programme" />

      {/* Interactive Day Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter ceremonies by day"
        className="mx-auto mb-10 flex max-w-2xl flex-wrap items-center justify-center gap-2 rounded-full border border-primary/35 bg-deep/65 p-1.5 backdrop-blur-md"
      >
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm",
                active ? "text-primary-foreground" : "text-beige/85 hover:text-ivory",
              )}
            >
              {active && (
                <motion.span
                  layoutId="events-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-deep via-primary to-accent shadow-glow"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Symmetrically centered ceremony cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {visibleEvents.map((e, i) => {
          const originalIndex = evs.findIndex((item) => item.id === e.id);
          const Icon = ICONS[e.id] ?? Moon;
          const shade = EVENT_SHADES[e.id] ?? DEFAULT_SHADE;
          const isNikah = e.id === "nikah";
          const showDirections = directionsFromIndex >= 0 && originalIndex >= directionsFromIndex;

          return (
            <motion.article
              key={e.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "glass-royal relative w-full overflow-hidden rounded-[2rem] border text-left transition-colors duration-300 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]",
                shade.border,
              )}
            >
              {/* Per-ceremony color-shaded ambient glow */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: shade.glow }}
                aria-hidden="true"
              />

              <div className="relative z-10 flex h-full flex-col justify-between p-6 text-center sm:p-7">
                <div>
                  <span
                    className={cn(
                      "inline-block rounded-full border px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.2em]",
                      isNikah
                        ? "border-accent/60 bg-primary/20 text-accent"
                        : "border-primary/30 bg-deep/50 text-primary",
                    )}
                  >
                    {shade.badge}
                  </span>

                  <motion.span
                    className={cn(
                      "mx-auto mt-4 grid size-16 place-items-center rounded-full border bg-gradient-to-b shadow-lg",
                      shade.iconBg,
                    )}
                    whileInView={{ rotate: [0, 8, -8, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.15 }}
                  >
                    <Icon className="size-7" aria-hidden="true" />
                  </motion.span>

                  <h3 className="mt-4 text-balance font-script text-3xl text-gold-gradient sm:text-4xl">
                    {e.name}
                  </h3>

                  <ScratchCard
                    className="mx-auto mt-4 w-full max-w-[260px]"
                    label="Scratch for date"
                  >
                    <div>
                      <p className="text-balance font-serif text-base font-medium text-ivory sm:text-xl">
                        {e.dateLabel}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-accent sm:text-base">
                        {e.timeLabel}
                      </p>
                    </div>
                  </ScratchCard>
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  {showDirections && (
                    <a
                      href={mapsLink(e)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-sheen inline-flex items-center gap-1.5 rounded-full border border-primary/60 bg-deep/60 px-3.5 py-2 text-xs font-medium text-accent transition-colors hover:border-accent hover:bg-primary/15 sm:px-4 sm:text-sm"
                    >
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      Directions
                    </a>
                  )}
                  <a
                    href={calendarLink(e)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-deep via-primary to-accent px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-[1.03] sm:px-4 sm:text-sm"
                  >
                    <CalendarPlus className="size-3.5 shrink-0" aria-hidden="true" />
                    Add to calendar
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Venue Showcase */}
      {evs[0] && (
        <motion.div
          {...reveal}
          className="glass-royal relative mt-14 overflow-hidden rounded-[2rem] border border-primary/50"
        >
          <CornerFiligree />
          <div className="relative z-10 p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-deep/60 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-primary sm:text-xs">
              <MapPin className="size-3" aria-hidden="true" />
              Wedding Venue
            </span>
            <p className="mt-3 text-balance font-script text-3xl text-gold-gradient sm:text-5xl">
              {venue.name}
            </p>
            <p className="mx-auto mt-2 max-w-xl text-balance text-sm text-beige/90 sm:text-base">
              {venue.address}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={mapsLink(evs[0])}
                target="_blank"
                rel="noreferrer"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-deep via-primary to-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                <MapPin className="size-4" aria-hidden="true" />
                Get directions
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="inline-flex items-center gap-2 rounded-full border border-primary/55 bg-deep/70 px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-primary/15"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-accent" aria-hidden="true" />
                    Address copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    Copy address
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="mx-3 mb-3 overflow-hidden rounded-2xl border border-primary/40 sm:mx-6 sm:mb-6">
            <iframe
              title={`Map of ${venue.name}`}
              src={mapsEmbed(evs[0])}
              loading="lazy"
              className="h-72 w-full border-0 sm:h-80"
            />
          </div>
        </motion.div>
      )}
    </Section>
  );
}

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    ms,
    d: Math.floor(ms / 864e5),
    h: Math.floor(ms / 36e5) % 24,
    m: Math.floor(ms / 6e4) % 60,
    s: Math.floor(ms / 1e3) % 60,
  };
}

export function Countdown() {
  const target = new Date(wedding.mainDate).getTime();
  const [v, setV] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    setV(diff(target));
    const id = window.setInterval(() => setV(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { k: "d", label: "Days" },
    { k: "h", label: "Hours" },
    { k: "m", label: "Minutes" },
    { k: "s", label: "Seconds" },
  ] as const;

  return (
    <Section id="countdown">
      <Heading kicker="Counting the Moments" title="Until the Nikah" />
      {v && v.ms === 0 ? (
        <motion.div
          {...reveal}
          className="glass-royal mx-auto max-w-2xl rounded-[2rem] border border-accent/60 px-6 py-10 shadow-glow"
        >
          <p className="text-balance font-script text-4xl text-gold-gradient sm:text-5xl">
            Alhamdulillah — the blessed day is here!
          </p>
        </motion.div>
      ) : (
        <motion.div
          {...reveal}
          className="mx-auto grid w-full max-w-3xl grid-cols-4 gap-2.5 sm:gap-6"
        >
          {units.map(({ k, label }) => {
            const val = v ? String(v[k]).padStart(2, "0") : "--";
            return (
              <div
                key={k}
                className="glass-royal relative min-w-0 overflow-hidden rounded-2xl border border-primary/55 px-1.5 py-5 sm:rounded-3xl sm:py-8"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative h-9 overflow-hidden sm:h-14 md:h-16">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={val}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="font-serif text-3xl font-semibold leading-none text-gold-gradient tabular-nums sm:text-5xl md:text-6xl"
                    >
                      {val}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.16em] text-beige/85 sm:text-xs sm:tracking-[0.32em]">
                  {label}
                </p>
              </div>
            );
          })}
        </motion.div>
      )}
    </Section>
  );
}

export function Family() {
  const families = [
    {
      title: "Bride's Family",
      name: wedding.bride.name,
      lines: [wedding.bride.relation],
    },
    {
      title: "Groom's Family",
      name: wedding.groom.name,
      lines: [wedding.groom.relation, wedding.groom.address],
    },
  ];

  return (
    <Section id="family">
      <Heading kicker="With the Blessings of" title="Our Families" />
      <div className="relative grid gap-6 md:grid-cols-2 md:gap-10">
        {/* Decorative central knot on desktop */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 md:grid size-12 place-items-center rounded-full border border-accent/70 bg-deep shadow-glow"
          aria-hidden="true"
        >
          <Heart className="size-5 text-accent" />
        </div>

        {families.map((f, idx) => (
          <motion.div
            key={f.title}
            {...reveal}
            transition={{ ...reveal.transition, delay: idx * 0.12 }}
            className="glass-royal relative overflow-hidden rounded-[2rem] border border-primary/50 p-7 sm:p-10"
          >
            <CornerFiligree />
            <div className="relative z-10">
              <span className="inline-block rounded-full border border-primary/40 bg-deep/65 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-primary sm:text-xs">
                {f.title}
              </span>
              <p className="mt-4 text-balance font-script text-3xl text-gold-gradient sm:text-5xl">
                {f.name}
              </p>
              <Divider className="my-4" />
              {f.lines.map((l) => (
                <p key={l} className="mt-1.5 font-serif text-base text-beige sm:text-lg">
                  {l}
                </p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        {...reveal}
        className="mx-auto mt-10 max-w-2xl font-serif text-lg italic leading-relaxed text-beige/95 sm:text-xl"
      >
        With hearts full of gratitude, our families come together to celebrate this sacred bond and
        invite you to share in our joy.
      </motion.p>
    </Section>
  );
}

export function Closing({ motionPaused = false }: { motionPaused?: boolean }) {
  return (
    <footer className="relative overflow-hidden px-4 pt-20 pb-28 text-center sm:px-6 sm:pt-28 sm:pb-32">
      <AuroraGlow />
      <Particles count={22} paused={motionPaused} />

      <motion.div
        {...reveal}
        className="glass-royal relative mx-auto max-w-3xl overflow-hidden rounded-[2.25rem] border border-primary/55 px-6 py-12 sm:px-12 sm:py-16"
      >
        <CornerFiligree />
        <div className="relative z-10">
          <Crescent size={72} />
          <h2 className="mt-6 text-balance font-serif text-3xl font-medium text-ivory sm:text-4xl md:text-5xl">
            We Would Be Honoured by Your Presence
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-serif text-base italic leading-relaxed text-beige sm:text-lg">
            {wedding.blessing}
          </p>

          <Divider className="my-8" />

          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-primary sm:text-xs sm:tracking-[0.35em]">
            With love and best wishes
          </p>
          <p className="mt-3 text-balance font-script text-4xl text-gold-gradient sm:text-5xl">
            {wedding.complimentsFrom} &amp; Family
          </p>

          <ul
            aria-label="With compliments from"
            className="mx-auto mt-7 flex max-w-xl flex-wrap justify-center gap-2"
          >
            {wedding.closingFamily.map((name) => (
              <li
                key={name}
                className="rounded-full border border-primary/35 bg-deep/65 px-3.5 py-1 text-xs text-beige/90 sm:text-sm"
              >
                {name}
              </li>
            ))}
          </ul>

          <a
            href="#top"
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-primary/45 bg-deep/70 px-4 py-2 text-xs font-medium uppercase tracking-widest text-accent transition-colors hover:border-accent hover:bg-primary/15"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
