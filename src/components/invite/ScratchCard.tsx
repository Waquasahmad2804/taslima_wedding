import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/** Brushed gold-foil layer the guest scratches away (finger or mouse) to reveal what's underneath. */
export function ScratchCard({
  children,
  label = "Scratch to reveal",
  className = "",
  onReveal,
  threshold = 0.42,
  forceReveal = false,
}: {
  children: ReactNode;
  label?: string;
  className?: string;
  onReveal?: () => void;
  threshold?: number;
  forceReveal?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const drawing = useRef(false);
  const moves = useRef(0);
  const scratched = useRef(false);
  const revealNotified = useRef(false);

  const finishReveal = useCallback(() => {
    if (revealNotified.current) return;
    revealNotified.current = true;
    drawing.current = false;
    setDone(true);
    setCelebrate(true);
    window.setTimeout(() => setCelebrate(false), 620);
    window.setTimeout(() => onReveal?.(), 280);
  }, [onReveal]);

  useEffect(() => {
    if (forceReveal && !done) {
      finishReveal();
    }
  }, [forceReveal, done, finishReveal]);

  useEffect(() => {
    const el = wrap.current,
      c = cv.current;
    if (!el || !c || done) return;

    const paint = () => {
      if (scratched.current) return;
      const { width, height } = el.getBoundingClientRect();
      if (width < 1 || height < 1) return;
      const dpr = window.devicePixelRatio || 1;
      c.width = width * dpr;
      c.height = height * dpr;
      const ctx = c.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.scale(dpr, dpr);

      const css = getComputedStyle(el);
      const a = css.getPropertyValue("--accent").trim() || "#F7E5B8";
      const p = css.getPropertyValue("--primary").trim() || "#DFB976";
      const d = css.getPropertyValue("--gold-deep").trim() || "#B58942";
      const fg = css.getPropertyValue("--primary-foreground").trim() || "#021712";

      // Rich multi-stop brushed metallic gold foil gradient
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, d);
      g.addColorStop(0.28, a);
      g.addColorStop(0.52, p);
      g.addColorStop(0.75, a);
      g.addColorStop(1, d);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Subtle diagonal foil sheen bands
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1;
      for (let x = -height; x < width + height; x += 9) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 0.6, height);
        ctx.stroke();
      }
      ctx.restore();

      // Fine metallic sparkle grain
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = "#fff";
      for (let i = 0; i < 160; i++) {
        ctx.fillRect((i * 53) % width, (i * 97) % height, 1.4, 1.4);
      }

      // Delicate inner inset foil border
      ctx.globalAlpha = 0.45;
      ctx.strokeStyle = fg;
      ctx.lineWidth = 1;
      ctx.strokeRect(7, 7, Math.max(0, width - 14), Math.max(0, height - 14));

      // Crisp embossed label
      ctx.globalAlpha = 1;
      ctx.fillStyle = fg;
      ctx.font = `600 ${Math.max(10, Math.min(15, width / 11))}px Inter, sans-serif`;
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

  const scratch = (e: React.PointerEvent) => {
    if (done) return;
    e.preventDefault();
    scratched.current = true;
    const c = cv.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(20, r.width / 10), 0, Math.PI * 2);
    ctx.fill();
    if (++moves.current % 7 === 0) {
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
        "relative touch-none overflow-hidden overscroll-contain rounded-2xl border border-primary/50 bg-deep/85 p-2 shadow-inner transition-all duration-500 sm:p-4",
        done &&
          "border-accent/80 bg-gradient-to-b from-royal/90 to-deep/95 shadow-[0_0_28px_oklch(0.81_0.088_78/28%)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex min-h-[5.25rem] w-full items-center justify-center text-center sm:min-h-0",
          celebrate &&
            "motion-safe:scale-[1.03] motion-safe:transition-transform motion-safe:duration-300",
        )}
      >
        {children}
      </div>

      {done && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 text-accent/80 animate-in fade-in zoom-in duration-300"
        >
          <Sparkles className="size-3.5" />
        </span>
      )}

      {!done && (
        <canvas
          ref={cv}
          aria-label={label}
          role="img"
          className="absolute inset-0 z-10 h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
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
        className={`sr-only focus:not-sr-only focus:absolute focus:bottom-1.5 focus:right-2 focus:z-30 focus:rounded-full focus:bg-deep focus:px-2.5 focus:py-1 focus:text-xs focus:font-medium focus:text-accent focus:ring-1 focus:ring-accent ${done ? "hidden" : ""}`}
      >
        Reveal
      </button>
    </div>
  );
}
