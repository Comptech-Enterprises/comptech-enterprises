import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FAQSection } from "@/components/faq/FAQSection";
import { GEOClosingCTA, GEOServicePage } from "@/components/geo/GEOServicePage";
import { GEO_FAQS } from "@/lib/faqs";
import { GEO_META } from "@/lib/geo";
import { absoluteUrl, pageAlternates, serviceJsonLd, SERVICE_COUNTRIES } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: GEO_META.title },
  description: GEO_META.description,
  alternates: pageAlternates(GEO_META.url),
  openGraph: {
    type: "website",
    title: GEO_META.title,
    description: GEO_META.description,
    url: absoluteUrl(GEO_META.url),
    siteName: "Comptech Enterprises",
    locale: "en_IN",
    images: [{ url: "/images/logo.webp" }],
  },
};

const serviceSchema = serviceJsonLd({
  serviceType: "Generative Engine Optimization (GEO)",
  areaServed: SERVICE_COUNTRIES,
  description: GEO_META.description,
  url: absoluteUrl(GEO_META.url),
});

export default function GEOPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Navbar />
      <Breadcrumbs path="/geo" />
      <div className="glass-mesh-page">
        <GEOServicePage />
        <FAQSection items={GEO_FAQS} />
        <GEOClosingCTA />
      </div>
      <Footer />
    </>
  );
}
