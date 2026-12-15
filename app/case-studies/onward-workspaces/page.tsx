import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { DashboardMock } from "@/components/case-study/DashboardMock";
import { LeadFlow } from "@/components/case-study/LeadFlow";
import { ReadingProgress } from "@/components/case-study/ReadingProgress";
import { StatsRow } from "@/components/case-study/StatsRow";
import { getCaseStudyStory } from "@/lib/case-study-pages";
import { CASE_STUDY_PAGES } from "@/lib/case-studies";
import { absoluteUrl, pageAlternates, PROVIDER } from "@/lib/seo";
import "@/components/case-study/case-study.css";

const SLUG = "onward-workspaces";

export function generateMetadata(): Metadata {
  const cs = getCaseStudyStory(SLUG)!;
  const path = `/case-studies/${cs.slug}`;
  return {
    title: `${cs.client} Case Study: ${cs.industry}`,
    description: cs.metaDescription,
    alternates: pageAlternates(path),
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "Comptech Enterprises",
      title: `${cs.client} Case Study | Comptech Enterprises`,
      description: cs.metaDescription,
      url: absoluteUrl(path),
      images: [{ url: "/images/logo.webp" }],
    },
  };
}

const H2 = "font-[family-name:var(--font-sora)] text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#1A1D23] sm:text-[32px]";

export default function OnwardWorkspacesCaseStudy() {
  const cs = getCaseStudyStory(SLUG)!;

  const path = `/case-studies/${cs.slug}`;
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
      <Breadcrumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: cs.client, href: path },
        ]}
      />

      <main className="bg-white text-[#1A1D23]">
        {/* 1. Hero */}
        <section className="cs-grid-bg relative overflow-hidden pt-[calc(var(--nav-height)+4rem)] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pb-24">
            <div>
              <span className="cs-rise inline-block rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#F2A7B0]">
                {cs.badge}
              </span>
              <h1
                className="cs-rise mt-5 font-[family-name:var(--font-sora)] text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[52px]"
                style={{ animationDelay: "0.1s" }}
              >
                {cs.title}
              </h1>
              <p className="cs-rise mt-6 max-w-xl text-lg leading-relaxed text-[#C9CCD3]" style={{ animationDelay: "0.2s" }}>
                {cs.summary}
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

            <div className="cs-rise" style={{ animationDelay: "0.35s" }}>
              <DashboardMock />
            </div>
          </div>
        </section>

        {/* 2. Snapshot */}
        <section className="border-b border-[#D8DDE5] bg-[#FDF8F9]" aria-label="Project snapshot">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-5 px-6 py-8 sm:grid-cols-3 lg:grid-cols-5 lg:px-8">
            {cs.snapshot.map((row) => (
              <div key={row.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">{row.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold leading-snug">
                  {row.value}
                  {row.sample && (
                    <span className="ml-1.5 align-middle rounded-full border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-amber-800">
                      Sample
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Results */}
        <section className="py-16 lg:py-20" aria-labelledby="results-title">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <RevealWrapper className="mb-10">
              <h2 id="results-title" className={H2}>
                What the project delivered
              </h2>
            </RevealWrapper>
            <StatsRow stats={cs.stats} />
          </div>
        </section>

        {/* 4. Story + sidebar */}
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:flex-row lg:items-start lg:gap-16 lg:px-8">
            <article className="min-w-0 flex-1 space-y-14">
              <RevealWrapper>
                <div className="border-t border-[#D8DDE5] pt-8">
                  <h2 className={H2}>The problem</h2>
                  <p className="mt-4 text-[17px] leading-[1.75] text-[#374151]">{cs.problem.body}</p>
                  <p className="mt-4 rounded-xl border-l-4 border-[#B91C1C] bg-[#FDF4F6] px-5 py-4 text-[15px] leading-relaxed text-[#4B1325]">
                    {cs.problem.costNote}
                  </p>
                </div>
              </RevealWrapper>

              <RevealWrapper>
                <div className="border-t border-[#D8DDE5] pt-8">
                  <h2 className={H2}>How we helped</h2>
                  <p className="mt-4 text-[17px] leading-[1.75] text-[#374151]">{cs.solution.intro}</p>
                  <ul className="mt-6 space-y-3">
                    {cs.solution.points.map((p, i) => (
                      <RevealWrapper key={p} delay={i * 90}>
                        <li className="flex gap-3 text-base leading-relaxed text-[#374151]">
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5C0F26] text-white">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{p}</span>
                        </li>
                      </RevealWrapper>
                    ))}
                  </ul>
                  <div className="mt-8 rounded-2xl bg-[#FDF8F9] p-5 sm:p-7">
                    <LeadFlow steps={cs.leadFlow} />
                  </div>
                </div>
              </RevealWrapper>

              <RevealWrapper>
                <div className="border-t border-[#D8DDE5] pt-8">
                  <h2 className={H2}>The outcome</h2>
                  <ul className="mt-5 space-y-3">
                    {cs.outcome.points.map((p) => (
                      <li key={p} className="flex gap-3 text-base leading-relaxed text-[#374151]">
                        <ArrowRight size={18} className="mt-1 shrink-0 text-[#B91C1C]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-base leading-relaxed text-[#374151]">
                    <strong className="text-[#1A1D23]">What&apos;s next:</strong> {cs.outcome.next}
                  </p>
                </div>
              </RevealWrapper>
            </article>

            <aside className="w-full shrink-0 space-y-5 lg:sticky lg:top-[calc(var(--nav-height)+1.5rem)] lg:w-[320px]">
              <div className="rounded-2xl bg-[#FDF8F9] p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">Tools used</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cs.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#D8DDE5] bg-white px-3 py-1.5 text-sm font-medium transition-colors hover:border-[#5C0F26] hover:text-[#5C0F26]"
                    >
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
                      key={r.href}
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
                <h3 className="font-[family-name:var(--font-sora)] text-lg font-semibold">Need a system like this?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C9CCD3]">
                  Tell us what your team tracks by hand today. We&apos;ll show you what we&apos;d build.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center rounded-full bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9F1818]"
                >
                  Discuss a similar project
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* 5. Client quote */}
        <section className="bg-[#FDF8F9] py-16 lg:py-20">
          <RevealWrapper>
            <figure className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 text-center">
              <Quote size={34} className="text-[#B91C1C]" aria-hidden="true" />
              <blockquote className="m-0 font-[family-name:var(--font-sora)] text-xl font-medium leading-[1.5] text-[#1A1D23] sm:text-2xl">
                &ldquo;{cs.quote.text}&rdquo;
              </blockquote>
              <figcaption className="text-sm text-[#5C6270]">
                {cs.quote.name}, {cs.quote.role}, {cs.client}
                {cs.quote.sample && (
                  <span className="ml-2 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-800">
                    Sample
                  </span>
                )}
              </figcaption>
            </figure>
          </RevealWrapper>
        </section>

        {/* 6. More case studies */}
        <section className="py-16 lg:py-20" id="more" aria-labelledby="more-title">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <RevealWrapper className="mb-8">
              <h2 id="more-title" className={H2}>
                More case studies
              </h2>
            </RevealWrapper>
            <div className="grid gap-5 md:grid-cols-3">
              {CASE_STUDY_PAGES.slice(0, 3).map((m, i) => (
                <RevealWrapper key={m.slug} delay={i * 100}>
                  <Link
                    href={`/case-studies/${m.slug}`}
                    className="group flex h-full flex-col gap-3 rounded-2xl border border-[#D8DDE5] p-6 transition-all hover:-translate-y-1 hover:border-[#5C0F26]/40 hover:shadow-[0_14px_34px_rgba(92,15,38,0.12)]"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">{m.tag} · {m.client}</span>
                    <h3 className="font-[family-name:var(--font-sora)] text-lg font-semibold leading-snug">{m.title}</h3>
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

        {/* 7. CTA */}
        <section className="cs-grid-bg relative overflow-hidden py-20 text-center text-white">
          <div className="cs-glow pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
          <RevealWrapper>
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 px-6">
              <h2 className="font-[family-name:var(--font-sora)] text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                Want a system like this for your business?
              </h2>
              <p className="text-lg leading-relaxed text-[#C9CCD3]">
                Tell us which process your team still runs on spreadsheets. In a free AI audit, we&apos;ll show you what we&apos;d build and how long it would take.
              </p>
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
