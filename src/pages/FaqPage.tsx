import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import {
  FAQ_PAGE_ITEMS,
  FAQ_PAGE_TABS,
  type FaqPageCategoryId,
} from "../data/faqPageData";
import { ASSETS } from "../data/synthlectualData";

interface FaqPageProps {
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

export function FaqPage({ onNavigate, onOpenContact }: FaqPageProps) {
  const [activeTab, setActiveTab] = useState<FaqPageCategoryId>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "ov-company": true,
  });

  const isSearching = searchQuery.trim().length > 0;

  const displayedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return FAQ_PAGE_ITEMS.filter((item) => item.category === activeTab);
    }
    return FAQ_PAGE_ITEMS.filter((item) => {
      const hay = [
        item.question,
        ...item.paragraphs,
        ...(item.bullets ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [activeTab, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#001d7c]">
      {/* Blue Photo-Tinted Hero Banner (matching reference header band) */}
      <section
        aria-labelledby="faq-page-title"
        className="relative overflow-hidden bg-background pt-28 pb-12 md:pt-32 md:pb-14 text-white"
      >
        <img
          src={ASSETS.heroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#001d7c]/95 via-[#0a1f86]/88 to-[#0b5cff]/75"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <h1
            id="faq-page-title"
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white"
          >
            <strong className="font-bold">Synthlectual</strong> Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/90">
            Find verified answers across our company profile, chemistry &amp; R&amp;D, quality audits,
            MPCB/CPCB, DISH &amp; PESO, environment, and engineering.
          </p>
        </div>
      </section>

      {/* Clean White FAQ Directory Area */}
      <section aria-label="FAQ Directory" className="flex-1 bg-white py-10 md:py-14 px-6">
        <div className="mx-auto max-w-5xl">
          {/* Right-Aligned Underline Search Input */}
          <div className="flex justify-end">
            <div className="relative w-full sm:w-80 border-b border-slate-300 focus-within:border-[#0b5cff] transition-colors">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Looking for something?"
                aria-label="Search FAQs"
                className="w-full bg-transparent py-2 pr-8 text-sm text-[#001d7c] placeholder:text-slate-400 focus:outline-none"
              />
              <Icon
                icon="lucide:search"
                className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 size-4 text-[#001d7c]/75"
              />
            </div>
          </div>

          {/* Horizontal Underline Category Tabs */}
          <div className="mt-6 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="flex flex-wrap gap-x-8 gap-y-2"
            >
              {FAQ_PAGE_TABS.map((tab) => {
                const isActive = !isSearching && activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSearchQuery("");
                      setActiveTab(tab.id);
                    }}
                    className={`-mb-px border-b-2 pb-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isActive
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

          {/* Search status bar if filtering across all categories */}
          {isSearching && (
            <div className="mt-5 flex items-center justify-between text-xs text-slate-600">
              <span>
                Showing {displayedItems.length} result{displayedItems.length === 1 ? "" : "s"} for
                &ldquo;{searchQuery}&rdquo;
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-[#0b5cff] hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Expandable Accordion Questions List */}
          <div className="mt-4 divide-y divide-slate-200 border-b border-slate-200">
            {displayedItems.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm text-slate-600">
                  No matching FAQs found for &ldquo;{searchQuery}&rdquo;.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="border border-slate-300 px-4 py-2 text-xs font-medium text-[#001d7c] hover:bg-slate-50 cursor-pointer"
                  >
                    Reset Search
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("/support")}
                    className="bg-[#0b5cff] px-4 py-2 text-xs font-medium text-white hover:bg-[#0046d5] cursor-pointer"
                  >
                    Ask Synthlectual AI
                  </button>
                </div>
              </div>
            ) : (
              displayedItems.map((item) => {
                const isOpen = isSearching ? true : Boolean(openIds[item.id]);
                return (
                  <div key={item.id} className="py-1">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-sm sm:text-base font-semibold text-[#001d7c] hover:text-[#0b5cff] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <Icon
                        icon="lucide:chevron-down"
                        className={`size-4 shrink-0 text-[#001d7c] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0b5cff]" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-6 pr-6 sm:pr-10 space-y-3 text-sm leading-relaxed text-slate-600">
                        {item.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}

                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="space-y-1.5 pt-1 pl-4 list-disc marker:text-[#0b5cff]">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}

                        {item.action && (
                          <p className="pt-2">
                            <a
                              href={item.action.to}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(item.action!.to);
                              }}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b5cff] hover:underline"
                            >
                              <span>{item.action.label}</span>
                              <Icon icon="lucide:arrow-right" className="size-3.5" />
                            </a>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Direct Help Strip */}
          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-sm border border-slate-200 bg-slate-50 px-6 py-5">
            <div>
              <p className="text-sm font-semibold text-[#001d7c]">
                Still need specific technical or regulatory assistance?
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Use Synthlectual Instant AI Support or send an enquiry directly to our Pune &amp; Thane offices.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/support"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/support");
                }}
                className="bg-[#0b5cff] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#0046d5] transition-colors"
              >
                Ask AI Support
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="border border-[#001d7c]/25 px-4 py-2.5 text-xs font-medium text-[#001d7c] hover:bg-white transition-colors cursor-pointer"
              >
                Work with Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
