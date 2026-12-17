import { useId, useState, type KeyboardEvent } from "react";
import { Icon } from "@iconify/react";
import { faqs, faqTabs, type FaqCategory } from "../data/synthlectualData";

interface FaqSectionProps {
  onNavigate?: (to: string) => void;
}

export function FaqSection({ onNavigate }: FaqSectionProps) {
  const [activeFaqTab, setActiveFaqTab] = useState<FaqCategory>("overview");
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const baseId = useId();

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx = currentIdx;
    if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % faqTabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (currentIdx - 1 + faqTabs.length) % faqTabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = faqTabs.length - 1;
    else return;

    e.preventDefault();
    const nextTab = faqTabs[nextIdx];
    setActiveFaqTab(nextTab.id);
    setExpandedFaqIndex(null);
    document.getElementById(`${baseId}-tab-${nextTab.id}`)?.focus();
  };

  return (
    <section
      id="faq"
      aria-label="FAQs"
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-primary site-light-texture px-6 py-28 text-primary-foreground"
    >
      <div>
        <h2
          id="faq-h"
          className="font-heading text-5xl md:text-6xl font-normal leading-none tracking-[-0.06em]"
        >
          FAQs
        </h2>
        <p className="mt-4 max-w-[320px] text-sm leading-5">
          Answers about Synthlectual Laboratories, regulatory audits, DISH/PESO licensing,
          environmental consulting, and turnkey engineering.
        </p>
        {onNavigate && (
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/faq");
            }}
            className="mt-6 inline-flex items-center gap-2 border border-border/50 px-4 py-2.5 text-xs text-primary-foreground hover:bg-secondary transition-colors"
          >
            <span>Open Full FAQ Directory</span>
            <Icon icon="lucide:arrow-right" className="size-3.5" />
          </a>
        )}
      </div>

      <div className="w-full max-w-[688px]">
        <div aria-label="FAQ topics" role="tablist" className="flex flex-wrap gap-1.5">
          {faqTabs.map((tab, idx) => {
            const isSelected = activeFaqTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`${baseId}-tab-${tab.id}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                onClick={() => {
                  setActiveFaqTab(tab.id);
                  setExpandedFaqIndex(null);
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`px-4 py-3 text-[9px] uppercase tracking-[0.18em] text-primary-foreground transition-colors cursor-pointer ${
                  isSelected
                    ? "border border-transparent bg-muted"
                    : "border border-border/50 hover:bg-secondary/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel-${activeFaqTab}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeFaqTab}`}
          className="mt-7 border-t border-border/50"
        >
          <div role="list">
            {faqs[activeFaqTab].map((item, idx) => {
              const isOpen = expandedFaqIndex === idx;
              const answerId = `${baseId}-faq-answer-${activeFaqTab}-${idx}`;
              return (
                <div key={item.question} role="listitem" className="border-b border-border/50">
                  <button
                    type="button"
                    onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-base leading-5 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <Icon
                      icon={isOpen ? "lucide:minus" : "lucide:plus"}
                      className="size-4 shrink-0"
                    />
                  </button>
                  <div
                    id={answerId}
                    hidden={!isOpen}
                    className="pb-5 pr-8 text-sm leading-relaxed text-primary-foreground/85 space-y-2"
                  >
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {item.link && (
                      <p className="pt-1">
                        <a
                          href={item.link.href}
                          className="underline underline-offset-4 text-primary-foreground"
                        >
                          {item.link.label}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
