import { useEffect, useRef, useState } from "react";
import { ASSETS, pillars, type Pillar } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function HeroMedia() {
  return (
    <div id="hero-media" className="absolute inset-0">
      <img
        src={ASSETS.heroBg}
        alt="Pharmaceutical scientist in a white lab coat and safety glasses inspecting a flask next to a laboratory reactor"
        fetchPriority="high"
        className="h-full w-full object-cover object-[center_22%] contrast-[1.05] saturate-[1.18] brightness-[1.04]"
      />
      {/* Light accent-blue tint preserving rich photo colors while ensuring text contrast */}
      <div className="absolute inset-0 bg-accent/18 mix-blend-color" />
      <div className="absolute inset-0 bg-primary/15 mix-blend-soft-light" />
      <div className="absolute inset-0 bg-gradient-to-r from-accent/35 via-transparent to-accent/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/45 via-transparent to-background/85" />
    </div>
  );
}

function HeroCopy() {
  return (
    <div className="absolute inset-x-0 bottom-6 md:bottom-10 px-5 sm:px-6 md:px-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-10">
        <div className="max-w-3xl">
          <h1
            id="h1"
            className="font-heading text-[32px] sm:text-5xl lg:text-6xl xl:text-[64px] font-normal leading-[0.98] tracking-[-0.04em] text-foreground drop-shadow-sm"
          >
            <span className="block">From Molecular Science</span>
            <span className="block">to Industrial Excellence.</span>
          </h1>
          <p className="mt-3 sm:mt-4 max-w-xl text-xs sm:text-base leading-relaxed text-foreground/85">
            Integrating chemistry, engineering, quality, regulatory compliance and environmental
            expertise to transform complex industrial challenges into sustainable solutions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#about"
            className="group flex h-12 sm:h-14 sm:min-w-[232px] items-center justify-between gap-4 bg-primary px-4 sm:px-5 text-xs sm:text-sm font-medium text-primary-foreground hover:brightness-110 transition-all"
          >
            <span>Explore Our Expertise</span>
            <LiquidGlassArrow direction="up-right" size="sm" />
          </a>

          <a
            href="#associates"
            className="group flex h-12 sm:h-14 sm:min-w-[196px] items-center justify-between gap-4 border border-border/60 bg-background/55 backdrop-blur-sm px-4 sm:px-5 text-xs sm:text-sm font-medium text-foreground hover:bg-secondary hover:border-border transition-colors"
          >
            <span>Meet Our Experts</span>
            <LiquidGlassArrow direction="right" size="sm" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [activePillar, setActivePillar] = useState<Pillar["key"]>("rd");
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const flowRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);

  const currentPillar = pillars.find((p) => p.key === activePillar) ?? pillars[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const el = flowRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const next = clamp(-rect.top / maxScroll, 0, 1);
      progressRef.current = next;
      setScrollProgress(next);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Animated Canvas Wave Transition — sits behind HeroCopy, clears completely before Slide 2 (#about)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const drawWaveLayer = (
      w: number,
      h: number,
      baseY: number,
      amp: number,
      freq: number,
      phase: number,
      fillStyle: string | CanvasGradient,
      crestHighlight?: string
    ) => {
      ctx.beginPath();
      ctx.moveTo(0, h + 40);
      const step = Math.max(8, Math.floor(w / 80));
      for (let x = 0; x <= w + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq + phase) * amp +
          Math.cos(x * freq * 0.55 - phase * 0.8) * (amp * 0.45);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h + 40);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();

      if (crestHighlight) {
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.55 - phase * 0.8) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = crestHighlight;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const render = () => {
      resize();
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const p = progressRef.current;

      // Wave rises behind hero text (0 -> 0.40), holds briefly (0.40 -> 0.48),
      // and fades out completely by 0.54 BEFORE Slide 2 (#about) starts at 0.56.
      const tideAlpha = p <= 0.46 ? 1 : clamp(1 - (p - 0.46) / 0.08, 0, 1);

      if (tideAlpha > 0.005) {
        const riseProgress = clamp(p / 0.4, 0, 1);
        const eased = riseProgress * riseProgress * (3 - 2 * riseProgress);
        const baseY = h * 0.96 - eased * (h * 1.18);
        const amp = 18 + Math.sin(clamp(p / 0.55, 0, 1) * Math.PI) * 34;

        ctx.save();
        ctx.globalAlpha = tideAlpha;

        drawWaveLayer(
          w,
          h,
          baseY - 36,
          amp * 1.15,
          0.0042,
          time * 1.1,
          "rgba(11, 92, 255, 0.72)",
          "rgba(255, 255, 255, 0.22)"
        );

        drawWaveLayer(
          w,
          h,
          baseY - 12,
          amp * 0.95,
          0.0052,
          -time * 0.85 + 1.4,
          "rgba(10, 31, 134, 0.9)"
        );

        const grad = ctx.createLinearGradient(0, Math.max(0, baseY - 20), 0, h);
        grad.addColorStop(0, "#0b5cff");
        grad.addColorStop(0.28, "#0a1f86");
        grad.addColorStop(0.7, "#001d7c");
        grad.addColorStop(1, "#001d7c");
        drawWaveLayer(
          w,
          h,
          baseY + 14,
          amp * 0.85,
          0.0036,
          time * 0.65 + 2.7,
          grad,
          "rgba(77, 158, 255, 0.35)"
        );

        ctx.restore();
      }

      if (!reducedMotion) {
        time += 0.024;
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const mediaOpacity = reducedMotion ? 1 : clamp(1 - scrollProgress / 0.42, 0, 1);
  const mediaScale = reducedMotion ? 1 : 1 + scrollProgress * 0.06;
  const heroCopyOpacity = reducedMotion ? 1 : clamp(1 - (scrollProgress - 0.4) / 0.14, 0, 1);
  const heroCopyTranslateY = reducedMotion ? 0 : -clamp((scrollProgress - 0.4) / 0.14, 0, 1) * 24;
  const aboutOpacity = reducedMotion ? 1 : clamp((scrollProgress - 0.56) / 0.18, 0, 1);
  const aboutTranslateY = reducedMotion ? 0 : (1 - aboutOpacity) * 32;
  const showAboutInteractive = reducedMotion || scrollProgress >= 0.56;
  const waveVisible = !reducedMotion && scrollProgress < 0.55;

  // Auto-cycle through the 3 core divisions every 5 seconds while visible
  useEffect(() => {
    if (reducedMotion || !showAboutInteractive || isAutoPaused) return;
    const timer = window.setInterval(() => {
      setActivePillar((prev) => {
        const idx = pillars.findIndex((p) => p.key === prev);
        return pillars[(idx + 1) % pillars.length].key;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, showAboutInteractive, isAutoPaused]);

  if (reducedMotion) {
    return (
      <section id="flow" ref={flowRef} className="relative overflow-hidden bg-background text-foreground">
        <div className="relative h-[88vh] min-h-[620px] max-h-[920px] w-full overflow-hidden">
          <div id="hero" className="relative h-full w-full">
            <HeroMedia />
            <HeroCopy />
          </div>
        </div>

        <div id="about" aria-label="Synthlectual expertise" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <AboutRingStage
            activePillar={activePillar}
            setActivePillar={setActivePillar}
            currentPillar={currentPillar}
            onPauseChange={setIsAutoPaused}
          />
        </div>
      </section>
    );
  }

  return (
    <section
      id="flow"
      ref={flowRef}
      className="relative h-[270vh] bg-background text-foreground"
    >
      <div id="about" className="pointer-events-none absolute left-0 top-[172vh] h-px w-px" aria-hidden="true" />

      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        {/* Layer 0: Hero Photo */}
        <div
          aria-hidden="true"
          style={{ opacity: mediaOpacity, transform: `scale(${mediaScale})` }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <HeroMedia />
        </div>

        {/* Layer 1: Scroll-triggered Wave BEHIND Hero Text (hidden before Slide 2) */}
        <canvas
          id="sea"
          ref={canvasRef}
          aria-hidden="true"
          style={{ opacity: waveVisible ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />

        {/* Layer 2a: Hero Text & CTAs IN FRONT of Wave */}
        <div
          id="hero"
          aria-hidden={showAboutInteractive}
          style={{
            opacity: heroCopyOpacity,
            transform: `translateY(${heroCopyTranslateY}px)`,
          }}
          className={`absolute inset-0 z-20 ${
            showAboutInteractive ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <HeroCopy />
        </div>

        {/* Layer 2b: Slide 2 (Core Expertise) with no wave */}
        <div
          aria-label="Synthlectual expertise"
          style={{
            opacity: aboutOpacity,
            transform: `translateY(${aboutTranslateY}px)`,
          }}
          className={`absolute inset-0 z-20 flex items-center justify-center px-5 sm:px-8 md:px-12 lg:px-16 pt-20 pb-8 sm:pb-12 ${
            showAboutInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <AboutRingStage
              activePillar={activePillar}
              setActivePillar={setActivePillar}
              currentPillar={currentPillar}
              onPauseChange={setIsAutoPaused}
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{ opacity: clamp(1 - scrollProgress * 5, 0, 1) }}
          className="pointer-events-none absolute bottom-2 left-1/2 z-20 hidden -translate-x-1/2 xl:flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-foreground/75"
        >
          <span>Scroll</span>
          <LiquidGlassArrow direction="down" size="xs" className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}

interface AboutRingStageProps {
  activePillar: Pillar["key"];
  setActivePillar: (key: Pillar["key"]) => void;
  currentPillar: Pillar;
  onPauseChange: (paused: boolean) => void;
}

const PILLAR_DISPLAY: Record<
  Pillar["key"],
  {
    headline: string;
    subline: string;
    tags: string[];
    image: string;
    innerR: number;
    outerR: number;
    startDeg: number;
    endDeg: number;
  }
> = {
  rd: {
    headline: "Catalyzing molecular breakthroughs",
    subline:
      "Bridging laboratory discovery and industrial scale through API process development, QbD/VSM optimization, 11 process patents, and raw material sourcing.",
    tags: ["API Process R&D", "11 Patents", "Tech Transfer", "QbD & VSM"],
    image: ASSETS.heroBg,
    innerR: 148,
    outerR: 202,
    startDeg: 46,
    endDeg: 314,
  },
  mfg: {
    headline: "Compliant, safe & sustainable",
    subline:
      "End-to-end cGMP/ISO 9001 & 17025 global quality audits, MPCB & CPCB permissions (CTE, CTO, CCCR & EPR), DISH & PESO licensing, Environmental Clearance (EC), ETP/STP, Rule-9 & LCA.",
    tags: ["USFDA · EUGMP · WHO", "MPCB · CPCB · EPR", "DISH & PESO", "EC · ETP · Rule-9"],
    image: ASSETS.labPhoto,
    innerR: 96,
    outerR: 142,
    startDeg: 32,
    endDeg: 300,
  },
  com: {
    headline: "Engineering industrial excellence",
    subline:
      "Turnkey greenfield plant design with Entech Solutions—integrating clean room architecture, HVAC, MEP, process equipment design & fabrication, instrumentation, electrical systems, and automation.",
    tags: ["Clean Room Design", "HVAC & MEP", "Process Equipment", "Turnkey Greenfield"],
    image: ASSETS.contactBg,
    innerR: 48,
    outerR: 90,
    startDeg: 58,
    endDeg: 326,
  },
};

function polarToXY(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeAnnularArc(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
) {
  const oStart = polarToXY(cx, cy, outerR, startDeg);
  const oEnd = polarToXY(cx, cy, outerR, endDeg);
  const iEnd = polarToXY(cx, cy, innerR, endDeg);
  const iStart = polarToXY(cx, cy, innerR, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function AboutRingStage({
  activePillar,
  setActivePillar,
  currentPillar,
  onPauseChange,
}: AboutRingStageProps) {
  const meta = PILLAR_DISPLAY[activePillar];
  const cx = 220;
  const cy = 220;

  return (
    <div
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
      className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-16"
    >
      {/* LEFT: 3-Ring Concentric Interactive C-Arcs Graphic */}
      <div className="lg:col-span-6 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[220px] sm:max-w-[340px] md:max-w-[440px] lg:max-w-[580px] xl:max-w-[640px] aspect-square">
          <svg
            viewBox="0 0 440 440"
            className="h-full w-full overflow-visible select-none"
            role="group"
            aria-label="Interactive three-ring expertise diagram"
          >
            <defs>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4D9EFF" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#0b5cff" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#001d7c" stopOpacity="0.95" />
              </radialGradient>

              {pillars.map((p) => {
                const cfg = PILLAR_DISPLAY[p.key];
                return (
                  <clipPath key={`clip-${p.key}`} id={`arc-clip-${p.key}`}>
                    <path
                      d={describeAnnularArc(
                        cx,
                        cy,
                        cfg.innerR,
                        cfg.outerR,
                        cfg.startDeg,
                        cfg.endDeg
                      )}
                    />
                  </clipPath>
                );
              })}
            </defs>

            {/* 3 Clickable Concentric C-Ring Arcs */}
            {pillars.map((p) => {
              const cfg = PILLAR_DISPLAY[p.key];
              const isSelected = p.key === activePillar;
              const arcPath = describeAnnularArc(
                cx,
                cy,
                cfg.innerR,
                cfg.outerR,
                cfg.startDeg,
                cfg.endDeg
              );

              return (
                <g
                  key={p.key}
                  role="button"
                  tabIndex={0}
                  aria-label={`${p.number} ${p.label}`}
                  aria-pressed={isSelected}
                  onClick={() => setActivePillar(p.key)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActivePillar(p.key);
                    }
                  }}
                  className="cursor-pointer focus:outline-none group"
                >
                  <g clipPath={`url(#arc-clip-${p.key})`}>
                    <image
                      href={cfg.image}
                      x={0}
                      y={0}
                      width={440}
                      height={440}
                      preserveAspectRatio="xMidYMid slice"
                      opacity={isSelected ? 1 : 0.45}
                      className="transition-opacity duration-300 group-hover:opacity-90"
                    />
                    <rect
                      x={0}
                      y={0}
                      width={440}
                      height={440}
                      fill={isSelected ? "rgba(11,92,255,0.16)" : "rgba(0,29,124,0.38)"}
                      className="transition-colors duration-300"
                    />
                  </g>
                  <path
                    d={arcPath}
                    fill="none"
                    stroke={isSelected ? "#4D9EFF" : "rgba(232,238,249,0.22)"}
                    strokeWidth={isSelected ? 2 : 1}
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}

            {/* Central Molecular Core Medallion */}
            <circle cx={cx} cy={cy} r={38} fill="url(#coreGlow)" stroke="#4D9EFF" strokeWidth="1" />
            <circle
              cx={cx}
              cy={cy}
              r={26}
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.5"
              strokeDasharray="2 5"
            />
            <circle
              cx={cx}
              cy={cy}
              r={15}
              fill="none"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="1.2"
              strokeDasharray="1.5 4"
            />
            <circle cx={cx} cy={cy} r={5} fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* RIGHT: Auto-advancing & Ring-synced Section Info Panel */}
      <div className="lg:col-span-6 flex flex-col text-left">
        <div aria-live="polite" className="space-y-2.5 sm:space-y-4 lg:space-y-5">
          <p className="font-mono text-xs sm:text-sm tracking-[0.2em] text-primary">
            {currentPillar.number} / 0{pillars.length}
          </p>

          <h2 className="font-heading text-2xl sm:text-4xl lg:text-6xl xl:text-[68px] font-normal leading-[1.04] tracking-[-0.04em] text-foreground">
            {currentPillar.label}
          </h2>

          <p className="text-base sm:text-xl lg:text-[26px] font-normal leading-snug text-foreground/95">
            {meta.headline}
          </p>

          <p className="max-w-2xl text-xs sm:text-base lg:text-lg leading-relaxed text-muted-foreground">
            {meta.subline}
          </p>

          <p className="hidden sm:block max-w-2xl text-sm sm:text-base leading-relaxed text-foreground/80">
            {currentPillar.detail}
          </p>
        </div>

        {/* Minimal thin step indicators */}
        <div className="mt-5 sm:mt-8 lg:mt-10 flex items-center gap-3" role="tablist" aria-label="Expertise step">
          {pillars.map((pillar) => {
            const isSelected = pillar.key === activePillar;
            return (
              <button
                key={pillar.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${pillar.number} ${pillar.label}`}
                onClick={() => setActivePillar(pillar.key)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "w-14 bg-primary"
                    : "w-7 bg-border/30 hover:bg-border/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
