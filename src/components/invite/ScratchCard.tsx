import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Gold-foil layer the guest scratches away (finger or mouse) to reveal what's underneath. */
export function ScratchCard({
  children,
  label = "Scratch to reveal",
  className = "",
  onReveal,
  threshold = 0.45,
}: {
  children: ReactNode;
  label?: string;
  className?: string;
  onReveal?: () => void;
  threshold?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const drawing = useRef(false);
  const moves = useRef(0);
  const scratched = useRef(false);
  const revealNotified = useRef(false);

  useEffect(() => {
    const el = wrap.current, c = cv.current;
    if (!el || !c || done) return;

    const paint = () => {
      if (scratched.current) return;
      const { width, height } = el.getBoundingClientRect();
      if (width < 1 || height < 1) return;
      const dpr = window.devicePixelRatio || 1;
      c.width = width * dpr;
      c.height = height * dpr;
      const ctx = c.getContext("2d")!;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.scale(dpr, dpr);
      const g = ctx.createLinearGradient(0, 0, width, height);
      const css = getComputedStyle(el);
      const a = css.getPropertyValue("--accent").trim() || "#F1DCA7";
      const p = css.getPropertyValue("--primary").trim() || "#D4AF72";
      g.addColorStop(0, a);
      g.addColorStop(0.5, p);
      g.addColorStop(1, a);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = "#fff";
      for (let i = 0; i < 140; i++) ctx.fillRect((i * 53) % width, (i * 97) % height, 1.5, 1.5);
      ctx.globalAlpha = 1;
      ctx.fillStyle = css.getPropertyValue("--primary-foreground").trim() || "#04261C";
      ctx.font = `600 ${Math.max(10, Math.min(16, width / 12))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`✦ ${label} ✦`, width / 2, height / 2);
      ctx.globalCompositeOperation = "destination-out";
    };

    paint();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      if (scratched.current) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(paint, 120);
    });
    ro.observe(el);
    return () => {
      clearTimeout(resizeTimer);
      ro.disconnect();
    };
  }, [label, done]);

  const finishReveal = () => {
    if (revealNotified.current) return;
    revealNotified.current = true;
    drawing.current = false;
    setDone(true);
    setCelebrate(true);
    window.setTimeout(() => setCelebrate(false), 480);
    window.setTimeout(() => onReveal?.(), 320);
  };

  const scratch = (e: React.PointerEvent) => {
    if (done) return;
    e.preventDefault();
    scratched.current = true;
    const c = cv.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const ctx = c.getContext("2d")!;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(18, r.width / 12), 0, Math.PI * 2);
    ctx.fill();
    if (++moves.current % 8 === 0) {
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let clear = 0;
      for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++;
      if (clear / (data.length / 64) > threshold) finishReveal();
    }
  };

  const startDraw = (e: React.PointerEvent) => {
    if (done) return;
    drawing.current = true;
    scratched.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    scratch(e);
  };

  const endDraw = (e: React.PointerEvent) => {
    drawing.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
  };

  return (
    <div
      ref={wrap}
      className={cn(
        "relative touch-none overflow-hidden overscroll-contain rounded-2xl border border-primary/60 bg-deep/60 p-2 sm:p-4",
        done && "border-primary/80",
        className,
      )}
    >
      <div
        className={cn(
          "flex min-h-[5.25rem] w-full items-center justify-center text-center transition-transform duration-300 sm:min-h-0",
          celebrate && "scale-[1.03]",
        )}
      >
        {children}
      </div>
      {!done && (
        <canvas
          ref={cv}
          aria-label={label}
          role="img"
          className="absolute inset-0 z-10 h-full w-full cursor-grab touch-none select-none"
          onPointerDown={startDraw}
          onPointerMove={(e) => {
            if (drawing.current) scratch(e);
          }}
          onPointerUp={endDraw}
          onPointerCancel={endDraw}
        />
      )}
      <button
        type="button"
        onClick={finishReveal}
        className={`sr-only focus:not-sr-only focus:absolute focus:bottom-1 focus:right-2 focus:z-30 focus:text-xs focus:text-primary ${done ? "hidden" : ""}`}
      >
        Reveal
      </button>
    </div>
  );
}