import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseStudyGrid } from "@/components/case-studies/CaseStudyGrid";
import { CASE_STUDIES } from "@/lib/case-studies";
import { pageAlternates } from "@/lib/seo";
import "@/components/case-study/case-study.css";

const TITLE = "AI Case Studies: Agents, Training and GEO | Comptech";
const DESCRIPTION = `See how Comptech built AI agents, software, AI training and GEO for ${CASE_STUDIES.length} clients in India, Germany, the UAE and the US, and the results each delivered.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: pageAlternates("/case-studies"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Comptech Enterprises",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/logo.webp" }],
  },
};

export default function CaseStudiesPage() {
  const items = CASE_STUDIES;
  const sectors = Array.from(new Set(items.map((c) => c.sector)));
  const tools = Array.from(new Set(items.flatMap((c) => c.tools))).slice(0, 12);
  // India, Germany, the UAE and the US.
  const countries = 4;

  return (
    <>
      <Navbar />
      <Breadcrumbs path="/case-studies" />
      <main>
        <CaseStudiesHero total={items.length} countries={countries} industries={sectors.length} sectors={sectors} tools={tools} />

        <section id="list" className="relative scroll-mt-24 bg-[#FDF8F9] py-16 lg:py-24" aria-label="All case studies">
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
                Tell us about the process or problem you want to fix. In a free AI audit, we&apos;ll show you what we&apos;d build and how long it would take.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#B91C1C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#9F1818]"
              >
                Book a Free AI Audit
              </Link>
            </div>
          </RevealWrapper>
        </section>
      </main>
      <Footer />
    </>
  );
}
