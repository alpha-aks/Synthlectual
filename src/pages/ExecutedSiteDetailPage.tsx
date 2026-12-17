import { Icon } from "@iconify/react";
import {
  associateDivisions,
  executedProjects,
  type ExecutedProject,
} from "../data/synthlectualData";
import { LiquidGlassArrow } from "../components/LiquidGlassArrow";

interface ExecutedSiteDetailPageProps {
  siteId: string;
  onBack: () => void;
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

interface SiteExtraDetails {
  deliverables: string[];
  teamLabel: string;
  teamMembers: string[];
  relatedServiceId: string;
  relatedServiceLabel: string;
}

function getSiteExtras(project: ExecutedProject): SiteExtraDetails {
  if (project.id === "soil-to-soil") {
    const envDiv = associateDivisions.find((d) => d.id === "environmental");
    return {
      deliverables: envDiv?.serviceBullets ?? [
        "Environmental Clearance (EC), NIPL, ETP & STP turnkey schemes, EPR & Rule-9",
        "Consent Work (CTE/CTO) & Central Ground Water Authority (CGWA) permission",
        "Corporate Carbon Accounting (ISO 14064), LCA, Water & Carbon Footprint Reports",
      ],
      teamLabel: "Universe Enviro Lead & Technical Team (Est. 2017)",
      teamMembers: [
        "Dr. Adhikrao Yewale, Ph.D. (QCI Accredited EIA Coordinator, 20 Yrs)",
        ...(envDiv?.staffRoster ?? []),
      ],
      relatedServiceId: "environmental-consulting",
      relatedServiceLabel: "Environmental Consulting Service",
    };
  }

  const engDiv = associateDivisions.find((d) => d.id === "engineering");
  const scopedDeliverables: Record<string, string[]> = {
    "clean-room": [
      "ISO-classified modular clean room architecture, panels & doors",
      "Epoxy flooring, differential pressure cascades & airlock design",
      "Pharma & biotech HVAC sizing, installation, testing & validation",
      "Utility header integration engineered for cGMP regulatory readiness",
    ],
    instrumentation: [
      "Stainless steel process manifolds & automated control valve skids",
      "PLC/SCADA automation architecture & control loop calibration",
      "Process instrumentation hook-ups across API & specialty chemical lines",
      "Commissioning, IQ/OQ loop checks & operational validation",
    ],
    "reactors-3d": [
      "3D CAD reactor skid modeling & spatial clash-free equipment layouts",
      "Process piping isometric & utility header routing engineering",
      "Process equipment design, fabrication coordination & sizing",
      "R&D-to-plant technology transfer & greenfield scale-up integration",
    ],
    masterplan: [
      "Greenfield industrial campus concept layout & zone planning",
      "Statutory approval drawings (DISH, PESO & local authorities) & construction drawings",
      "Detailed engineering estimation, Bills of Quantities (BOQs) & site execution",
      "Integrated ETP/STP placement, safety setbacks & utility blocks",
    ],
  };

  return {
    deliverables: scopedDeliverables[project.id] ?? [
      project.summary,
    ],
    teamLabel: "Entech Solutions Engineering Principals",
    teamMembers:
      engDiv?.associates.map(
        (a) => `${a.name} — ${a.department} (${a.experience})`
      ) ?? [],
    relatedServiceId: "engineering-design",
    relatedServiceLabel: "Engineering Design Service",
  };
}

export function ExecutedSiteDetailPage({
  siteId,
  onBack,
  onNavigate,
  onOpenContact,
}: ExecutedSiteDetailPageProps) {
  const project =
    executedProjects.find((p) => p.id === siteId) ?? executedProjects[0];
  const extras = getSiteExtras(project);
  const isDiagram = project.id === "soil-to-soil";

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#001d7c]">
      {/* Band 1: Full-Width Project Hero Banner */}
      <section
        aria-labelledby="site-hero-heading"
        className="relative min-h-[360px] md:min-h-[430px] flex items-end overflow-hidden bg-[#001d7c] pt-28 pb-12 text-white"
      >
        <img
          src={project.image}
          alt={project.title}
          className={`absolute inset-0 h-full w-full opacity-55 ${
            isDiagram ? "object-contain bg-[#02124d]" : "object-cover object-center"
          }`}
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
            {project.tag} · {project.category}
          </p>
          <h1
            id="site-hero-heading"
            className="font-heading text-3xl sm:text-5xl font-normal tracking-tight text-white max-w-4xl"
          >
            {project.title}
          </h1>
        </div>
      </section>

      {/* Band 2: Dark Overview Narrative Band */}
      <section
        aria-label="Executed project overview"
        className="bg-[#051a57] px-6 py-12 md:py-14 text-white border-t border-white/10"
      >
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4D9EFF] mb-2">
            Executed Site Showcase
          </p>
          <p className="max-w-4xl text-base sm:text-lg leading-relaxed text-white/90">
            {project.summary}
          </p>
        </div>
      </section>

      {/* Band 3: Full Image Inspection + Execution Scope & Team */}
      <section
        aria-label="Technical scope and site image"
        className="flex-1 bg-white px-6 py-12 md:py-16"
      >
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Full Visual Inspection */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-sm border border-slate-200 bg-[#02124d] shadow-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto max-h-[520px] object-contain"
                />
              </div>
              <p className="mt-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {project.tag} · {project.category}
              </p>
            </div>

            {/* Right Execution Deliverables & Specialist Team */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-medium text-[#001d7c]">
                  Scope &amp; Deliverables
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {extras.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Icon
                        icon="lucide:check-circle-2"
                        className="size-4 shrink-0 mt-1 text-[#0b5cff]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-slate-200 bg-slate-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0b5cff] mb-2.5">
                  {extras.teamLabel}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {extras.teamMembers.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 rounded-full bg-[#001d7c] shrink-0"
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="group inline-flex items-center gap-4 bg-[#0b5cff] px-5 py-3 text-xs font-medium text-white hover:bg-[#0046d5] transition-colors cursor-pointer"
                >
                  <span>Work with Us</span>
                  <LiquidGlassArrow direction="right" size="xs" />
                </button>
                <a
                  href={`/services/${extras.relatedServiceId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${extras.relatedServiceId}`);
                  }}
                  className="border border-[#001d7c]/25 px-4 py-3 text-xs font-medium text-[#001d7c] hover:bg-slate-50 transition-colors"
                >
                  {extras.relatedServiceLabel}
                </a>
              </div>
            </div>
          </div>

          {/* All Executed Sites Switcher Strip */}
          <div className="mt-16 border-t border-slate-200 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Explore All {executedProjects.length} Executed Sites
              </p>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0b5cff] hover:underline cursor-pointer"
              >
                <Icon icon="lucide:arrow-left" className="size-3.5" />
                <span>Back to Executed Sites</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {executedProjects.map((item) => {
                const isCurrent = item.id === project.id;
                return (
                  <a
                    key={item.id}
                    href={`/executed-sites/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/executed-sites/${item.id}`);
                    }}
                    className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      isCurrent
                        ? "bg-[#001d7c] text-white"
                        : "border border-slate-200 bg-slate-50 text-[#001d7c] hover:border-[#0b5cff] hover:text-[#0b5cff]"
                    }`}
                  >
                    {item.title}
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
