import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AISolutionsCTA, AISolutionsPage } from "@/components/ai-solutions/AISolutionsPage";
import { FAQSection } from "@/components/faq/FAQSection";
import { AIS_FAQS, AI_SOLUTIONS_META } from "@/lib/ai-solutions";
import { absoluteUrl, pageAlternates, serviceJsonLd, SERVICE_COUNTRIES, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: AI_SOLUTIONS_META.title,
  description: AI_SOLUTIONS_META.description,
  alternates: pageAlternates(AI_SOLUTIONS_META.url),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Comptech Enterprises",
    title: `${AI_SOLUTIONS_META.title} | Comptech Enterprises`,
    description: AI_SOLUTIONS_META.description,
    url: absoluteUrl(AI_SOLUTIONS_META.url),
    images: [{ url: "/images/og-home.png", width: 1200, height: 630, alt: "Comptech Enterprises: enterprise AI solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${AI_SOLUTIONS_META.title} | Comptech Enterprises`,
    description: AI_SOLUTIONS_META.description,
    images: ["/images/og-home.png"],
  },
};

const ORG = { "@id": `${SITE_URL}/#organization` };

const pageJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(AI_SOLUTIONS_META.url)}#webpage`,
    url: absoluteUrl(AI_SOLUTIONS_META.url),
    name: AI_SOLUTIONS_META.title,
    description: AI_SOLUTIONS_META.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: ORG,
    inLanguage: "en-IN",
  },
  {
    ...serviceJsonLd({
      serviceType: "Enterprise AI solutions",
      areaServed: SERVICE_COUNTRIES,
      description: AI_SOLUTIONS_META.description,
      url: absoluteUrl(AI_SOLUTIONS_META.url),
    }),
    name: "Enterprise AI Solutions",
    provider: ORG,
  },
];

export default function AISolutionsRoute() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <Navbar />
      <Breadcrumbs path="/ai-solutions" />
      <AISolutionsPage />
      <div className="glass-mesh-page">
        {/* FAQ rich results are discontinued, so the questions stay visible but carry no FAQPage markup. */}
        <FAQSection
          items={AIS_FAQS}
          schema={false}
          intro="Practical answers for businesses planning an AI implementation."
        />
        <AISolutionsCTA />
      </div>
      <Footer />
    </>
  );
}
