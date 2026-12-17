import { COMPANY_INFO } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

interface SupportSectionProps {
  onNavigate?: (to: string) => void;
  hideAskCta?: boolean;
}

export function SupportSection({ onNavigate, hideAskCta = false }: SupportSectionProps) {
  return (
    <section
      id="support"
      aria-label="Office Locations and Legal Registration"
      className="bg-primary site-light-texture px-6 pb-32 pt-4 text-primary-foreground"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-mono text-[9px] uppercase leading-none tracking-[0.22em] text-primary-foreground">
          Offices · MSME Registration
        </p>
        {!hideAskCta && onNavigate && (
          <a
            href="/support"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/support");
            }}
            className="group inline-flex w-fit items-center gap-4 bg-secondary px-4 py-2.5 text-xs text-secondary-foreground hover:bg-background transition-colors"
          >
            <span>Ask Synthlectual AI Support</span>
            <LiquidGlassArrow direction="right" size="xs" />
          </a>
        )}
      </div>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Office Locations & Direct Contact */}
        <article className="flex min-h-[540px] flex-col rounded-sm bg-muted px-6 py-7 text-primary-foreground">
          <div>
            <h3 className="text-4xl md:text-[47px] font-light leading-[1.02] tracking-[-0.06em]">
              Pune &amp; Thane
              <br />
              Offices
            </h3>
            <p className="mt-4 max-w-[340px] text-sm leading-[1.45] tracking-[-0.03em]">
              Connect with our consulting teams across chemistry, quality audits, MPCB/CPCB,
              DISH/PESO, environment, and engineering.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            {COMPANY_INFO.offices.map((office) => (
              <div
                key={office.name}
                className="border-t border-border/40 pt-4 space-y-1.5 text-xs leading-relaxed"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary-foreground/75">
                  {office.name}
                </p>
                <p className="font-medium text-foreground">{office.contactPerson}</p>
                <p className="text-primary-foreground/85">{office.address}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-y border-border/40 py-3">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 hover:opacity-85"
            >
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.12em] text-primary-foreground/75">
                Direct Email
              </span>
              <span className="flex items-center justify-between sm:justify-end gap-2.5 text-xs sm:text-sm font-mono break-all">
                <span>{COMPANY_INFO.email}</span>
                <LiquidGlassArrow direction="right" size="xs" />
              </span>
            </a>
          </div>

          <p className="mt-auto pt-6 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase leading-none tracking-[0.08em] text-muted-foreground">
            <span className="text-foreground">Phone</span>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="text-primary-foreground hover:underline"
            >
              {COMPANY_INFO.phone}
            </a>
          </p>
        </article>

        {/* Legal & MSME Details */}
        <article className="flex min-h-[540px] flex-col rounded-sm bg-primary-foreground px-6 py-7 text-primary">
          <div>
            <h3 className="max-w-[430px] text-4xl md:text-[47px] font-light leading-[1.02] tracking-[-0.06em]">
              Legal Details
              <br />
              of Company
            </h3>
            <p className="mt-4 max-w-[340px] text-sm leading-[1.45] tracking-[-0.03em]">
              {COMPANY_INFO.tagline}.
            </p>
          </div>
          <dl className="mt-8">
            {COMPANY_INFO.legal.map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 min-h-[48px] border-t border-primary/20 py-2.5 ${
                  idx === COMPANY_INFO.legal.length - 1 ? "border-b" : ""
                }`}
              >
                <dt className="text-[11px] sm:text-xs uppercase tracking-[0.1em] text-primary/75">
                  {item.label}
                </dt>
                <dd className="text-xs sm:text-sm font-mono font-medium sm:text-right break-all">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-auto pt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase leading-none tracking-[0.08em] text-primary/70">
            <span>Registered Indian MSME</span>
            <span>·</span>
            <span>Pune &amp; Thane, Maharashtra</span>
          </p>
        </article>
      </div>
    </section>
  );
}
