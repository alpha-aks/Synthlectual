import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { services, type ServiceItem } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

export function PortfolioSection() {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedService && !dialog.open) {
      dialog.showModal();
    } else if (!selectedService && dialog.open) {
      dialog.close();
    }
  }, [selectedService]);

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
      className="overflow-hidden bg-transparent pt-16 pb-28 md:pb-36 text-foreground"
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
          {services.map((service, idx) => (
            <article key={service.id} className="w-64 shrink-0 snap-start">
              <button
                type="button"
                onClick={() => {
                  setCurrentServiceIndex(idx);
                  setSelectedService(service);
                }}
                aria-label={`View details for ${service.title}`}
                className="group w-full text-left cursor-pointer"
              >
                <div className="relative h-72 overflow-hidden border border-border bg-card rounded-sm">
                  <span className="absolute left-3 top-3 z-20 border border-border/60 text-[10px] uppercase tracking-[0.08em] bg-white/90 px-2 py-0.5 backdrop-blur-xs text-foreground">
                    {service.category}
                  </span>
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent" />
                  <LiquidGlassArrow direction="up-right" size="sm" className="absolute right-3 bottom-3 z-20" />
                </div>
                <div className="mt-3">
                  <h3 className="text-base font-medium leading-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {service.subtitle}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 border-t border-border/20 pt-2 text-[11px]">
                    {service.scope.map((item) => (
                      <div key={item.label} className="flex items-baseline gap-1.5">
                        <small className="text-[10px] text-muted-foreground">{item.label}</small>
                        <b className="font-mono font-medium">{item.detail}</b>
                      </div>
                    ))}
                  </div>
                </div>
              </button>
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

      {/* Service Detail Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedService(null);
        }}
        aria-labelledby="service-dialog-title"
        className="m-auto w-[min(92vw,680px)] rounded-sm border border-border/30 bg-background p-0 text-foreground shadow-2xl"
      >
        {selectedService && (
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="relative min-h-56 overflow-hidden bg-card">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-accent/25" />
            </div>
            <div className="flex flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {selectedService.category}
                  </span>
                  <h3 id="service-dialog-title" className="mt-1 font-heading text-2xl font-medium">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{selectedService.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="flex size-8 items-center justify-center border border-border/30 hover:bg-secondary cursor-pointer"
                >
                  <Icon icon="lucide:x" className="size-4" />
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-foreground/85">
                {selectedService.description}
              </p>

              <div className="mt-5 border-t border-border/20 pt-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-2">
                  Key Coverage
                </p>
                <dl className="space-y-1.5 text-xs">
                  {selectedService.scope.map((item) => (
                    <div key={item.label} className="flex justify-between">
                      <dt className="text-muted-foreground">{item.label}</dt>
                      <dd className="font-mono font-medium">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-auto pt-6 flex items-center justify-between gap-3">
                <a
                  href="#associates"
                  onClick={() => setSelectedService(null)}
                  className="text-xs underline underline-offset-4 text-primary"
                >
                  View specialist team
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="bg-primary px-4 py-2 text-xs text-primary-foreground cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
