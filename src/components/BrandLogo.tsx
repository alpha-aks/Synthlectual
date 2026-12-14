import { ASSETS } from "../data/synthlectualData";

interface BrandLogoProps {
  className?: string;
}

/** Displays the transparent-background Synthlectual logo directly on dark surfaces. */
export function BrandLogo({ className = "w-36 md:w-44" }: BrandLogoProps) {
  return (
    <img
      src={ASSETS.logo}
      alt="Synthlectual — Intelligent Synthetic Solutions"
      className={`h-auto object-contain ${className}`}
    />
  );
}
