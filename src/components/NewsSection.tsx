import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { executedProjects, type ExecutedProject } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

export function NewsSection() {
  const [scrollProgress, setScrollProgress] = useState(63);
  const [selectedProject, setSelectedProject] = useState<ExecutedProject | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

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
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    const pct = 35 + (el.scrollLeft / maxScroll) * 65;
    setScrollProgress(Math.min(100, Math.max(35, pct)));
  };

  return (
    <section
      id="news"
      aria-label="Executed Sites and Environmental Showcase"
      className="overflow-hidden bg-primary px-6 pb-32 text-primary-foreground"
    >
      <div className="flex h-[77px] items-start justify-between">
        <div className="flex items-end gap-5">
          <h2
            id="news-h"
            className="pt-1 font-heading text-4xl font-normal leading-none tracking-tight"
          >
            Executed Sites
          </h2>
          <button
            type="button"
            onClick={() => setSelectedProject(executedProjects[0])}
            className="mb-0.5 text-xs text-primary-foreground underline underline-offset-2 cursor-pointer"
          >
            Inspect Gallery
          </button>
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
            <article key={item.id} className="w-[82vw] max-w-[340px] sm:w-[380px] sm:max-w-none md:w-[440px] shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setSelectedProject(item)}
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
              </button>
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

      {/* Project Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
        aria-labelledby="project-dialog-title"
        className="m-auto w-[min(92vw,720px)] rounded-sm border border-border/35 bg-background p-0 text-foreground shadow-2xl"
      >
        {selectedProject && (
          <div>
            <div className="relative h-72 sm:h-80 overflow-hidden bg-muted">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project view"
                className="absolute right-4 top-4 flex size-9 items-center justify-center bg-background/80 backdrop-blur-xs border border-border/40 hover:bg-primary cursor-pointer"
              >
                <Icon icon="lucide:x" className="size-4" />
              </button>
            </div>
            <div className="p-6">
              <p className="flex gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>{selectedProject.tag}</span>
                <span>·</span>
                <span>{selectedProject.category}</span>
              </p>
              <h3 id="project-dialog-title" className="mt-2 font-heading text-2xl font-normal leading-snug">
                {selectedProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                {selectedProject.summary}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/20 pt-4">
                <div className="flex flex-wrap gap-2">
                  {executedProjects.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedProject(item)}
                      className={`px-2.5 py-1 text-[10px] uppercase tracking-wider border cursor-pointer ${
                        item.id === selectedProject.id
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border/30 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.category}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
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
