import { Icon } from "@iconify/react";

interface SupportOrbProps {
  state?: "idle" | "thinking" | "responding";
  size?: "xl" | "md" | "sm";
  asProfilePic?: boolean;
  onClick?: () => void;
}

export function SupportOrb({
  state = "idle",
  size = "xl",
  asProfilePic = false,
  onClick,
}: SupportOrbProps) {
  const isMini = size === "sm";
  const isActive = state === "thinking" || state === "responding";

  const sizeClass =
    size === "xl"
      ? "size-56 sm:size-64 md:size-72"
      : size === "md"
        ? "size-12 sm:size-14"
        : "size-9";

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={onClick ? "Activate Synthlectual AI Assistant" : undefined}
      className={`relative flex items-center justify-center rounded-full select-none transition-all duration-500 ease-out ${sizeClass} ${
        onClick ? "cursor-pointer group" : ""
      }`}
    >
      {/* Ambient outer plasma glow */}
      <span
        aria-hidden="true"
        className={`absolute rounded-full transition-all duration-700 ${
          isMini || asProfilePic
            ? "-inset-1 bg-primary/45 blur-md"
            : isActive
              ? "-inset-6 bg-primary/65 blur-3xl scale-125 opacity-100"
              : "-inset-6 bg-primary/50 blur-3xl scale-100 opacity-90 group-hover:scale-110"
        }`}
      />

      {/* Pulsing wave ring for large orb */}
      {size === "xl" && !asProfilePic && (
        <span
          aria-hidden="true"
          className={`absolute -inset-3 rounded-full border border-sky-300/35 transition-all duration-500 ${
            isActive ? "animate-ping opacity-50" : "opacity-35 group-hover:scale-105"
          }`}
          style={{ animationDuration: isActive ? "1.6s" : "3.2s" }}
        />
      )}

      {/* Rotating conic fluid plasma sphere */}
      <span
        aria-hidden="true"
        className="relative flex size-full items-center justify-center overflow-hidden rounded-full border border-white/35 transition-all duration-500 shadow-[0_0_64px_rgba(11,92,255,0.68),inset_0_0_28px_rgba(255,255,255,0.45)]"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(125,211,252,0.75) 18%, rgba(11,92,255,0.9) 55%, rgba(0,29,124,1) 100%)",
        }}
      >
        {/* Swirl layer 1 */}
        <span
          className={`orb-swirl-slow absolute -inset-[35%] rounded-full opacity-80 mix-blend-screen ${
            isActive ? "orb-swirl-fast" : ""
          }`}
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, #38bdf8 75deg, #34d399 150deg, transparent 230deg, #818cf8 300deg, transparent 360deg)",
            filter: isMini || asProfilePic ? "blur(4px)" : "blur(16px)",
          }}
        />

        {/* Swirl layer 2 counter-spin */}
        <span
          className="orb-swirl-reverse absolute -inset-[25%] rounded-full opacity-75 mix-blend-screen"
          style={{
            background:
              "conic-gradient(from 180deg, transparent 0deg, #60a5fa 90deg, #ffffff 155deg, transparent 240deg, #2dd4bf 310deg, transparent 360deg)",
            filter: isMini || asProfilePic ? "blur(3px)" : "blur(14px)",
          }}
        />

        {/* Luminous specular glass core (visible when pure orb) */}
        <span
          className={`absolute rounded-full bg-white/85 blur-[1px] transition-all duration-500 ${
            asProfilePic
              ? "opacity-0 scale-50"
              : isMini
                ? "size-3 opacity-90"
                : isActive
                  ? "size-14 scale-115 opacity-95"
                  : "size-12 opacity-90"
          }`}
          style={{
            boxShadow: isMini
              ? "0 0 8px rgba(255,255,255,0.95)"
              : "0 0 36px 12px rgba(255,255,255,0.85)",
          }}
        />

        {/* AI Profile Pic Emblem (smoothly fades/scales in when shrunk to profile avatar) */}
        <span
          className={`relative z-10 flex items-center justify-center rounded-full bg-background/85 border border-white/50 text-white shadow-inner backdrop-blur-sm transition-all duration-500 ${
            asProfilePic
              ? "size-[76%] opacity-100 scale-100"
              : "size-[60%] opacity-0 scale-50 pointer-events-none"
          }`}
        >
          <Icon
            icon="lucide:sparkles"
            className={size === "sm" ? "size-4 text-sky-300" : "size-5 text-sky-300"}
          />
        </span>
      </span>
    </div>
  );
}
