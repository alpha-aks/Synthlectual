import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { additionalClientLogo, allClientNames, clients } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

interface BrickSlot {
  type: "client" | "gap";
  name?: string;
  logo?: string;
  gapWidth?: string;
}

const row1Base: BrickSlot[] = [
  { type: "client", name: clients[0].name, logo: clients[0].logo },
  { type: "client", name: clients[1].name, logo: clients[1].logo },
  { type: "gap", gapWidth: "w-32 sm:w-52" },
  { type: "client", name: clients[2].name, logo: clients[2].logo },
  { type: "client", name: clients[3].name, logo: clients[3].logo },
  { type: "gap", gapWidth: "w-24 sm:w-40" },
];

const row2Base: BrickSlot[] = [
  { type: "gap", gapWidth: "w-28 sm:w-48" },
  { type: "client", name: clients[4].name, logo: clients[4].logo },
  { type: "client", name: clients[5].name, logo: clients[5].logo },
  { type: "gap", gapWidth: "w-24 sm:w-36" },
  { type: "client", name: clients[6].name, logo: clients[6].logo },
  { type: "client", name: clients[7].name, logo: clients[7].logo },
];

const row3Base: BrickSlot[] = [
  { type: "client", name: clients[8].name, logo: clients[8].logo },
  { type: "gap", gapWidth: "w-28 sm:w-44" },
  { type: "client", name: clients[9].name, logo: clients[9].logo },
  { type: "client", name: clients[10].name, logo: clients[10].logo },
  { type: "gap", gapWidth: "w-20 sm:w-32" },
  { type: "client", name: "Viswa", logo: additionalClientLogo },
];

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
            className="flex min-h-[186px] w-[240px] sm:w-[290px] shrink-0 flex-col justify-between border border-border bg-secondary p-3.5"
          >
            <span className="flex flex-1 items-center justify-center rounded-sm bg-white p-4">
              <img
                src={slot.logo}
                alt={slot.name}
                loading="lazy"
                className="max-h-16 max-w-[82%] object-contain"
              />
            </span>
            <small className="mt-2.5 text-[10px] font-medium uppercase tracking-wide text-foreground">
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

export function PartnersSection() {
  const [showAllClients, setShowAllClients] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (showAllClients && !dialog.open) dialog.showModal();
    else if (!showAllClients && dialog.open) dialog.close();
  }, [showAllClients]);

  return (
    <section
      id="clients"
      aria-labelledby="ptn-h"
      className="overflow-hidden border-t border-border bg-[#e9f2ff]/60 backdrop-blur-[2px] pt-16 pb-28 text-foreground"
    >
      <div className="px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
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

        <button
          type="button"
          onClick={() => setShowAllClients(true)}
          className="group inline-flex w-fit items-center gap-6 border border-border bg-secondary px-5 py-3.5 text-xs text-foreground hover:bg-background transition-colors cursor-pointer"
        >
          <span>All {allClientNames.length} Clients</span>
          <LiquidGlassArrow direction="right" size="sm" />
        </button>
      </div>

      {/* 3-Row Staggered Brick Marquee with Intentional Gaps */}
      <div className="space-y-2.5 px-2 sm:px-0">
        <BrickMarqueeRow slots={row1Base} trackClass="marquee-track-left" />
        <BrickMarqueeRow slots={row2Base} trackClass="marquee-track-right" />
        <BrickMarqueeRow slots={row3Base} trackClass="marquee-track-slow" />
      </div>

      {/* Full Clients Directory Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setShowAllClients(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setShowAllClients(false);
        }}
        aria-labelledby="clients-dialog-title"
        className="m-auto w-[min(92vw,760px)] max-h-[82vh] overflow-hidden rounded-sm border border-border/35 bg-background p-0 text-foreground shadow-2xl"
      >
        <div className="flex flex-col max-h-[82vh]">
          <div className="flex items-center justify-between border-b border-border/20 px-6 py-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Synthlectual Laboratories
              </p>
              <h3 id="clients-dialog-title" className="font-heading text-xl font-normal">
                Our Valuable Clients ({allClientNames.length})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAllClients(false)}
              aria-label="Close clients list"
              className="flex size-8 items-center justify-center border border-border/30 hover:bg-secondary cursor-pointer"
            >
              <Icon icon="lucide:x" className="size-4" />
            </button>
          </div>

          <div className="overflow-y-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
            {allClientNames.map((name) => (
              <div
                key={name}
                className="border border-border/20 bg-secondary/45 px-3 py-2.5 font-medium"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
