import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import GridMotion, { type GridMotionItem } from "../components/GridMotion";
import { LiquidGlassArrow } from "../components/LiquidGlassArrow";
import { clients } from "../data/synthlectualData";

interface ClientsPageProps {
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

export function ClientsPage({ onNavigate, onOpenContact }: ClientsPageProps) {
  const [query, setQuery] = useState("");

  const gridItems: GridMotionItem[] = useMemo(
    () => clients.map((client) => ({ src: client.logo, alt: client.name })),
    []
  );

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter((client) => client.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="flex flex-col">
      {/* Clients Hero with Interactive GridMotion Background (1-Page Full Height) */}
      <section
        aria-labelledby="clients-hero-heading"
        className="relative h-svh min-h-[640px] w-full overflow-hidden bg-background flex items-end"
      >
        <div className="absolute inset-0 z-0">
          <GridMotion
            items={gridItems}
            rows={4}
            aspectRatio={1.55}
            gap={16}
            radius={8}
            angle={-12}
            tilt={6}
            speed={22}
            direction="alternate"
            parallax={0.45}
            spotlight={0.75}
            dim={0.42}
            fade={0.55}
            tileColor="#ffffff"
            theme="dark"
          />
          {/* Left + bottom royal-blue gradient scrim for crisp left-aligned legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/25"
          />
        </div>

        <div className="relative z-10 w-full px-6 md:px-10 pt-24 pb-12 md:pb-16">
          <h1
            id="clients-hero-heading"
            className="font-heading text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.08] tracking-tight max-w-4xl text-foreground drop-shadow-sm text-left"
          >
            <span className="block">Our Valuable Clients</span>
            <span className="block">across global life sciences.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-foreground/90 text-left">
            Partnering with API pharmaceutical manufacturers, specialty chemical producers,
            agro-industrial enterprises, and R&amp;D innovators across India and global markets—from
            process scale-up and USFDA/EDQM audit readiness to environmental clearances and turnkey
            plant engineering.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href="#clients-directory"
              className="group inline-flex h-[52px] w-full sm:w-[236px] items-center justify-between bg-primary px-5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <span>Explore All {clients.length} Clients</span>
              <LiquidGlassArrow direction="down" size="sm" />
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex h-[52px] w-full sm:w-[236px] items-center justify-between border border-border/45 bg-background/70 backdrop-blur-sm px-5 text-xs font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              <span>Partner With Us</span>
              <LiquidGlassArrow direction="up-right" size="sm" />
            </button>
          </div>
        </div>
      </section>

      {/* Full Our Clients Directory */}
      <section
        id="clients-directory"
        aria-labelledby="clients-dir-heading"
        className="bg-primary/10 site-light-texture border-t border-border/15 py-16 md:py-24 px-6 md:px-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border/20">
            <div>
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Verified Client Portfolio
              </p>
              <h2
                id="clients-dir-heading"
                className="font-heading text-3xl md:text-4xl font-normal tracking-tight"
              >
                Our Clients ({filteredClients.length}
                {query.trim() ? ` of ${clients.length}` : ""})
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Icon
                icon="lucide:search"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search client name..."
                aria-label="Search clients by name"
                className="w-full border border-border/35 bg-card/85 pl-10 pr-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {filteredClients.length === 0 ? (
            <div className="mt-10 border border-border/20 bg-card/60 p-10 text-center">
              <p className="text-sm text-foreground">No clients matched &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 border border-border/40 px-4 py-2 text-xs hover:bg-secondary cursor-pointer"
              >
                Show all {clients.length} clients
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {filteredClients.map((client, idx) => (
                <article
                  key={client.name}
                  className="group flex flex-col justify-between bg-muted p-3 border border-border/15 hover:border-primary/60 transition-colors"
                >
                  <span className="flex h-28 sm:h-32 items-center justify-center rounded-sm bg-white p-4">
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-16 sm:max-h-20 max-w-[86%] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <h3 className="text-[11px] font-medium uppercase tracking-wide leading-snug text-primary-foreground">
                      {client.name}
                    </h3>
                    <span className="shrink-0 font-mono text-[10px] text-primary-foreground/60">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom Call-to-Action Strip */}
          <div className="mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-border/25 bg-card p-7 md:p-9">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                End-to-End Consulting Under One Roof
              </p>
              <h3 className="mt-2 font-heading text-2xl font-normal">
                Need API R&amp;D, regulatory audit readiness, or environmental &amp; plant consulting?
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex h-[52px] w-full sm:w-[210px] items-center justify-between bg-primary px-5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer"
              >
                <span>Work with Us</span>
                <LiquidGlassArrow direction="right" size="sm" />
              </button>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/");
                }}
                className="group inline-flex h-[52px] w-full sm:w-[210px] items-center justify-between border border-border/35 px-5 text-xs font-medium hover:bg-secondary transition-colors"
              >
                <span>Back to Home</span>
                <LiquidGlassArrow direction="right" size="sm" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
