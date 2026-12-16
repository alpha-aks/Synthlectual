import { useEffect, useRef, useState } from "react";
import { services } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

let savedPortfolioScrollLeft = 0;

interface PortfolioSectionProps {
  onNavigate?: (to: string) => void;
}

export function PortfolioSection({ onNavigate }: PortfolioSectionProps) {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && savedPortfolioScrollLeft > 0) {
      el.scrollLeft = savedPortfolioScrollLeft;
    }
  }, []);

  const handleStep = (direction: "prev" | "next") => {
    const nextIndex =
      direction === "next"
        ? Math.min(services.length - 1, currentServiceIndex + 1)
        : Math.max(0, currentServiceIndex - 1);
    setCurrentServiceIndex(nextIndex);

    if (scrollRef.current) {
      const cardStep = 280;
      scrollRef.current.scrollBy({
        left: direction === "next" ? cardStep : -cardStep,
        behavior: "smooth",
      });
    }
  };

  const handleScrollSync = () => {
    const el = scrollRef.current;
    if (!el) return;
    savedPortfolioScrollLeft = el.scrollLeft;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const approxIndex = Math.round(ratio * (services.length - 1));
    setCurrentServiceIndex(Math.max(0, Math.min(services.length - 1, approxIndex)));
  };

  const progressPct = ((currentServiceIndex + 1) / services.length) * 100;

  return (
    <section
      id="portfolio"
      aria-label="Services and Capabilities"
      className="overflow-hidden bg-background pt-16 pb-28 md:pb-36 text-foreground"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Services &amp; Capabilities · Integrated Consulting
            </p>
            <h2
              id="range-h"
              className="mt-3 font-heading text-4xl md:text-5xl font-normal leading-[0.95] tracking-[-0.04em]"
            >
              <span className="block">One roof.</span>
              <span className="block">End-to-end expertise.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-mono mr-2" aria-live="polite">
              <b>{String(currentServiceIndex + 1).padStart(2, "0")}</b>
              <span className="text-muted-foreground">
                {" "}
                / {String(services.length).padStart(2, "0")}
              </span>
            </p>
            <button
              type="button"
              onClick={() => handleStep("prev")}
              aria-label="Previous services"
              disabled={currentServiceIndex === 0}
              className="group inline-flex items-center justify-center disabled:opacity-35 transition-opacity cursor-pointer"
            >
              <LiquidGlassArrow direction="left" size="md" />
            </button>
            <button
              type="button"
              onClick={() => handleStep("next")}
              aria-label="Next services"
              disabled={currentServiceIndex === services.length - 1}
              className="group inline-flex items-center justify-center disabled:opacity-35 transition-opacity cursor-pointer"
            >
              <LiquidGlassArrow direction="right" size="md" />
            </button>
            <a
              href="#associates"
              className="group inline-flex items-center gap-3 border border-border/40 bg-white/5 px-4 py-2 text-xs backdrop-blur-xs hover:bg-primary hover:border-primary transition-colors"
            >
              <span>Meet Our Associates</span>
              <LiquidGlassArrow direction="right" size="xs" />
            </a>
          </div>
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScrollSync}
          className="mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service) => (
            <article key={service.id} className="w-64 shrink-0 snap-start">
              <a
                href={`/services/${service.id}`}
                onClick={(e) => {
                  if (scrollRef.current) {
                    savedPortfolioScrollLeft = scrollRef.current.scrollLeft;
                  }
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(`/services/${service.id}`);
                  }
                }}
                aria-label={`View details for ${service.title}`}
                className="group block w-full text-left cursor-pointer"
              >
                <div className="relative h-72 overflow-hidden bg-card rounded-sm">
                  <span className="absolute left-3 top-3 z-20 text-[10px] uppercase tracking-[0.08em] bg-background/85 px-2 py-0.5 backdrop-blur-xs">
                    {service.category}
                  </span>
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-75 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent" />
                  <LiquidGlassArrow direction="up-right" size="sm" className="absolute right-3 bottom-3 z-20" />
                </div>
                <div className="mt-3">
                  <h3 className="text-base font-medium leading-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {service.subtitle}
                  </p>
                </div>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 h-px w-full bg-border/25" aria-hidden="true">
          <div
            className="h-px bg-primary transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
