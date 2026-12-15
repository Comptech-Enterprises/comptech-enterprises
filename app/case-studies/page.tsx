import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseStudyGrid } from "@/components/case-studies/CaseStudyGrid";
import { CASE_CATEGORIES, CASE_STUDIES } from "@/lib/case-studies";
import { pageAlternates } from "@/lib/seo";
import "@/components/case-study/case-study.css";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Client work from Comptech Enterprises: AI agents and software, AI training, SEO and GEO, for businesses in India, the US, Germany and the UAE.",
  alternates: pageAlternates("/case-studies"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Comptech Enterprises",
    title: "Case Studies | Comptech Enterprises",
    description: "Client work from Comptech Enterprises: AI agents and software, AI training, SEO and GEO, for businesses in India, the US, Germany and the UAE.",
    images: [{ url: "/images/logo.webp" }],
  },
};

export default function CaseStudiesPage() {
  const items = CASE_STUDIES;
  const sectors = Array.from(new Set(items.map((c) => c.sector)));
  const tools = Array.from(new Set(items.flatMap((c) => c.tech))).slice(0, 12);
  const countries = new Set(items.map((c) => c.location.split(",").pop()!.split("(")[0].trim())).size;

  return (
    <>
      <Navbar />
      <Breadcrumbs path="/case-studies" />
      <main>
        <CaseStudiesHero total={items.length} countries={countries} areas={CASE_CATEGORIES.length} sectors={sectors} tools={tools} />

        <section className="relative bg-[#FDF8F9] py-16 lg:py-24" aria-label="All case studies">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <CaseStudyGrid items={items} />
          </div>
        </section>

        <section className="cs-grid-light relative overflow-hidden border-t border-[#D8DDE5] py-20 text-center text-[#1A1D23]">
          <span className="cs-orb left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 bg-[#F2A7B0]/40" aria-hidden="true" />
          <RevealWrapper>
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 px-6">
              <h2 className="font-[family-name:var(--font-sora)] text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                Want results like these?
              </h2>
              <p className="text-lg leading-relaxed text-[#4B5563]">
                Tell us what your team still does by hand. In a free AI audit, we&apos;ll show you what we&apos;d build.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#B91C1C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#9F1818]"
              >
                Book a free AI audit
              </Link>
            </div>
          </RevealWrapper>
        </section>
      </main>
      <Footer />
    </>
  );
}
