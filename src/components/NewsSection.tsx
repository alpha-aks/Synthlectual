import { useEffect, useRef, useState } from "react";
import { executedProjects } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

let savedNewsScrollLeft = 0;

interface NewsSectionProps {
  onNavigate?: (to: string) => void;
}

export function NewsSection({ onNavigate }: NewsSectionProps) {
  const [scrollProgress, setScrollProgress] = useState(63);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && savedNewsScrollLeft > 0) {
      el.scrollLeft = savedNewsScrollLeft;
    }
  }, []);

  const handleScroll = (direction: "prev" | "next") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "next" ? 452 : -452,
        behavior: "smooth",
      });
    }
  };

  const handleScrollSync = () => {
    const el = scrollRef.current;
    if (!el) return;
    savedNewsScrollLeft = el.scrollLeft;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    const pct = 35 + (el.scrollLeft / maxScroll) * 65;
    setScrollProgress(Math.min(100, Math.max(35, pct)));
  };

  const openSitePage = (siteId: string) => {
    if (scrollRef.current) {
      savedNewsScrollLeft = scrollRef.current.scrollLeft;
    }
    if (onNavigate) {
      onNavigate(`/executed-sites/${siteId}`);
    }
  };

  return (
    <section
      id="news"
      aria-label="Executed Sites and Environmental Showcase"
      className="overflow-hidden bg-primary site-light-texture px-6 pb-32 text-primary-foreground"
    >
      <div className="flex h-[77px] items-start justify-between">
        <div className="flex items-end gap-5">
          <h2
            id="news-h"
            className="pt-1 font-heading text-4xl font-normal leading-none tracking-tight"
          >
            Executed Sites
          </h2>
          <a
            href={`/executed-sites/${executedProjects[0].id}`}
            onClick={(e) => {
              e.preventDefault();
              openSitePage(executedProjects[0].id);
            }}
            className="mb-0.5 text-xs text-primary-foreground underline underline-offset-2 cursor-pointer"
          >
            Inspect Gallery
          </a>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            id="news-prev"
            onClick={() => handleScroll("prev")}
            aria-label="Previous project"
            className="group inline-flex items-center justify-center cursor-pointer"
          >
            <LiquidGlassArrow direction="left" size="md" />
          </button>
          <button
            type="button"
            id="news-next"
            onClick={() => handleScroll("next")}
            aria-label="Next project"
            className="group inline-flex items-center justify-center cursor-pointer"
          >
            <LiquidGlassArrow direction="right" size="md" />
          </button>
        </div>
      </div>

      <div
        id="news-wrap"
        ref={scrollRef}
        onScroll={handleScrollSync}
        className="mt-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div id="news-track" className="flex gap-3">
          {executedProjects.map((item) => (
            <article
              key={item.id}
              className="w-[82vw] max-w-[340px] sm:w-[380px] sm:max-w-none md:w-[440px] shrink-0 snap-start"
            >
              <a
                href={`/executed-sites/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  openSitePage(item.id);
                }}
                aria-label={`Inspect project: ${item.title}`}
                className="group block w-full text-left cursor-pointer"
              >
                <div className="h-72 md:h-80 overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 flex gap-2 text-[10px] uppercase tracking-wider">
                  <span className="text-primary-foreground">{item.tag}</span>
                  <span className="text-primary-foreground">·</span>
                  <span className="text-primary-foreground">{item.category}</span>
                </p>
                <h3 className="mt-2 text-base leading-5 tracking-tight group-hover:underline underline-offset-4">
                  {item.title}
                </h3>
              </a>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 h-px w-full bg-border/40" aria-hidden="true">
        <i
          id="news-bar"
          className="block h-px bg-primary-foreground transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </section>
  );
}
