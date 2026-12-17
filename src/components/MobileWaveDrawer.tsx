import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { BrandLogo } from "./BrandLogo";
import { LiquidGlassArrow } from "./LiquidGlassArrow";
import { renderThreeWaveLayers } from "../lib/waveCanvas";

export interface NavLinkItem {
  label: string;
  href: string;
}

interface MobileWaveDrawerProps {
  open: boolean;
  links: NavLinkItem[];
  currentPath: string;
  onClose: () => void;
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

export function MobileWaveDrawer({
  open,
  links,
  currentPath,
  onClose,
  onNavigate,
  onOpenContact,
}: MobileWaveDrawerProps) {
  const [mounted, setMounted] = useState(open);
  const [contentVisible, setContentVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0); // 0 = below screen, 1 = covering whole viewport

  useEffect(() => {
    if (open) {
      setMounted(true);
    } else {
      setContentVisible(false);
    }
  }, [open]);

  useEffect(() => {
    if (!mounted) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      if (open) {
        progressRef.current = 1;
        setContentVisible(true);
      } else {
        progressRef.current = 0;
        setMounted(false);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let waveTime = 0;
    let lastTime = performance.now();
    const openDurationMs = 520;
    const closeDurationMs = 560;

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
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const target = open ? 1 : 0;
      const durationSec = (open ? openDurationMs : closeDurationMs) / 1000;
      const step = dt / durationSec;

      if (progressRef.current < target) {
        progressRef.current = Math.min(1, progressRef.current + step);
      } else if (progressRef.current > target) {
        progressRef.current = Math.max(0, progressRef.current - step);
      }

      const t = progressRef.current;
      // Cubic ease-in-out mirrored from WavePreloader
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      if (open && t >= 0.45) {
        setContentVisible(true);
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Wave rises from h + 120px up to -90px (or settles down in reverse on close)
      const baseY = h + 120 - eased * (h + 210);
      const amp = 14 + Math.sin(t * Math.PI) * 36;

      renderThreeWaveLayers(ctx, w, h, baseY, amp, waveTime);
      waveTime += 0.032;

      if (!open && progressRef.current <= 0.001) {
        setMounted(false);
        return;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [mounted, open]);

  if (!mounted) return null;

  return (
    <div
      id="mobile-nav-drawer"
      className="md:hidden fixed inset-0 z-40 flex flex-col overflow-hidden text-foreground"
    >
      {/* Preloader-style 3-layer liquid wave canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Drawer Content */}
      <div
        className={`relative z-10 flex h-full flex-col px-6 pt-3.5 pb-10 transition-all duration-300 ${
          contentVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              onNavigate("/");
            }}
            aria-label="Synthlectual home"
          >
            <BrandLogo onDark className="w-28" />
          </a>

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="flex size-10 items-center justify-center border border-white/45 bg-white/10 text-white backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-colors"
          >
            <Icon icon="lucide:x" className="size-5" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="mt-10 flex flex-col gap-4 text-2xl font-light tracking-tight"
        >
          {links.map((link, idx) => {
            const isActive =
              (link.href === "/about-us" &&
                (currentPath === "/about-us" || currentPath === "/about")) ||
              (link.href === "/#portfolio" &&
                (currentPath === "/services" || currentPath.startsWith("/services/"))) ||
              ((link.href === "/clients" ||
                link.href === "/support" ||
                link.href === "/faq") &&
                currentPath === link.href);

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onClose();
                  onNavigate(link.href);
                }}
                style={{
                  transitionDelay: contentVisible ? `${idx * 45}ms` : "0ms",
                }}
                className={`border-b border-white/20 pb-3 transition-all duration-300 ${
                  contentVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-3"
                } ${isActive ? "text-[#34d399]" : "text-white hover:text-sky-300"}`}
              >
                {link.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            style={{
              transitionDelay: contentVisible ? `${links.length * 45}ms` : "0ms",
            }}
            className={`group mt-4 flex h-14 items-center justify-between bg-primary px-5 text-sm font-medium text-primary-foreground transition-all duration-300 cursor-pointer ${
              contentVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3"
            }`}
          >
            <span>Work with Us</span>
            <LiquidGlassArrow direction="right" size="sm" />
          </button>
        </nav>
      </div>
    </div>
  );
}
