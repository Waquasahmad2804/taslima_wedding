import { useEffect, useRef, useState } from "react";
import { Music, Pause, Volume2 } from "lucide-react";
import { renderMusic, bufferToWav } from "@/lib/video/music";

/** Floating player. Starts only after the guest opens the invitation (a user gesture). */
export function MusicPlayer({ start }: { start: boolean }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [vol, setVol] = useState(0.6);

  useEffect(() => {
    if (!start || audio.current) return;
    const a = new Audio(); a.loop = true; a.volume = vol; audio.current = a;
    renderMusic(36).then((b) => {
      a.src = URL.createObjectURL(bufferToWav(b));
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    });
    return () => { a.pause(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);
  useEffect(() => { if (audio.current) audio.current.volume = vol; }, [vol]);

  if (!start) return null;
  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {}); else { a.pause(); setPlaying(false); }
  };
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 z-40 mx-auto flex max-w-sm items-center gap-2 rounded-full border border-primary bg-deep/80 p-1.5 pr-3 backdrop-blur-md shadow-glow sm:left-auto sm:right-5 sm:mx-0 sm:max-w-none sm:pr-4">
      <button type="button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"} className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
        {playing ? <Pause className="size-4" /> : <Music className="size-4" />}
      </button>
      <Volume2 className="size-4 shrink-0 text-primary" aria-hidden />
      <input type="range" min={0} max={1} step={0.05} value={vol} onChange={(e) => setVol(Number(e.target.value))} aria-label="Music volume" className="min-w-0 flex-1 accent-[var(--primary)] sm:w-20 sm:flex-none" />
    </div>
  );
}
