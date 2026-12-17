import { ASSETS, metrics } from "../data/synthlectualData";

export function MetricsSection() {
  return (
    <section
      aria-label="Synthlectual Laboratories experience and scale"
      className="grid min-h-[760px] w-full grid-cols-1 lg:grid-cols-[48.85%_51.15%] overflow-hidden bg-primary site-light-texture text-primary-foreground"
    >
      <figure className="h-[380px] sm:h-[460px] lg:h-full overflow-hidden rounded-r-sm relative">
        <img
          src={ASSETS.labPhoto}
          alt="Clean room pharmaceutical facility executed by Entech Solutions"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-accent/20" />
      </figure>

      <div className="flex h-full flex-col px-6 py-8 lg:pl-8 lg:pr-8">
        <dl className="grid grid-cols-2 gap-x-4">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`min-h-[124px] pt-3 ${idx >= 2 ? "border-t border-border/50 pt-4" : ""}`}
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd>
                <b className="block text-4xl sm:text-5xl xl:text-[64px] font-normal leading-none tracking-[-0.04em]">
                  {metric.value}
                </b>
                <small className="mt-2 block text-[10px] font-normal uppercase leading-none tracking-[0.08em]">
                  {metric.label}
                </small>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-12 lg:mt-auto max-w-[440px] text-[16px] leading-[1.35] tracking-[-0.03em]">
          Synthlectual Laboratories is a legally registered Indian MSME with offices in Pune and
          Thane (W), Maharashtra—providing integrated consulting under one roof across Chemistry &amp;
          Technology, Quality Audits, MPCB/CPCB, DISH &amp; PESO, Environmental Consulting, Safety,
          and Engineering Design.
        </p>
      </div>
    </section>
  );
}
