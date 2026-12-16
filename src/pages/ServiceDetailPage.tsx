import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { getServiceDetail } from "../data/serviceDetailsData";
import { services } from "../data/synthlectualData";
import { LiquidGlassArrow } from "../components/LiquidGlassArrow";

interface ServiceDetailPageProps {
  serviceId: string;
  onBack: () => void;
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

export function ServiceDetailPage({
  serviceId,
  onBack,
  onNavigate,
  onOpenContact,
}: ServiceDetailPageProps) {
  const detail = getServiceDetail(serviceId);
  const [activeTabId, setActiveTabId] = useState(detail.tabs[0].id);

  useEffect(() => {
    setActiveTabId(detail.tabs[0].id);
  }, [detail]);

  const activeTab =
    detail.tabs.find((t) => t.id === activeTabId) ?? detail.tabs[0];

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#001d7c]">
      {/* Band 1: Full-Width Atmospheric Photo Hero (Left-reference TBM top band) */}
      <section
        aria-labelledby="service-hero-heading"
        className="relative min-h-[360px] md:min-h-[430px] flex items-end overflow-hidden bg-[#001d7c] pt-28 pb-12 text-white"
      >
        <img
          src={activeTab.visualImage}
          alt={detail.heroTitle}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#001d7c]/95 via-[#07216b]/85 to-[#041854]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#051a57] to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-2 border border-white/30 bg-white/10 backdrop-blur-sm px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <Icon icon="lucide:arrow-left" className="size-3.5" />
            <span>Back</span>
          </button>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#34d399] mb-2">
            {detail.heroKicker}
          </p>
          <h1
            id="service-hero-heading"
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white"
          >
            {detail.heroTitle}
          </h1>
        </div>
      </section>

      {/* Band 2: Dark Strategy Narrative Band (matches left-reference TBM dark middle band) */}
      <section
        aria-label="Service strategy overview"
        className="bg-[#051a57] px-6 py-12 md:py-16 text-white border-t border-white/10"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-normal leading-tight tracking-tight">
            <span className="block text-white">{detail.bannerLead}</span>
            <span className="block text-[#34d399] mt-1">{detail.bannerHighlight}</span>
          </h2>

          <p className="mt-5 max-w-4xl text-sm sm:text-base leading-relaxed text-white/85">
            {detail.bannerSummary}
          </p>
        </div>
      </section>

      {/* Band 3: Horizontal Underline Tabs + White 2-Column Content Split */}
      <section
        aria-label="Service capabilities breakdown"
        className="flex-1 bg-white px-6 py-10 md:py-16"
      >
        <div className="mx-auto max-w-5xl">
          {/* Underline Category Sub-Tabs */}
          <div className="border-b border-slate-200">
            <div
              role="tablist"
              aria-label={`${detail.heroTitle} capabilities`}
              className="flex flex-wrap gap-x-8 gap-y-2"
            >
              {detail.tabs.map((tab) => {
                const isSelected = activeTab.id === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`-mb-px border-b-2 pb-3.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#0b5cff] text-[#0b5cff]"
                        : "border-transparent text-slate-600 hover:text-[#001d7c]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Column Content Panel */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h3 className="font-heading text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-[#001d7c]">
                {activeTab.heading}
              </h3>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {activeTab.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {activeTab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Icon
                      icon="lucide:check-circle-2"
                      className="size-4 shrink-0 mt-0.5 text-[#0b5cff]"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-500">
                Lead: {detail.leadExpert}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group inline-flex items-center gap-4 bg-[#0b5cff] px-5 py-3 text-xs font-medium text-white hover:bg-[#0046d5] transition-colors cursor-pointer"
                >
                  <span>Work with Us</span>
                  <LiquidGlassArrow direction="right" size="xs" />
                </button>
                <a
                  href="/support"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/support");
                  }}
                  className="inline-flex items-center gap-2 border border-[#001d7c]/25 px-4 py-3 text-xs font-medium text-[#001d7c] hover:bg-slate-50 transition-colors"
                >
                  <span>Ask AI Support</span>
                  <Icon icon="lucide:sparkles" className="size-3.5 text-[#0b5cff]" />
                </a>
              </div>
            </div>

            {/* Right Framed Image with Geometric Overlay Accent (matching reference bottom-right graphic) */}
            <div className="lg:col-span-6 relative">
              <div className="relative overflow-hidden rounded-sm border border-slate-200 bg-slate-100 shadow-lg">
                <img
                  src={activeTab.visualImage}
                  alt={activeTab.visualAlt}
                  className="h-[300px] sm:h-[340px] w-full object-cover"
                />
                {/* Translucent teal/blue geometric accent shape matching TBM graphic */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 -bottom-10 size-44 rounded-full bg-[#34d399]/35 backdrop-blur-[1px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-6 h-12 w-12 rounded-full bg-[#0b5cff]/35"
                />
                <div className="relative z-10 border-t border-slate-200 bg-white/95 px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#001d7c]">
                    {activeTab.accentNote}
                  </span>
                  <span className="text-[11px] font-medium text-[#0b5cff]">
                    Synthlectual Labs
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* All 9 Services Quick Switcher Bar */}
          <div className="mt-16 border-t border-slate-200 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Explore All {services.length} Services
              </p>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0b5cff] hover:underline cursor-pointer"
              >
                <Icon icon="lucide:arrow-left" className="size-3.5" />
                <span>Back to Services</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {services.map((srv) => {
                const isCurrent = srv.id === detail.id;
                return (
                  <a
                    key={srv.id}
                    href={`/services/${srv.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${srv.id}`);
                    }}
                    className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      isCurrent
                        ? "bg-[#001d7c] text-white"
                        : "border border-slate-200 bg-slate-50 text-[#001d7c] hover:border-[#0b5cff] hover:text-[#0b5cff]"
                    }`}
                  >
                    {srv.title}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
