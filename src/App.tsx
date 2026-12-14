import { useState } from "react";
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

export default function App() {
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  return (
    <div className="min-h-screen w-full text-foreground flex flex-col relative font-sans">
      {/* Global Light Blue Texture Canvas across the entire site */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 web-blue-texture" />

      <WavePreloader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <Header onOpenContact={() => setContactDialogOpen(true)} />

      <main id="main-content" className="relative z-10 flex flex-col">
        <HeroSection />
        <PortfolioSection />
        <MetricsSection />
        <AssociatesSection />
        <PartnersSection />
        <SupportSection />
        <NewsSection />
        <FaqSection />
        <ContactSection
          dialogOpen={contactDialogOpen}
          onOpenDialog={() => setContactDialogOpen(true)}
          onCloseDialog={() => setContactDialogOpen(false)}
        />
      </main>

      <div className="relative z-10">
        <FooterSection />
      </div>
    </div>
  );
}
