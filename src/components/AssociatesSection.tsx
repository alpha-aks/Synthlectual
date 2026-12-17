import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { associateDivisions, founderProfile, type AssociateProfile } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

function AssociateAvatar({
  person,
  className,
}: {
  person: AssociateProfile;
  className: string;
}) {
  if (person.photo) {
    return (
      <img
        src={person.photo}
        alt={person.name}
        loading="lazy"
        className={`shrink-0 rounded-sm border border-border/30 bg-background/60 p-0.5 object-contain ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${person.name} — advisory emblem`}
      className={`shrink-0 rounded-sm border border-border/40 bg-gradient-to-br from-primary/35 via-secondary to-background flex flex-col items-center justify-center gap-1.5 p-2 text-center ${className}`}
    >
      <Icon icon="lucide:shield-check" className="size-7 text-primary" />
      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary-foreground/85">
        MPCB Advisory
      </span>
    </div>
  );
}

export function AssociatesSection() {
  // Default Engineering or Chemical expandable; start with first row or null so users can click + on any division
  const [expandedDivisionIndex, setExpandedDivisionIndex] = useState<number | null>(0);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const baseId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (directoryOpen && !dialog.open) {
      dialog.showModal();
    } else if (!directoryOpen && dialog.open) {
      dialog.close();
    }
  }, [directoryOpen]);

  const allAssociates = associateDivisions.flatMap((div) =>
    div.associates.map((person) => ({ ...person, division: div.division }))
  );

  const filteredAssociates = allAssociates.filter((person) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      person.name.toLowerCase().includes(q) ||
      person.role.toLowerCase().includes(q) ||
      person.department.toLowerCase().includes(q) ||
      person.division.toLowerCase().includes(q) ||
      person.highlights.some((h) => h.toLowerCase().includes(q))
    );
  });

  return (
    <section
      id="associates"
      aria-label="Founder and Associates"
      className="bg-primary site-light-texture pt-28 pb-32 text-primary-foreground"
    >
      <div className="px-6">
        {/* Header Row matching original layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-6 pb-12">
          <div className="md:col-span-7">
            <p className="text-[9px] uppercase tracking-[0.2em] text-primary-foreground/85">
              Our Associates · Leadership &amp; Consulting Divisions
            </p>
            <h2
              id="associates-h"
              className="mt-5 font-heading text-5xl font-normal leading-[0.9] tracking-[-0.06em] md:text-6xl"
            >
              <span className="block">Founder &amp;</span>
              <span className="block">Associates</span>
            </h2>
          </div>
          <div className="md:col-span-5 flex md:items-center md:justify-end md:pt-16">
            <div className="flex items-center gap-4">
              <b className="text-6xl font-normal leading-none tracking-[-0.08em]">16+</b>
              <p className="text-xs leading-tight text-primary-foreground">
                Subject-matter experts across chemistry,
                <br />
                quality audits, MPCB/CPCB, DISH/PESO, environment &amp; engineering
              </p>
            </div>
          </div>
        </div>

        {/* Founder Spotlight Card */}
        <div className="mb-12 border border-border/40 bg-secondary/55 p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start gap-4">
              <div className="h-44 w-36 shrink-0 overflow-hidden rounded-sm border border-border/40 bg-background/60 p-0.5">
                <img
                  src={founderProfile.photo}
                  alt={founderProfile.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="inline-block border border-border/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em]">
                  Founder &amp; CEO
                </span>
                <h3 className="mt-2 font-heading text-2xl font-normal tracking-tight">
                  {founderProfile.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-primary-foreground/85">
                  {founderProfile.role}
                </p>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-3 border-t lg:border-t-0 lg:border-l border-border/25 pt-5 lg:pt-0 lg:pl-8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/20">
                <span className="text-[10px] uppercase tracking-[0.16em] text-primary-foreground/80">
                  {founderProfile.department}
                </span>
                <span className="font-mono text-xs border border-border/40 px-2 py-0.5">
                  {founderProfile.experience} Experience · 11 Process Patents
                </span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed text-primary-foreground/90">
                {founderProfile.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="size-3.5 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Interactive Associates by Division Table (+ to expand) */}
        <div id="associates-table">
          <div className="hidden md:grid grid-cols-12 border-b border-border/50 pb-2 text-[9px] uppercase tracking-[0.18em]">
            <span className="col-span-4 text-primary-foreground">Division</span>
            <span className="col-span-3 text-primary-foreground">Lead / Associates</span>
            <span className="col-span-2 text-primary-foreground">Experience</span>
            <span className="col-span-3 text-primary-foreground">Core Focus</span>
          </div>

          <div id="associates-list" role="list">
            {associateDivisions.map((div, idx) => {
              const isExpanded = expandedDivisionIndex === idx;
              const panelId = `${baseId}-div-panel-${div.id}`;
              return (
                <div key={div.id} role="listitem" className="border-b border-border/50">
                  <button
                    type="button"
                    onClick={() => setExpandedDivisionIndex(isExpanded ? null : idx)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="grid w-full min-h-14 grid-cols-12 items-center gap-x-2 gap-y-1.5 py-3.5 text-left text-sm hover:bg-secondary/35 transition-colors cursor-pointer"
                  >
                    <span className="col-span-10 md:col-span-4">
                      <b className="font-medium">{div.division}</b>
                    </span>
                    <span className="col-span-2 flex justify-end md:order-last md:col-span-1">
                      <Icon
                        icon={isExpanded ? "lucide:minus" : "lucide:plus"}
                        className="size-4"
                      />
                    </span>
                    <span className="col-span-12 md:col-span-3 text-xs md:text-[11px] tracking-[0.03em] text-primary-foreground/90">
                      {div.leadSummary}
                    </span>
                    <span className="col-span-5 md:col-span-2 flex flex-wrap gap-1">
                      <span className="border border-border/50 px-1.5 py-0.5 text-[11px] md:text-xs font-mono">
                        {div.experienceTag}
                      </span>
                    </span>
                    <span className="col-span-7 md:col-span-2 text-[10px] uppercase tracking-[0.08em] text-primary-foreground/80">
                      {div.focus}
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      id={panelId}
                      className="bg-secondary/50 px-4 sm:px-6 py-6 text-xs space-y-6"
                    >
                      <p className="max-w-3xl text-xs leading-relaxed text-primary-foreground/85">
                        {div.summaryNote}
                      </p>

                      {/* Associates Cards inside the expanded division */}
                      <div
                        className={`grid grid-cols-1 ${
                          div.associates.length > 1 ? "lg:grid-cols-2" : ""
                        } gap-4`}
                      >
                        {div.associates.map((person) => (
                          <article
                            key={person.name}
                            className="flex flex-col sm:flex-row gap-4 border border-border/30 bg-background/40 p-4 rounded-sm"
                          >
                            <AssociateAvatar person={person} className="h-32 w-28" />
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-base font-medium text-foreground">
                                  {person.name}
                                </h4>
                                <span className="border border-border/40 px-1.5 py-0.5 font-mono text-[10px]">
                                  {person.experience}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[11px] text-primary-foreground/90 font-medium">
                                {person.role}
                              </p>
                              <p className="mt-0.5 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                                {person.department}
                              </p>
                              <ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-primary-foreground/85">
                                {person.highlights.map((bullet) => (
                                  <li key={bullet} className="flex items-start gap-1.5">
                                    <span aria-hidden="true" className="mt-1 size-1 rounded-full bg-primary-foreground/70 shrink-0" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </article>
                        ))}
                      </div>

                      {/* Optional Universe Enviro Staff & Services */}
                      {(div.staffRoster || div.serviceBullets || div.diagram) && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 border-t border-border/25 pt-5">
                          {div.staffRoster && (
                            <div className="lg:col-span-4 space-y-2">
                              <p className="text-[10px] uppercase tracking-[0.16em] text-primary-foreground/75">
                                Universe Enviro Services Team (9 Members)
                              </p>
                              <ul className="space-y-1.5 text-[11px]">
                                {div.staffRoster.map((member) => (
                                  <li
                                    key={member}
                                    className="border border-border/25 bg-background/35 px-3 py-1.5"
                                  >
                                    {member}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {div.serviceBullets && (
                            <div className="lg:col-span-5 space-y-2">
                              <p className="text-[10px] uppercase tracking-[0.16em] text-primary-foreground/75">
                                Environmental Consulting &amp; Associated Services
                              </p>
                              <ul className="space-y-1.5 text-[11px] leading-relaxed">
                                {div.serviceBullets.map((srv) => (
                                  <li key={srv} className="flex items-start gap-2">
                                    <Icon icon="lucide:leaf" className="size-3.5 shrink-0 mt-0.5" />
                                    <span>{srv}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {div.diagram && (
                            <div className="lg:col-span-3">
                              <div className="overflow-hidden rounded-sm border border-border/35 bg-background/60 p-1">
                                <img
                                  src={div.diagram.src}
                                  alt={div.diagram.caption}
                                  loading="lazy"
                                  className="w-full h-auto object-contain"
                                />
                              </div>
                              <p className="mt-1.5 text-[10px] text-primary-foreground/75">
                                {div.diagram.caption}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Optional Entech Solutions Executed Sites Gallery */}
                      {div.siteGallery && (
                        <div className="border-t border-border/25 pt-5">
                          <p className="mb-3 text-[10px] uppercase tracking-[0.16em] text-primary-foreground/75">
                            Realtime Photos of Executed Sites by Entech Solutions
                          </p>
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            {div.siteGallery.map((site) => (
                              <figure
                                key={site.title}
                                className="overflow-hidden rounded-sm border border-border/30 bg-background/40"
                              >
                                <div className="h-28 overflow-hidden">
                                  <img
                                    src={site.image}
                                    alt={site.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <figcaption className="px-2.5 py-2 text-[10px] font-medium">
                                  {site.title}
                                </figcaption>
                              </figure>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6">
          <p className="flex flex-wrap gap-4 text-[10px] uppercase tracking-[0.14em] text-primary-foreground">
            Direct Consulting
            <a
              href="mailto:synthlectual@gmail.com"
              className="normal-case tracking-normal text-primary-foreground underline underline-offset-2"
            >
              synthlectual@gmail.com
            </a>
            <a
              href="tel:+918511120808"
              className="normal-case tracking-normal text-primary-foreground underline underline-offset-2"
            >
              +91 85111 20808
            </a>
          </p>
          <button
            type="button"
            id="associates-all"
            onClick={() => setDirectoryOpen(true)}
            className="group inline-flex items-center justify-between gap-10 bg-secondary px-5 py-3.5 text-xs text-secondary-foreground hover:bg-background transition-colors cursor-pointer"
          >
            <span>View all associates directory</span>
            <LiquidGlassArrow direction="right" size="sm" />
          </button>
        </div>
      </div>

      {/* Searchable Associates Directory Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setDirectoryOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setDirectoryOpen(false);
        }}
        aria-labelledby="directory-dialog-title"
        className="m-auto w-[min(94vw,900px)] max-h-[85vh] overflow-hidden rounded-sm border border-border/35 bg-background p-0 text-foreground shadow-2xl"
      >
        <div className="flex flex-col max-h-[85vh]">
          <div className="flex items-center justify-between gap-4 border-b border-border/20 px-6 py-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Synthlectual Laboratories
              </p>
              <h3 id="directory-dialog-title" className="font-heading text-xl font-normal">
                Leadership &amp; Associates Directory
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setDirectoryOpen(false)}
              aria-label="Close directory"
              className="flex size-8 items-center justify-center border border-border/30 hover:bg-secondary cursor-pointer"
            >
              <Icon icon="lucide:x" className="size-4" />
            </button>
          </div>

          <div className="border-b border-border/20 px-6 py-3">
            <label htmlFor="assoc-search" className="sr-only">
              Search associates by name, division, or expertise
            </label>
            <div className="flex items-center gap-2.5 bg-secondary/50 px-3 py-2 border border-border/25">
              <Icon icon="lucide:search" className="size-4 text-muted-foreground" />
              <input
                id="assoc-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, division, ISO/USFDA, DISH/PESO, EIA, HVAC, Architect..."
                className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-y-auto px-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAssociates.length === 0 ? (
              <p className="col-span-full py-8 text-center text-xs text-muted-foreground">
                No associates matched &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredAssociates.map((person) => (
                <div
                  key={`${person.division}-${person.name}`}
                  className="flex gap-3.5 border border-border/20 bg-secondary/40 p-4 text-xs"
                >
                  <AssociateAvatar person={person} className="h-24 w-20" />
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.14em] text-primary">
                      {person.division}
                    </span>
                    <h4 className="mt-0.5 text-sm font-medium">{person.name}</h4>
                    <p className="text-[11px] text-muted-foreground">{person.role}</p>
                    <p className="mt-1 font-mono text-[10px] text-foreground/80">
                      {person.department} · {person.experience}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </dialog>
    </section>
  );
}
