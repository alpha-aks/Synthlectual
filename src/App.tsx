import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { WavePreloader } from "./components/WavePreloader";
import { HeroSection } from "./components/HeroSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { MetricsSection } from "./components/MetricsSection";
import { AssociatesSection } from "./components/AssociatesSection";
import { PartnersSection } from "./components/PartnersSection";
import { SupportSection } from "./components/SupportSection";
import { NewsSection } from "./components/NewsSection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { FooterSection } from "./components/FooterSection";
import { ClientsPage } from "./pages/ClientsPage";
import { SupportPage } from "./pages/SupportPage";
import { FaqPage } from "./pages/FaqPage";
import { AboutUsPage } from "./pages/AboutUsPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ExecutedSiteDetailPage } from "./pages/ExecutedSiteDetailPage";
import { ContactPage } from "./pages/ContactPage";

function normalizePath(path: string) {
  const clean = path.replace(/\/+$/, "");
  return clean || "/";
}

export default function App() {
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const serviceOriginRef = useRef<{ url: string; path: string; scrollY: number } | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const onPopState = (event: PopStateEvent) => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      const savedY = typeof event.state?.scrollY === "number" ? event.state.scrollY : null;
      if (savedY !== null) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: savedY, behavior: "instant" });
          });
        });
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split("#");
    const targetPath = normalizePath(rawPath || "/");
    const url = hash ? `${targetPath}#${hash}` : targetPath;
    const fromPath = normalizePath(window.location.pathname);
    const currentY = window.scrollY;

    // Remember exact origin coordinates when entering /services/* or /executed-sites/* from another page
    const isDetailTarget = (p: string) =>
      p === "/services" ||
      p.startsWith("/services/") ||
      p === "/executed-sites" ||
      p.startsWith("/executed-sites/");
    const enteringDetail = isDetailTarget(targetPath);
    const fromDetail = isDetailTarget(fromPath);
    if (enteringDetail && !fromDetail) {
      serviceOriginRef.current = {
        url: `${fromPath}${window.location.hash}`,
        path: fromPath,
        scrollY: currentY,
      };
    } else if (!enteringDetail) {
      serviceOriginRef.current = null;
    }

    if (window.location.pathname !== targetPath || window.location.hash !== (hash ? `#${hash}` : "")) {
      window.history.replaceState({ ...(window.history.state ?? {}), scrollY: currentY }, "");
      window.history.pushState({ scrollY: 0 }, "", url);
    }
    setCurrentPath(targetPath);

    if (hash) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const goBackFromDetail = useCallback(
    (fallbackHash: string) => {
      const origin = serviceOriginRef.current;
      serviceOriginRef.current = null;

      if (origin) {
        window.history.pushState({ scrollY: origin.scrollY }, "", origin.url);
        setCurrentPath(origin.path);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: origin.scrollY, behavior: "instant" });
          });
        });
        return;
      }

      navigate(`/${fallbackHash}`);
    },
    [navigate]
  );

  const isClientsRoute = currentPath === "/clients";
  const isSupportRoute = currentPath === "/support";
  const isFaqRoute = currentPath === "/faq";
  const isAboutRoute = currentPath === "/about-us" || currentPath === "/about";
  const isContactRoute = currentPath === "/contact" || currentPath === "/contact-us";
  const isServiceRoute =
    currentPath === "/services" || currentPath.startsWith("/services/");
  const activeServiceId = currentPath.startsWith("/services/")
    ? currentPath.slice("/services/".length)
    : "quality-regulatory";
  const isExecutedSiteRoute =
    currentPath === "/executed-sites" || currentPath.startsWith("/executed-sites/");
  const activeSiteId = currentPath.startsWith("/executed-sites/")
    ? currentPath.slice("/executed-sites/".length)
    : "clean-room";

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative font-sans">
      <WavePreloader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenContact={() => navigate("/contact")}
      />

      <main id="main-content" className="flex flex-col">
        {isClientsRoute ? (
          <>
            <ClientsPage
              onNavigate={navigate}
              onOpenContact={() => setContactDialogOpen(true)}
            />
            <ContactSection
              hideBanner
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        ) : isSupportRoute ? (
          <>
            <SupportPage
              onNavigate={navigate}
              onOpenContact={() => setContactDialogOpen(true)}
            />
            <ContactSection
              hideBanner
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        ) : isFaqRoute ? (
          <>
            <FaqPage
              onNavigate={navigate}
              onOpenContact={() => setContactDialogOpen(true)}
            />
            <ContactSection
              hideBanner
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        ) : isAboutRoute ? (
          <>
            <AboutUsPage
              onNavigate={navigate}
              onOpenContact={() => setContactDialogOpen(true)}
            />
            <ContactSection
              hideBanner
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        ) : isContactRoute ? (
          <ContactPage onNavigate={navigate} />
        ) : isServiceRoute ? (
          <>
            <ServiceDetailPage
              serviceId={activeServiceId}
              onBack={() => goBackFromDetail("#portfolio")}
              onNavigate={navigate}
              onOpenContact={() => setContactDialogOpen(true)}
            />
            <ContactSection
              hideBanner
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        ) : isExecutedSiteRoute ? (
          <>
            <ExecutedSiteDetailPage
              siteId={activeSiteId}
              onBack={() => goBackFromDetail("#news")}
              onNavigate={navigate}
              onOpenContact={() => setContactDialogOpen(true)}
            />
            <ContactSection
              hideBanner
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        ) : (
          <>
            <HeroSection />
            <PortfolioSection onNavigate={navigate} />
            <MetricsSection />
            <AssociatesSection />
            <PartnersSection onNavigate={navigate} />
            <SupportSection onNavigate={navigate} />
            <NewsSection onNavigate={navigate} />
            <FaqSection onNavigate={navigate} />
            <ContactSection
              dialogOpen={contactDialogOpen}
              onOpenDialog={() => setContactDialogOpen(true)}
              onCloseDialog={() => setContactDialogOpen(false)}
            />
          </>
        )}
      </main>

      <FooterSection onNavigate={navigate} />
    </div>
  );
}
