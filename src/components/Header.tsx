import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { BrandLogo } from "./BrandLogo";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#portfolio" },
  { label: "Associates", href: "#associates" },
  { label: "Clients", href: "#clients" },
  { label: "Support", href: "#support" },
  { label: "FAQ", href: "#faq" },
];

interface HeaderProps {
  onOpenContact: () => void;
}

export function Header({ onOpenContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 sm:px-6 md:px-7 py-3.5 text-foreground backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-[#d8e8ff]/95 via-[#e6f0ff]/95 to-[#d4e6ff]/95 border-[#b3cdf8] shadow-[0_6px_24px_rgba(11,92,255,0.1)]"
          : "bg-gradient-to-r from-[#dfeaff]/88 via-[#eaf2ff]/88 to-[#dbe9ff]/88 border-[#c2d8fa]"
      }`}
    >
      <a href="#flow" aria-label="Synthlectual home" className="shrink-0">
        <BrandLogo className="w-32 md:w-40" />
      </a>

      <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-foreground/85 hover:text-primary transition-colors"
          >
            {link.label}
          </a>
        ))}
        <button
          type="button"
          onClick={onOpenContact}
          className="bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-xs hover:brightness-110 transition-all cursor-pointer"
        >
          Contact
        </button>
      </nav>

      <button
        type="button"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-drawer"
        onClick={() => setMobileOpen((prev) => !prev)}
        className="md:hidden flex size-10 items-center justify-center border border-[#b3cdf8] bg-white/80 text-foreground cursor-pointer"
      >
        <Icon icon={mobileOpen ? "lucide:x" : "lucide:menu"} className="size-5" />
      </button>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed inset-0 z-40 flex flex-col bg-gradient-to-b from-[#e4efff]/98 to-[#f4f8ff]/98 backdrop-blur-md px-6 pt-5 pb-10 text-foreground"
        >
          <div className="flex items-center justify-between">
            <BrandLogo className="w-32" />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="flex size-10 items-center justify-center border border-border cursor-pointer"
            >
              <Icon icon="lucide:x" className="size-5" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mt-10 flex flex-col gap-5 text-2xl font-light tracking-tight">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border pb-3 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="group mt-4 flex h-14 items-center justify-between border border-border bg-white px-5 text-sm font-medium text-foreground shadow-xs cursor-pointer"
            >
              <span>Work with Us</span>
              <LiquidGlassArrow direction="right" size="sm" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
