import { clients, type ClientItem } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

interface BrickSlot {
  type: "client" | "gap";
  name?: string;
  logo?: string;
  gapWidth?: string;
}

function buildBrickRow(items: ClientItem[], gapsAfterIndices: Record<number, string>, leadingGap?: string): BrickSlot[] {
  const slots: BrickSlot[] = [];
  if (leadingGap) {
    slots.push({ type: "gap", gapWidth: leadingGap });
  }
  items.forEach((client, idx) => {
    slots.push({ type: "client", name: client.name, logo: client.logo });
    if (gapsAfterIndices[idx]) {
      slots.push({ type: "gap", gapWidth: gapsAfterIndices[idx] });
    }
  });
  return slots;
}

const row1Base = buildBrickRow(clients.slice(0, 11), {
  1: "w-28 sm:w-44",
  4: "w-24 sm:w-36",
  7: "w-32 sm:w-52",
  10: "w-24 sm:w-40",
});

const row2Base = buildBrickRow(
  clients.slice(11, 22),
  {
    2: "w-24 sm:w-36",
    5: "w-32 sm:w-48",
    8: "w-20 sm:w-32",
  },
  "w-28 sm:w-48"
);

const row3Base = buildBrickRow(clients.slice(22, 33), {
  0: "w-24 sm:w-40",
  3: "w-28 sm:w-44",
  6: "w-20 sm:w-32",
  9: "w-28 sm:w-44",
  10: "w-20 sm:w-36",
});

function BrickMarqueeRow({
  slots,
  trackClass,
}: {
  slots: BrickSlot[];
  trackClass: string;
}) {
  const renderSlots = (keyPrefix: string) => (
    <div className="flex shrink-0 gap-2.5 pr-2.5">
      {slots.map((slot, idx) =>
        slot.type === "gap" ? (
          <div
            key={`${keyPrefix}-gap-${idx}`}
            aria-hidden="true"
            className={`${slot.gapWidth ?? "w-32"} shrink-0 min-h-[186px]`}
          />
        ) : (
          <div
            key={`${keyPrefix}-${slot.name}-${idx}`}
            className="flex min-h-[186px] w-[240px] sm:w-[290px] shrink-0 flex-col justify-between bg-muted p-3.5"
          >
            <span className="flex flex-1 items-center justify-center rounded-sm bg-white p-4">
              <img
                src={slot.logo}
                alt={slot.name}
                loading="lazy"
                className="max-h-16 max-w-[82%] object-contain"
              />
            </span>
            <small className="mt-2.5 text-[10px] font-medium uppercase tracking-wide text-primary-foreground">
              {slot.name}
            </small>
          </div>
        )
      )}
    </div>
  );

  return (
    <div className="group overflow-hidden">
      <div
        className={`flex w-max will-change-transform group-hover:[animation-play-state:paused] ${trackClass}`}
      >
        {renderSlots("a")}
        {renderSlots("b")}
      </div>
    </div>
  );
}

interface PartnersSectionProps {
  onNavigate: (to: string) => void;
}

export function PartnersSection({ onNavigate }: PartnersSectionProps) {
  return (
    <section
      id="clients"
      aria-labelledby="ptn-h"
      className="overflow-hidden bg-primary site-light-texture pt-16 pb-28 text-primary-foreground"
    >
      <div className="px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.22em] text-primary-foreground/85">
            Trusted Across Pharma &amp; Chemical Industry
          </p>
          <h2
            id="ptn-h"
            className="font-heading text-4xl md:text-5xl font-normal leading-[1.12] tracking-tight"
          >
            <span className="block">Our Valuable Clients</span>
            <span className="block">across global life sciences.</span>
          </h2>
        </div>

        <a
          href="/clients"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/clients");
          }}
          className="group inline-flex w-fit items-center gap-6 bg-secondary px-5 py-3.5 text-xs text-secondary-foreground hover:bg-background transition-colors cursor-pointer"
        >
          <span>All {clients.length} Clients</span>
          <LiquidGlassArrow direction="right" size="sm" />
        </a>
      </div>

      {/* 3-Row Staggered Brick Marquee with Intentional Gaps */}
      <div className="space-y-2.5 px-2 sm:px-0">
        <BrickMarqueeRow slots={row1Base} trackClass="marquee-track-left" />
        <BrickMarqueeRow slots={row2Base} trackClass="marquee-track-right" />
        <BrickMarqueeRow slots={row3Base} trackClass="marquee-track-slow" />
      </div>
    </section>
  );
}
