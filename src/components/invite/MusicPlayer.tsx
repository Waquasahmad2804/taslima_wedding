import { useEffect, useRef, useState } from "react";
import { Music, Pause, Sparkles, Volume2 } from "lucide-react";
import { renderMusic, bufferToWav } from "@/lib/video/music";
import { cn } from "@/lib/utils";

/** Floating capsule: audio player + ambient motion control. Starts audio after guest opens the envelope. */
export function MusicPlayer({
  start,
  motionPaused,
  onToggleMotion,
}: {
  start: boolean;
  motionPaused?: boolean;
  onToggleMotion?: () => void;
}) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [vol, setVol] = useState(0.6);

  useEffect(() => {
    if (!start || audio.current) return;
    const a = new Audio();
    a.loop = true;
    a.volume = vol;
    audio.current = a;
    renderMusic(36).then((b) => {
      a.src = URL.createObjectURL(bufferToWav(b));
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    });
    return () => {
      a.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  useEffect(() => {
    if (audio.current) audio.current.volume = vol;
  }, [vol]);

  if (!start) return null;

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 z-40 mx-auto flex max-w-sm items-center gap-2 rounded-full border border-primary/65 bg-deep/85 p-1.5 pr-3 backdrop-blur-md shadow-glow sm:left-auto sm:right-5 sm:mx-0 sm:max-w-none sm:pr-4">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="btn-sheen grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent via-primary to-gold-deep text-primary-foreground shadow-sm transition-transform hover:scale-105"
      >
        {playing ? <Pause className="size-4" /> : <Music className="size-4" />}
      </button>

      {/* Equalizer micro-indicator */}
      <div className="flex h-4 items-end gap-0.5 px-0.5" aria-hidden="true">
        {[0, 1, 2].map((bar) => (
          <span
            key={bar}
            className={cn(
              "w-0.5 rounded-full bg-accent transition-all duration-300",
              playing ? "motion-safe:animate-pulse" : "opacity-40",
            )}
            style={{
              height: playing ? `${8 + ((bar * 5) % 9)}px` : "4px",
              animationDelay: `${bar * 0.2}s`,
            }}
          />
        ))}
      </div>

      <Volume2 className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={vol}
        onChange={(e) => setVol(Number(e.target.value))}
        aria-label="Music volume"
        className="min-w-0 flex-1 accent-[var(--primary)] sm:w-20 sm:flex-none"
      />

      {onToggleMotion && (
        <button
          type="button"
          onClick={onToggleMotion}
          aria-label={motionPaused ? "Resume ambient sparkles" : "Pause ambient sparkles"}
          title={motionPaused ? "Resume ambient sparkles" : "Pause ambient sparkles"}
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-full border transition-colors",
            motionPaused
              ? "border-primary/30 bg-deep/60 text-muted-foreground hover:text-accent"
              : "border-primary/50 bg-primary/15 text-accent hover:bg-primary/25",
          )}
        >
          <Sparkles className="size-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
