import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { ReadingProgress } from "@/components/case-study/ReadingProgress";
import { RichText } from "@/components/case-study/RichText";
import { StatsRow } from "@/components/case-study/StatsRow";
import { CASE_STUDIES, getCaseStudy, relatedCaseStudies } from "@/lib/case-studies";
import { CASE_ART } from "@/lib/case-study-art";
import { caseStudyTrail } from "@/lib/breadcrumbs";
import { absoluteUrl, pageAlternates, PROVIDER } from "@/lib/seo";
import "@/components/case-study/case-study.css";

type Props = { params: Promise<{ slug: string }> };

// Built at deploy time: every case study is static HTML.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case study not found" };
  const path = `/case-studies/${cs.slug}`;
  return {
    title: { absolute: cs.metaTitle },
    description: cs.metaDescription,
    alternates: pageAlternates(path),
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "Comptech Enterprises",
      title: cs.metaTitle,
      description: cs.metaDescription,
      url: absoluteUrl(path),
      images: [{ url: "/images/logo.webp" }],
    },
  };
}

const H2 = "font-[family-name:var(--font-sora)] text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#1A1D23] sm:text-[32px]";
const BODY = "text-[17px] leading-[1.75] text-[#374151]";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const path = `/case-studies/${cs.slug}`;
  const more = relatedCaseStudies(cs.slug);
  const art = CASE_ART[cs.slug];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.title,
    description: cs.metaDescription,
    dateModified: cs.lastModified,
    mainEntityOfPage: absoluteUrl(path),
    author: PROVIDER,
    publisher: PROVIDER,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <ReadingProgress />
      <Navbar transparent />
      <Breadcrumbs trail={caseStudyTrail(cs.slug, cs.client)} />

      <main className="bg-white text-[#1A1D23]">
        {/* Hero */}
        <section className="cs-grid-bg relative overflow-hidden pt-[calc(var(--nav-height)+4rem)] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pb-24">
            <div>
              <span className="cs-rise inline-block rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#F2A7B0]">
                {cs.eyebrow}
              </span>
              <h1
                className="cs-rise mt-5 font-[family-name:var(--font-sora)] text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[44px]"
                style={{ animationDelay: "0.1s" }}
              >
                {cs.title}
              </h1>
              <p className="cs-rise mt-6 max-w-xl text-lg leading-relaxed text-[#C9CCD3]" style={{ animationDelay: "0.2s" }}>
                {cs.lead}
              </p>
              <div className="cs-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.3s" }}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#9F1818]"
                >
                  Discuss a similar project
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#11080B]"
                >
                  All case studies
                </Link>
              </div>
            </div>

            {art && (
              <div className="cs-art cs-rise min-w-0" style={{ animationDelay: "0.35s" }} dangerouslySetInnerHTML={{ __html: art.hero.html }} />
            )}
          </div>
        </section>

        {/* Snapshot */}
        <section className="border-b border-[#D8DDE5] bg-[#FDF8F9]" aria-label="Project snapshot">
          <dl className="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-5 px-6 py-9 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
            {cs.snapshot.map((row) => (
              <div key={row.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">{row.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold leading-snug">
                  <RichText text={row.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Results */}
        <section className="py-16 lg:py-20" aria-labelledby="results-title">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <RevealWrapper className="mb-10">
              <h2 id="results-title" className={H2}>
                What the project delivered
              </h2>
            </RevealWrapper>
            <StatsRow stats={cs.results} />
          </div>
        </section>

        {/* Story + sidebar */}
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-8">
            <article className="min-w-0 flex-1 space-y-14">
              <RevealWrapper>
                <div className="border-t border-[#D8DDE5] pt-8">
                  <h2 className={H2}>The problem</h2>
                  <div className="mt-4 space-y-4">
                    {cs.problem.map((p) => (
                      <p key={p} className={BODY}>
                        <RichText text={p} />
                      </p>
                    ))}
                  </div>
                </div>
              </RevealWrapper>

              <RevealWrapper>
                <div className="border-t border-[#D8DDE5] pt-8">
                  <h2 className={H2}>How we helped</h2>
                  {cs.helped.intro.map((p) => (
                    <p key={p} className={`${BODY} mt-4`}>
                      <RichText text={p} />
                    </p>
                  ))}
                  <ul className="mt-6 space-y-3">
                    {cs.helped.steps.map((p, i) => (
                      <RevealWrapper key={p} delay={Math.min(i, 5) * 80}>
                        <li className="flex gap-3 text-base leading-relaxed text-[#374151]">
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5C0F26] text-white">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>
                            <RichText text={p} />
                          </span>
                        </li>
                      </RevealWrapper>
                    ))}
                  </ul>
                  {art && (
                    <figure className="mt-8" aria-label={art.figure.label}>
                      <div className="cs-art" dangerouslySetInnerHTML={{ __html: art.figure.html }} />
                      {art.figure.caption && <figcaption className="mt-2 text-sm text-[#5C6270]">{art.figure.caption}</figcaption>}
                    </figure>
                  )}
                </div>
              </RevealWrapper>

              <RevealWrapper>
                <div className="border-t border-[#D8DDE5] pt-8">
                  <h2 className={H2}>The outcome</h2>
                  <ul className="mt-6 space-y-3">
                    {cs.outcome.points.map((p) => (
                      <li key={p} className="flex gap-3 text-base leading-relaxed text-[#374151]">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5C0F26] text-white">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>
                            <RichText text={p} />
                          </span>
                      </li>
                    ))}
                  </ul>
                  {cs.outcome.next && (
                    <p className="mt-6 text-base leading-relaxed text-[#374151]">
                      <RichText text={cs.outcome.next} />
                    </p>
                  )}
                </div>
              </RevealWrapper>
            </article>

            <aside className="w-full shrink-0 space-y-5 lg:sticky lg:top-[calc(var(--nav-height)+1.5rem)] lg:w-[320px]">
              <div className="rounded-2xl bg-[#FDF8F9] p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">Tools used</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cs.tools.map((t) => (
                    <span key={t} className="rounded-full border border-[#D8DDE5] bg-white px-3 py-1.5 text-sm font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FDF8F9] p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">Related services</span>
                <div className="mt-3 flex flex-col gap-2.5">
                  {cs.related.map((r) => (
                    <Link
                      key={r.href + r.label}
                      href={r.href}
                      className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#5C0F26] hover:underline"
                    >
                      {r.label}
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="cs-grid-bg rounded-2xl p-6 text-white">
                <p className="font-[family-name:var(--font-sora)] text-lg font-semibold">{cs.asideCta.h}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#C9CCD3]">{cs.asideCta.p}</p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center rounded-full bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9F1818]"
                >
                  {cs.asideCta.btn}
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Client quote */}
        <section className="bg-[#FDF8F9] py-14 lg:py-16" aria-label="Client quote">
          <RevealWrapper>
            <figure className="mx-auto flex max-w-[900px] flex-col items-center gap-4 px-6 text-center">
              <svg aria-hidden="true" width="36" height="28" viewBox="0 0 36 28" fill="none" stroke="#B91C1C" strokeWidth="2.5">
                <path d="M14 4C8 6 4 11 4 17v7h10v-10H8c0-4 3-7 7-8M32 4c-6 2-10 7-10 13v7h10v-10h-6c0-4 3-7 7-8" />
              </svg>
              <blockquote className="font-[family-name:var(--font-sora)] text-xl font-medium leading-[1.5] text-[#1A1D23] sm:text-2xl">
                {cs.quote.text}
              </blockquote>
              <figcaption className="text-[15px] text-[#4B5563]">{cs.quote.by}</figcaption>
            </figure>
          </RevealWrapper>
        </section>

        {/* More case studies */}
        <section className="py-16 lg:py-20" id="more" aria-labelledby="more-title">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <RevealWrapper className="mb-8">
              <h2 id="more-title" className={H2}>
                More case studies
              </h2>
            </RevealWrapper>
            <div className="grid gap-5 md:grid-cols-3">
              {more.map((m, i) => (
                <RevealWrapper key={m.slug} delay={i * 100}>
                  <Link
                    href={`/case-studies/${m.slug}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-[#D8DDE5] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#5C0F26]/40 hover:shadow-[0_14px_34px_rgba(92,15,38,0.12)]"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">
                      {m.sector} · {m.location}
                    </span>
                    <h3 className="font-[family-name:var(--font-sora)] text-lg font-semibold leading-snug">
                      {m.client}: {m.cardTitle}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                      Read case study
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </RevealWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cs-grid-bg relative overflow-hidden py-20 text-center text-white">
          <div className="cs-glow pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
          <RevealWrapper>
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 px-6">
              <h2 className="font-[family-name:var(--font-sora)] text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                {cs.finalCta.h}
              </h2>
              <p className="text-lg leading-relaxed text-[#E0D3D7]">{cs.finalCta.p}</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-[#B91C1C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#9F1818]"
                >
                  Discuss a similar project
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#11080B]"
                >
                  All case studies
                </Link>
              </div>
            </div>
          </RevealWrapper>
        </section>
      </main>
      <Footer />
    </>
  );
}
