import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { renderThreeWaveLayers } from "../lib/waveCanvas";

export function WavePreloader() {
  const [done, setDone] = useState(false);
  const [logoPhase, setLogoPhase] = useState<"in" | "out">("in");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setDone(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const holdMs = 950; // Initial solid blue screen + Synthlectual logo
    const settleMs = 1350; // Waves come down and settle past bottom
    const totalMs = holdMs + settleMs;
    const startTime = performance.now();

    let rafId = 0;
    let waveTime = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const render = (now: number) => {
      resize();
      const w = window.innerWidth;
      const h = window.innerHeight;
      const elapsed = now - startTime;

      ctx.clearRect(0, 0, w, h);

      if (elapsed >= holdMs * 0.85) {
        setLogoPhase("out");
      }

      // Compute wave descent from -90px (covering whole screen) down to h + 110px
      const t = elapsed <= holdMs ? 0 : Math.min(1, (elapsed - holdMs) / settleMs);
      // Cubic ease-in-out for smooth liquid settling
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const baseY = -90 + eased * (h + 210);
      const amp = 14 + Math.sin(t * Math.PI) * 34;

      renderThreeWaveLayers(ctx, w, h, baseY, amp, waveTime);

      if (elapsed < totalMs) {
        waveTime += 0.032;
        rafId = window.requestAnimationFrame(render);
      } else {
        setDone(true);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  if (done) return null;

  return (
    <div
      aria-label="Loading Synthlectual Laboratories"
      role="status"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        className={`relative z-10 flex flex-col items-center gap-4 transition-all duration-700 ${
          logoPhase === "out"
            ? "opacity-0 -translate-y-4 scale-95"
            : "opacity-100 translate-y-0 scale-100"
        }`}
      >
        <div className="rounded-full bg-white px-8 py-4 shadow-[0_20px_50px_rgba(0,12,60,0.45)]">
          <BrandLogo className="w-52 sm:w-64" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-foreground/75">
          Intelligent Synthetic Solutions
        </span>
      </div>
    </div>
  );
}
