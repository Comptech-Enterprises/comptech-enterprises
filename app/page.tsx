import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { AISection } from "@/components/home/AISection";
import { HomeAIAgentsSection } from "@/components/home/HomeAIAgentsSection";
import { ClientLogos } from "@/components/home/ClientLogos";
import { WhatWeDelivered } from "@/components/home/PartnersStrip";
import {
  PositioningSection,
  DataSecuritySection,
  ProcessSection,
  CapabilitiesSection,
  IndustriesSection,
  WhyComptechSection,
  ITInfraSection,
  CaseStudyCardsSection,
} from "@/components/home/HomeSections";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { FAQSection } from "@/components/faq/FAQSection";
import { HOME_PAGE_FAQS, HOME_FAQ_INTRO } from "@/lib/homepage";
import { PageThread } from "@/components/ui/PageThread";
import { pageAlternates } from "@/lib/seo";

const TITLE = "AI Development Company & Enterprise AI Solutions | Comptech";
const DESCRIPTION =
  "Comptech builds custom AI agents, AI software and workflow automation for enterprises, and trains teams to use them. Enterprise IT partner since 1996.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: pageAlternates("/"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Comptech Enterprises",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/og-home.png", width: 1200, height: 630, alt: "Comptech Enterprises: AI Development Company for Modern Enterprises" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og-home.png"] },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="glass-mesh-page">
        {/* 1. Hero (static) */}
        <Hero />

        {/* 2. Client logos */}
        <ClientLogos />

        {/* 3. Positioning */}
        <PositioningSection />

        {/* 4. Services */}
        <AISection />

        {/* 5. AI agents */}
        <HomeAIAgentsSection />

        {/* 6. Results: stats + client quotes */}
        <WhatWeDelivered />
        <CaseStudyCardsSection />
        <div className="relative">
          <PageThread />
          <Testimonials />
        </div>

        {/* 7. Data security */}
        <DataSecuritySection />

        {/* 8. Process */}
        <ProcessSection />

        {/* 9. Capabilities and platforms */}
        <CapabilitiesSection />

        {/* 10. Industries */}
        <IndustriesSection />

        {/* 11. Why Comptech */}
        <WhyComptechSection />

        {/* 12. IT infrastructure */}
        <ITInfraSection />

        {/* FAQs, then the closing call to action */}
        <FAQSection items={HOME_PAGE_FAQS} intro={HOME_FAQ_INTRO} />

        {/* 13. Closing call to action */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
