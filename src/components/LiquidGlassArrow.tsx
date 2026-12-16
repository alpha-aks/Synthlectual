import { Icon } from "@iconify/react";

type ArrowDirection = "right" | "left" | "up-right" | "down";
type ArrowSize = "xs" | "sm" | "md" | "lg";

interface LiquidGlassArrowProps {
  direction?: ArrowDirection;
  size?: ArrowSize;
  className?: string;
}

const ICON_MAP: Record<ArrowDirection, string> = {
  right: "lucide:arrow-right",
  left: "lucide:arrow-left",
  "up-right": "lucide:arrow-up-right",
  down: "lucide:arrow-down",
};

const SIZE_MAP: Record<ArrowSize, { box: string; icon: string }> = {
  xs: { box: "size-7", icon: "size-3.5" },
  sm: { box: "size-8", icon: "size-4" },
  md: { box: "size-10", icon: "size-4" },
  lg: { box: "size-11", icon: "size-5" },
};

const HOVER_MOTION: Record<ArrowDirection, string> = {
  right: "group-hover:translate-x-0.5",
  left: "group-hover:-translate-x-0.5",
  "up-right": "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  down: "group-hover:translate-y-0.5",
};

/** Frosted translucent liquid-glass arrow medallion with specular top highlight. */
export function LiquidGlassArrow({
  direction = "right",
  size = "sm",
  className = "",
}: LiquidGlassArrowProps) {
  const dims = SIZE_MAP[size];

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/40 bg-gradient-to-br from-white/30 via-white/12 to-white/5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),inset_0_-1px_2px_rgba(11,92,255,0.3),0_6px_16px_rgba(0,14,64,0.28)] transition-all duration-300 group-hover:border-white/65 group-hover:from-white/40 group-hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_8px_22px_rgba(11,92,255,0.35)] ${dims.box} ${className}`}
    >
      {/* Top specular meniscus highlight */}
      <span className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/45 to-transparent" />
      <Icon
        icon={ICON_MAP[direction]}
        className={`relative z-10 text-current transition-transform duration-300 ${dims.icon} ${HOVER_MOTION[direction]}`}
      />
    </span>
  );
}
