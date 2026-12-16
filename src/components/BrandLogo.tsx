import { ASSETS } from "../data/synthlectualData";

interface BrandLogoProps {
  className?: string;
  onDark?: boolean;
}

/** Displays the original Synthlectual logo with unmodified brand colors. */
export function BrandLogo({ className = "w-36 md:w-44", onDark = false }: BrandLogoProps) {
  if (onDark) {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-white px-4 py-1.5 shadow-sm">
        <img
          src={ASSETS.logo}
          alt="Synthlectual — Intelligent Synthetic Solutions"
          className={`h-auto object-contain ${className}`}
        />
      </span>
    );
  }

  return (
    <img
      src={ASSETS.logo}
      alt="Synthlectual — Intelligent Synthetic Solutions"
      className={`h-auto object-contain ${className}`}
    />
  );
}
