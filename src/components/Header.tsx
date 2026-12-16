import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { BrandLogo } from "./BrandLogo";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

const NAV_LINKS = [
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/#portfolio" },
  { label: "Associates", href: "/#associates" },
  { label: "Clients", href: "/clients" },
  { label: "Support", href: "/support" },
  { label: "FAQ", href: "/faq" },
];

interface HeaderProps {
  currentPath: string;
  onNavigate: (to: string) => void;
  onOpenContact: () => void;
}

export function Header({ currentPath, onNavigate, onOpenContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
      className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-[#001d7c] from-15% via-[#001d7c]/80 via-60% to-transparent px-6 md:px-7 pt-3.5 pb-6 text-foreground"
    >
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("/");
        }}
        aria-label="Synthlectual home"
        className="shrink-0"
      >
        <BrandLogo onDark className="w-28 md:w-36" />
      </a>

      <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-xs tracking-wide">
        {NAV_LINKS.map((link) => {
          const isActive =
            (link.href === "/about-us" &&
              (currentPath === "/about-us" || currentPath === "/about")) ||
            (link.href === "/#portfolio" &&
              (currentPath === "/services" || currentPath.startsWith("/services/"))) ||
            ((link.href === "/clients" || link.href === "/support" || link.href === "/faq") &&
              currentPath === link.href);
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              aria-current={isActive ? "page" : undefined}
              className={`transition-opacity ${
                isActive ? "opacity-100 underline underline-offset-4" : "opacity-85 hover:opacity-100"
              }`}
            >
              {link.label}
            </a>
          );
        })}
        <button
          type="button"
          onClick={onOpenContact}
          className={`border px-3.5 py-2 text-xs transition-colors cursor-pointer ${
            currentPath === "/contact" || currentPath === "/contact-us"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border/50 hover:bg-primary hover:border-primary"
          }`}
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
        className="md:hidden flex size-10 items-center justify-center border border-border/50 bg-background/60 backdrop-blur-sm text-foreground cursor-pointer"
      >
        <Icon icon={mobileOpen ? "lucide:x" : "lucide:menu"} className="size-5" />
      </button>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden fixed inset-0 z-40 flex flex-col bg-background/95 backdrop-blur-md px-6 pt-6 pb-10 text-foreground"
        >
          <div className="flex items-center justify-between">
            <BrandLogo onDark className="w-32" />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="flex size-10 items-center justify-center border border-border/50 text-foreground cursor-pointer"
            >
              <Icon icon="lucide:x" className="size-5" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mt-12 flex flex-col gap-5 text-2xl font-light tracking-tight">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate(link.href);
                }}
                className="border-b border-border/20 pb-3 hover:text-primary transition-colors"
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
              className="group mt-4 flex h-14 items-center justify-between bg-primary px-5 text-sm text-primary-foreground cursor-pointer"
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
