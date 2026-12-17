import { Icon } from "@iconify/react";
import {
  ASSETS,
  associateDivisions,
  COMPANY_INFO,
  founderProfile,
  metrics,
} from "../data/synthlectualData";

interface AboutUsPageProps {
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

export function AboutUsPage({ onNavigate, onOpenContact }: AboutUsPageProps) {
  const qualityAssociate = associateDivisions[1].associates[0];
  const mpcbDishDivision = associateDivisions[2];
  const environmentalDivision = associateDivisions[3];
  const enviroLead = environmentalDivision.associates[0];
  const engineeringDivision = associateDivisions[4];

  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Section 1: Hero & Founder Split (Editorial Left Copy + Right Framed Portrait + Flowing Curve) */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative overflow-hidden bg-background pt-28 pb-16 md:pt-36 md:pb-24"
      >
        {/* Architectural royal-blue geometric accent block top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[380px] w-[42%] max-w-[520px] bg-secondary/85"
        />

        {/* Delicate decorative connecting SVG curve between Section 1 & Section 2 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 220"
          fill="none"
          className="pointer-events-none hidden lg:block absolute left-1/2 bottom-0 -translate-x-1/2 w-[920px] h-40 z-20"
        >
          <defs>
            <linearGradient id="aboutCurveGrad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#4d9eff" />
              <stop offset="100%" stopColor="#0b5cff" />
            </linearGradient>
          </defs>
          <path
            d="M 880 18 C 760 80, 620 40, 560 95 C 510 140, 620 175, 560 120 C 500 65, 290 85, 220 185"
            stroke="url(#aboutCurveGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="880" cy="18" r="4.5" fill="#34d399" />
          <circle cx="220" cy="185" r="4.5" fill="#4d9eff" />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#4D9EFF] mb-4">
              About Synthlectual Laboratories
            </p>
            <h1
              id="about-hero-heading"
              className="font-heading text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-foreground"
            >
              We&rsquo;re uniting chemistry, compliance &amp; engineering.
            </h1>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-foreground/85 max-w-xl">
              Founded in Pune &amp; Thane by{" "}
              <strong className="font-semibold text-white">
                Dr. Shashikant V. Kadam, Ph.D.
              </strong>{" "}
              (after 25+ years in API &amp; process R&amp;D across Cipla, Torrent, Lupin, Piramal
              &amp; Sanofi), Synthlectual Laboratories brings process chemistry, global quality
              audits, statutory compliance, environment, and plant engineering under one roof.
            </p>

            {/* Founder Quick Credentials Card */}
            <div className="mt-7 rounded-sm border border-border/25 bg-card/90 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/20 pb-3">
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    {founderProfile.name}
                  </h2>
                  <p className="text-xs text-[#4D9EFF] font-medium">
                    Founder &amp; CEO · Sr. Director (MSM Process Solutions) · Director BD (Entech Solutions)
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider bg-primary/25 border border-primary/45 text-white px-2.5 py-1">
                  {founderProfile.experience}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-foreground/85">
                {founderProfile.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Icon
                      icon="lucide:check-circle-2"
                      className="size-3.5 shrink-0 mt-0.5 text-[#34d399]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Framed Founder Portrait with Theme Geometric Blocks */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              <div
                aria-hidden="true"
                className="absolute -left-5 -bottom-5 h-44 w-44 bg-primary/35 border border-primary/40"
              />
              <div className="relative overflow-hidden rounded-sm border border-border/30 bg-card shadow-2xl">
                <img
                  src={founderProfile.photo}
                  alt={founderProfile.name}
                  className="w-full h-auto max-h-[460px] object-contain bg-secondary/70"
                />
                <div className="bg-accent/95 backdrop-blur-sm border-t border-border/20 px-5 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4D9EFF]">
                    Ph.D. Chemistry · Shivaji University
                  </p>
                  <p className="text-xs font-medium text-white mt-0.5">
                    11 Process Patents · 16+ Publications · India, Europe &amp; China
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Flipped Editorial Band — Quality Management Systems & Audits */}
      <section
        aria-label="Quality Management Systems & Audits Associate"
        className="relative overflow-hidden bg-secondary site-light-texture py-16 md:py-24 border-y border-border/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-10 h-64 w-56 bg-accent"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Portrait + Credentials */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[380px]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -bottom-4 h-36 w-36 bg-primary/35 border border-primary/40"
              />
              <div className="relative overflow-hidden rounded-sm border border-border/30 bg-background/70 shadow-2xl">
                <img
                  src={qualityAssociate.photo}
                  alt={qualityAssociate.name}
                  loading="lazy"
                  className="w-full h-auto max-h-[400px] object-contain bg-background/50"
                />
                <div className="border-t border-border/20 bg-accent px-4 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4D9EFF]">
                    ISO 9001 &amp; 17025 Lead Auditor · ACCB Assessor
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    100+ Global External Audits Completed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#34d399] mb-2">
              02 · Quality Management &amp; Global Audits
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-white">
              {qualityAssociate.name}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#4D9EFF]">
              {qualityAssociate.role} ({qualityAssociate.experience})
            </p>
            <p className="mt-1 text-xs font-mono text-muted-foreground">
              {qualityAssociate.department}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-foreground/85">
              {qualityAssociate.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Icon
                    icon="lucide:shield-check"
                    className="size-4 shrink-0 mt-1 text-[#34d399]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Statutory Liaison — MPCB/CPCB, DISH & PESO (All 4 Individual Blocks) */}
      <section
        aria-label="MPCB, CPCB, DISH and PESO Associates"
        className="relative overflow-hidden bg-background site-light-texture py-16 md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-80 w-44 bg-secondary/75"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4D9EFF] mb-2">
              03 · Statutory Liaison, MPCB/CPCB, DISH &amp; PESO
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-white">
              Solutions grounded in statutory compliance &amp; safety.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              {mpcbDishDivision.summaryNote}
            </p>
          </div>

          {/* 4 Individual Div Cards — One for Each Specialist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mpcbDishDivision.associates.map((person) => (
              <div
                key={person.name}
                className="flex flex-col sm:flex-row gap-5 rounded-sm border border-border/25 bg-card p-5 shadow-md hover:border-primary/70 transition-colors"
              >
                <div className="shrink-0">
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt={person.name}
                      loading="lazy"
                      className="h-32 w-28 sm:h-36 sm:w-32 rounded-sm object-contain bg-background/60 p-1 border border-border/25"
                    />
                  ) : (
                    <div className="flex h-32 w-28 sm:h-36 sm:w-32 flex-col items-center justify-center rounded-sm border border-primary/40 bg-gradient-to-br from-background to-primary px-2 text-center text-white">
                      <Icon icon="lucide:shield-check" className="size-8 text-white mb-1.5" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/90">
                        MPCB Advisory
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {person.name}
                    </h3>
                    <span className="font-mono text-[10px] uppercase bg-primary/25 border border-primary/40 text-white px-2 py-0.5">
                      {person.experience}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#4D9EFF] mt-0.5">
                    {person.role}
                  </p>
                  <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
                    {person.department}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-foreground/85">
                    {person.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Icon
                          icon="lucide:check"
                          className="size-3.5 shrink-0 mt-0.5 text-[#34d399]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Environmental Consulting — Universe Enviro ("From Soil To Soil") */}
      <section
        aria-label="Environmental Consulting — Universe Enviro"
        className="relative overflow-hidden bg-secondary site-light-texture py-16 md:py-24 border-y border-border/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 bottom-0 h-56 w-56 bg-accent"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Dr. Adhikrao Yewale Featured Block */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#34d399] mb-2">
              04 · Environmental Consulting (Universe Enviro)
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-white">
              {enviroLead.name}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#4D9EFF]">
              {enviroLead.role}
            </p>
            <p className="mt-0.5 text-[11px] font-mono text-muted-foreground">
              {enviroLead.department} · {enviroLead.experience}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4 rounded-sm border border-border/25 bg-background/60 p-4">
              <img
                src={enviroLead.photo}
                alt={enviroLead.name}
                loading="lazy"
                className="w-32 h-40 rounded-sm object-contain bg-secondary/70 p-1 shrink-0 border border-border/25"
              />
              <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/85">
                {enviroLead.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Icon icon="lucide:leaf" className="size-3.5 shrink-0 mt-0.5 text-[#34d399]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 9-Member Universe Enviro Staff Roster */}
            {environmentalDivision.staffRoster && (
              <div className="mt-5 rounded-sm border border-border/25 bg-background/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4D9EFF] mb-3">
                  Universe Enviro Core Team (9 Members)
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {environmentalDivision.staffRoster.map((staff) => (
                    <div
                      key={staff}
                      className="rounded-sm bg-card/90 border border-border/20 px-3 py-2 text-white font-medium"
                    >
                      {staff}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Clearances + Soil-to-Soil Diagram */}
          <div className="lg:col-span-7 space-y-6">
            {environmentalDivision.diagram && (
              <div className="overflow-hidden rounded-sm border border-border/30 bg-[#02124d] shadow-xl">
                <img
                  src={environmentalDivision.diagram.src}
                  alt={environmentalDivision.diagram.caption}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {environmentalDivision.serviceBullets && (
              <div className="rounded-sm border border-border/25 bg-background/60 p-6">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4D9EFF] mb-3">
                  Environmental Clearances &amp; Sustainability Studies
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm leading-relaxed text-foreground/85">
                  {environmentalDivision.serviceBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Icon
                        icon="lucide:check-circle-2"
                        className="size-4 shrink-0 mt-0.5 text-[#34d399]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 5: Engineering Design Consulting — Entech Solutions (All 5 Experts in Individual Divs) */}
      <section
        aria-label="Engineering Consulting Associates — Entech Solutions"
        className="relative overflow-hidden bg-background site-light-texture py-16 md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 h-72 w-40 bg-secondary/70"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4D9EFF] mb-2">
              05 · Engineering Design &amp; Turnkey Execution (Entech Solutions)
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-white">
              Principal engineering experts across every plant discipline.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              {engineeringDivision.summaryNote}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineeringDivision.associates.map((eng) => (
              <div
                key={eng.name}
                className="flex flex-col rounded-sm border border-border/25 bg-card overflow-hidden shadow-md hover:border-primary/70 transition-colors"
              >
                <div className="flex items-center gap-4 border-b border-border/20 bg-accent/65 p-4">
                  <img
                    src={eng.photo}
                    alt={eng.name}
                    loading="lazy"
                    className="h-28 w-24 rounded-sm object-contain bg-background/60 p-1 border border-border/25 shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white truncate">
                      {eng.name}
                    </h3>
                    <p className="text-xs font-medium text-[#4D9EFF] mt-0.5">
                      {eng.department}
                    </p>
                    <span className="mt-1.5 inline-block font-mono text-[10px] uppercase bg-primary/25 border border-primary/40 text-white px-2 py-0.5">
                      {eng.experience}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-white/95 mb-2.5">{eng.role}</p>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/80 mt-auto">
                    {eng.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Icon
                          icon="lucide:check"
                          className="size-3.5 shrink-0 mt-0.5 text-[#34d399]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Entech Solutions Executed Sites Strip */}
          {engineeringDivision.siteGallery && (
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {engineeringDivision.siteGallery.map((site) => (
                <figure
                  key={site.title}
                  className="overflow-hidden rounded-sm border border-border/25 bg-card"
                >
                  <img
                    src={site.image}
                    alt={site.title}
                    loading="lazy"
                    className="h-36 w-full object-cover"
                  />
                  <figcaption className="px-3 py-2.5 text-xs font-medium text-white">
                    {site.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 6: Registered Trademark of Synthlectual® */}
      <section
        id="trademark"
        aria-labelledby="trademark-heading"
        className="relative overflow-hidden bg-secondary site-light-texture py-16 md:py-24 border-t border-border/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 bg-primary/15"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#34d399] mb-2">
              06 · Intellectual Property · Trade Marks Act, 1999
            </p>
            <h2
              id="trademark-heading"
              className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-white"
            >
              Registered Trademark of Synthlectual&reg;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85 max-w-2xl">
              Officially registered wordmark{" "}
              <strong className="font-semibold text-white">
                {COMPANY_INFO.trademark.wordmark}
              </strong>{" "}
              under {COMPANY_INFO.trademark.registry} (Form RG-2 · Section 23(2), Rule 56(1)).
            </p>

            {/* Verified Trademark Metadata Grid */}
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { label: "Trade Mark No.", value: COMPANY_INFO.trademark.number },
                { label: "Class", value: COMPANY_INFO.trademark.classNo },
                { label: "Certificate Serial No.", value: `Form RG-2 · ${COMPANY_INFO.trademark.certificateNo}` },
                { label: "Journal No.", value: COMPANY_INFO.trademark.journalNo },
                { label: "Registration Date", value: COMPANY_INFO.trademark.registeredDate },
                { label: "Sealed Date", value: COMPANY_INFO.trademark.sealedDate },
              ].map((entry) => (
                <div
                  key={entry.label}
                  className="rounded-sm border border-border/25 bg-background/60 px-4 py-3"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4D9EFF]">
                    {entry.label}
                  </dt>
                  <dd className="mt-1 font-medium text-white">{entry.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-sm border border-border/25 bg-background/60 p-4 space-y-2 text-xs leading-relaxed">
              <p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4D9EFF] block">
                  Registered Proprietor
                </span>
                <span className="text-white/95">{COMPANY_INFO.trademark.proprietor}</span>
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4D9EFF] block">
                  Registered Scope ({COMPANY_INFO.trademark.classNo})
                </span>
                <span className="text-white/95">{COMPANY_INFO.trademark.scope}</span>
              </p>
              <p className="text-[11px] text-muted-foreground">
                Validity: {COMPANY_INFO.trademark.validity}
              </p>
            </div>
          </div>

          {/* Right Static Official Certificate Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] overflow-hidden rounded-sm border border-border/35 bg-white p-2.5 shadow-2xl">
              <img
                src={ASSETS.trademarkCert}
                alt="Government of India Trade Marks Registry Certificate of Registration for SYNTHLECTUAL No. 6863072"
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Bottom Closing Band — "Our team is constantly growing" + Vision/Values + Pill CTA */}
      <section
        aria-label="Our Vision, Values & Partnership"
        className="relative overflow-hidden bg-accent site-light-texture py-16 md:py-24 border-t border-border/20"
      >
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Framed Image with Geometric Theme Accents */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="absolute -top-4 left-12 h-8 w-44 bg-primary/65"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-4 right-10 h-8 w-44 bg-[#34d399]/60"
            />
            <div className="relative overflow-hidden rounded-sm border border-border/30 bg-card shadow-2xl">
              <img
                src={ASSETS.labPhoto}
                alt="Cleanroom & industrial execution at Synthlectual partner sites"
                loading="lazy"
                className="w-full h-[300px] sm:h-[340px] object-cover"
              />
            </div>
          </div>

          {/* Right Vision, Values & CTA */}
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-white">
              Our multidisciplinary team is ready to partner with you
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              {COMPANY_INFO.vision}
            </p>

            {/* Quick Key Metrics Row */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-y border-border/20 py-4">
              {metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <p className="font-heading text-xl font-semibold text-[#4D9EFF]">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Core Values Pills */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {COMPANY_INFO.values.map((val) => (
                <span
                  key={val}
                  className="rounded-full border border-border/25 bg-background/60 px-3 py-1 text-[11px] font-medium text-white"
                >
                  {val}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenContact}
                className="rounded-full bg-primary px-7 py-3 text-xs font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors cursor-pointer"
              >
                Work with Us
              </button>
              <a
                href="/clients"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/clients");
                }}
                className="rounded-full border border-border/40 bg-background/60 px-6 py-3 text-xs font-medium text-white hover:bg-secondary transition-colors"
              >
                View All 33 Clients
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
