import { COMPANY_INFO } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

export function SupportSection() {
  return (
    <section
      id="support"
      aria-label="Consulting Desks and Legal Registration"
      className="bg-primary px-6 pb-32 pt-4 text-primary-foreground"
    >
      <p className="font-mono text-[9px] uppercase leading-none tracking-[0.22em] text-primary-foreground">
        Direct Desks · MSME Registration
      </p>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Direct Consulting Desks */}
        <article className="flex min-h-[540px] flex-col rounded-sm bg-muted px-6 py-7 text-primary-foreground">
          <div>
            <h3 className="text-4xl md:text-[47px] font-light leading-[1.02] tracking-[-0.06em]">
              Direct Consulting
              <br />
              Desks
            </h3>
            <p className="mt-4 max-w-[320px] text-sm leading-[1.45] tracking-[-0.03em]">
              Connect directly with our specialized chemistry, quality, statutory, and environmental
              teams.
            </p>
          </div>
          <ul role="list" className="mt-8">
            {COMPANY_INFO.emails.map((desk, idx) => (
              <li
                key={desk.address}
                className={`border-t border-border/40 ${
                  idx === COMPANY_INFO.emails.length - 1 ? "border-b" : ""
                }`}
              >
                <a
                  href={`mailto:${desk.address}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 py-3 hover:opacity-85"
                >
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.12em] text-primary-foreground/75">
                    {desk.label}
                  </span>
                  <span className="flex items-center justify-between sm:justify-end gap-2.5 text-xs sm:text-sm font-mono break-all">
                    <span>{desk.address}</span>
                    <LiquidGlassArrow direction="right" size="xs" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-6 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase leading-none tracking-[0.08em] text-muted-foreground">
            <span className="text-foreground">{COMPANY_INFO.address}</span>
            <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`} className="text-primary-foreground hover:underline">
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
                <dt className="text-[11px] sm:text-xs uppercase tracking-[0.1em] text-primary/75">{item.label}</dt>
                <dd className="text-xs sm:text-sm font-mono font-medium sm:text-right break-all">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-auto pt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase leading-none tracking-[0.08em] text-primary/70">
            <span>Registered Indian MSME</span>
            <span>·</span>
            <span>Pune, Maharashtra 411041</span>
          </p>
        </article>
      </div>
    </section>
  );
}
