import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseStudyGrid } from "@/components/case-studies/CaseStudyGrid";
import { CASE_STUDY_PAGES } from "@/lib/case-studies";
import { CASE_STUDY_STORIES, storyToCard } from "@/lib/case-study-pages";
import { pageAlternates } from "@/lib/seo";
import "@/components/case-study/case-study.css";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real enterprise IT results — hospitals, universities, government, and corporations across India.",
  alternates: pageAlternates("/case-studies"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Comptech Enterprises",
    title: "Case Studies | Comptech Enterprises",
    description: "Real enterprise IT results — hospitals, universities, government, and corporations across India.",
    images: [{ url: "/images/logo.webp" }],
  },
};

export default function CaseStudiesPage() {
  const items = [...CASE_STUDY_STORIES.map(storyToCard), ...CASE_STUDY_PAGES];
  const sectors = Array.from(new Set(items.map((c) => c.tag)));
  const tools = Array.from(new Set(items.flatMap((c) => c.tags))).slice(0, 10);

  return (
    <>
      <Navbar transparent />
      <Breadcrumbs path="/case-studies" />
      <main>
        <CaseStudiesHero total={items.length} sectors={sectors} tools={tools} />

        <section className="cs-grid-bg relative py-16 lg:py-24" aria-label="All case studies">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <CaseStudyGrid items={items} />
          </div>
        </section>

        <section className="cs-grid-bg relative overflow-hidden border-t border-white/10 py-20 text-center text-white">
          <span className="cs-orb left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 bg-[#B91C1C]/30" aria-hidden="true" />
          <RevealWrapper>
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 px-6">
              <h2 className="font-[family-name:var(--font-sora)] text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                Want results like these?
              </h2>
              <p className="text-lg leading-relaxed text-[#C9CCD3]">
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
