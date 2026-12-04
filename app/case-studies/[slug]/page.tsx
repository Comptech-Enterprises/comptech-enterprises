import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CASE_STUDY_PAGES, getCaseStudy } from "@/lib/case-studies";
import { caseStudyTrail } from "@/lib/breadcrumbs";
import { pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Built at deploy time: every case study is static HTML.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDY_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study not found" };
  const title = `${cs.title}: ${cs.tag} Case Study`;
  return {
    title,
    description: cs.excerpt,
    alternates: pageAlternates(`/case-studies/${cs.slug}`),
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "Comptech Enterprises",
      title: `${title} | Comptech Enterprises`,
      description: cs.excerpt,
      images: [{ url: "/images/logo.webp" }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const others = CASE_STUDY_PAGES.filter((c) => c.slug !== cs.slug);

  return (
    <>
      <Navbar />
      <Breadcrumbs trail={caseStudyTrail(cs.slug, cs.title)} />
      <main>
        <PageHero badge={`${cs.tag} • Case Study`} title={cs.title} subtitle={`${cs.client}. ${cs.excerpt}`} />

        <section className="bg-white py-16" aria-labelledby="results-title">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <RevealWrapper>
              <SectionLabel>Results</SectionLabel>
              <h2 id="results-title" className="mt-3 font-display text-3xl font-extrabold text-gray-900">
                What the project delivered
              </h2>
              <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="font-display text-3xl font-extrabold text-red-500">{m.value}</dd>
                    <p className="mt-1 text-sm text-gray-500" aria-hidden="true">{m.label}</p>
                  </div>
                ))}
              </dl>
            </RevealWrapper>
          </div>
        </section>

        <section className="bg-gray-50 py-16" aria-labelledby="overview-title">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
            <div>
              <h2 id="overview-title" className="font-display text-2xl font-extrabold text-gray-900">
                Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600">{cs.summary}</p>
              <p className="mt-4 text-sm text-gray-500">
                Client: <span className="font-semibold text-gray-700">{cs.client}</span> &middot; Sector:{" "}
                <span className="font-semibold text-gray-700">{cs.tag}</span>
              </p>
            </div>
            <aside className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="font-display text-base font-extrabold text-gray-900">Technology</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cs.tags.map((t) => (
                  <li key={t} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {t}
                  </li>
                ))}
              </ul>
              <Link href={cs.service.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                {cs.service.label} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </section>

        <section className="bg-white py-16" aria-labelledby="more-title">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 id="more-title" className="font-display text-2xl font-extrabold text-gray-900">
              More case studies
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/case-studies/${o.slug}`}
                    className="flex h-full items-center justify-between gap-3 rounded-2xl border border-gray-200 p-4 transition-colors hover:border-blue-300"
                  >
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">{o.tag}</span>
                      <span className="block font-semibold text-gray-900">{o.title}</span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-blue-700" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact#quote" className="btn-accent btn btn-lg">
                Discuss a similar project <ArrowRight size={16} className="btn-arrow" />
              </Link>
              <Link href="/case-studies" className="btn-outline btn btn-lg">
                All case studies
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
