import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { BrandLogo } from "./BrandLogo";
import { MobileWaveDrawer } from "./MobileWaveDrawer";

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

      <MobileWaveDrawer
        open={mobileOpen}
        links={NAV_LINKS}
        currentPath={currentPath}
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
        onOpenContact={onOpenContact}
      />
    </header>
  );
}
