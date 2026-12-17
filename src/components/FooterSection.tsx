import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { COMPANY_INFO } from "../data/synthlectualData";
import { BrandLogo } from "./BrandLogo";

interface FooterSectionProps {
  onNavigate?: (to: string) => void;
}

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [cookieDialogOpen, setCookieDialogOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => {
    try {
      return localStorage.getItem("synthlectual_cookie_analytics") === "true";
    } catch {
      return false;
    }
  });
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (cookieDialogOpen && !dialog.open) dialog.showModal();
    else if (!cookieDialogOpen && dialog.open) dialog.close();
  }, [cookieDialogOpen]);

  const handleSaveCookies = () => {
    try {
      localStorage.setItem("synthlectual_cookie_analytics", String(analyticsEnabled));
    } catch {
      // Ignore storage errors
    }
    setCookieDialogOpen(false);
  };

  return (
    <>
      <footer
        id="footer"
        className="flex min-h-[580px] flex-col bg-accent site-light-texture px-6 pt-12 pb-8 text-foreground"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-8">
          <div className="sm:col-span-2 md:col-span-3">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("/");
                }
              }}
              aria-label="Synthlectual home"
              className="inline-block"
            >
              <BrandLogo onDark className="w-40 md:w-44" />
            </a>
          </div>

          <nav aria-label="Explore" className="flex flex-col gap-1 text-xs leading-4">
            <p className="mb-3 text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
              Explore
            </p>
            {[
              { label: "About", href: "/about-us" },
              { label: "Services", href: "/#portfolio" },
              { label: "Associates", href: "/#associates" },
              { label: "Clients", href: "/clients" },
              { label: "Support AI", href: "/support" },
              { label: "Executed Sites", href: "/#news" },
              { label: "FAQ", href: "/faq" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(item.href);
                  }
                }}
                className="hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <nav aria-label="Offices" className="flex flex-col gap-1.5 text-xs leading-4 min-w-0">
            <p className="mb-2 text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
              Offices
            </p>
            <p className="font-medium text-foreground">Pune Office</p>
            <p className="text-foreground/80">Dhayari Phata, Sinhgad Rd, Pune 411041</p>
            <p className="mt-2 font-medium text-foreground">Thane Office</p>
            <p className="text-foreground/80">Lokpuram, Thane (W) 400610</p>
          </nav>

          <div className="flex flex-col gap-1.5 text-xs leading-4 min-w-0">
            <p className="mb-2 text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
              Contact
            </p>
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline break-all">
              {COMPANY_INFO.email}
            </a>
            <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`} className="hover:underline">
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-6 gap-8">
          <div className="md:col-span-3">
            <p className="max-w-[360px] text-xs leading-[17px]">
              Synthlectual Laboratories is a legally registered Indian MSME providing integrated
              professional consulting under one roof—spanning Chemistry &amp; Technology, Quality
              Management &amp; Audits, Environmental Consulting, Statutory Compliance, Safety, and
              Engineering Design.
            </p>
          </div>

          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="mb-2 text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                Registration
              </p>
              <p className="text-xs leading-[17px] font-mono">
                GST: 27ABQPK5020K1ZG
                <br />
                UDYAM: UDYAM-MH-26-0826414
              </p>
            </div>
            <div>
              <p className="mb-2 text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                Certificates
              </p>
              <p className="text-xs leading-[17px] font-mono">
                Enrolment: 99495013730P
                <br />
                Receipt: 2531000319616634
              </p>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-12 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© 2026 Synthlectual Laboratories.</span>
            <span>All rights reserved.</span>
          </div>
          <button
            type="button"
            onClick={() => setCookieDialogOpen(true)}
            className="text-left text-foreground hover:underline cursor-pointer"
          >
            Manage cookies
          </button>
        </div>
      </footer>

      {/* Cookie Preferences Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setCookieDialogOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setCookieDialogOpen(false);
        }}
        aria-labelledby="cookie-dialog-title"
        className="m-auto w-[min(92vw,460px)] rounded-sm border border-border/35 bg-background p-6 text-foreground shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="cookie-dialog-title" className="font-heading text-xl font-normal">
            Cookie Preferences
          </h3>
          <button
            type="button"
            onClick={() => setCookieDialogOpen(false)}
            aria-label="Close cookie preferences"
            className="flex size-8 items-center justify-center border border-border/30 hover:bg-secondary cursor-pointer"
          >
            <Icon icon="lucide:x" className="size-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Manage your privacy preferences for Synthlectual Laboratories. Essential cookies remain
          active to ensure site functionality.
        </p>

        <div className="mt-5 space-y-3 text-xs">
          <div className="flex items-center justify-between border border-border/20 bg-secondary/50 p-3">
            <div>
              <p className="font-medium">Strictly Necessary</p>
              <p className="text-[11px] text-muted-foreground">Always active</p>
            </div>
            <span className="font-mono text-[10px] uppercase text-primary">Enabled</span>
          </div>

          <label className="flex items-center justify-between border border-border/20 bg-secondary/50 p-3 cursor-pointer">
            <div>
              <p className="font-medium">Analytics</p>
              <p className="text-[11px] text-muted-foreground">Help us improve consulting resources</p>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="size-4 accent-primary"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setCookieDialogOpen(false)}
            className="border border-border/35 px-4 py-2 text-xs hover:bg-secondary cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveCookies}
            className="bg-primary px-4 py-2 text-xs text-primary-foreground cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </dialog>
    </>
  );
}
