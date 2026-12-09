import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FAQSection } from "@/components/faq/FAQSection";
import { HOME_PROCESS } from "@/lib/homepage";
import { AI_SERVICE_PAGES, getAIServicePage } from "@/lib/ai-services";
import { pageAlternates, serviceJsonLd, SERVICE_COUNTRIES, absoluteUrl } from "@/lib/seo";

const BTN = {
  background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)",
  boxShadow: "0 10px 30px rgba(92, 15, 38, 0.25)",
};

export function aiServiceMetadata(slug: string): Metadata {
  const p = getAIServicePage(slug);
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: pageAlternates(`/${slug}`),
    openGraph: {
      title: `${p.metaTitle} | Comptech Enterprises`,
      description: p.metaDescription,
      siteName: "Comptech Enterprises",
      locale: "en_IN",
      images: [{ url: "/images/logo.webp" }],
    },
  };
}

export function AIServicePage({ slug }: { slug: string }) {
  const p = getAIServicePage(slug);
  const related = p.related.map((s) => getAIServicePage(s));
  const schema = serviceJsonLd({
    serviceType: p.name,
    areaServed: SERVICE_COUNTRIES,
    description: p.metaDescription,
    url: absoluteUrl(`/${slug}`),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <Breadcrumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "AI Solutions", href: "/ai-solutions" },
          { label: p.name, href: `/${slug}` },
        ]}
      />
      <PageHero
        light
        badge="AI Services"
        title={
          <>
            {p.h1Lead}{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #5C0F26, #E8435A)" }}>
              {p.h1Accent}
            </span>
          </>
        }
        subtitle={p.subtitle}
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold text-white shadow-xl transition-all duration-300 hover:scale-105"
              style={BTN}
            >
              Book a Free AI Audit <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-base font-semibold text-gray-700 transition-all duration-300 hover:border-gray-300 hover:bg-gray-50"
            >
              See What We&apos;ve Built
            </Link>
          </>
        }
      />

      <main>
        <section className="py-12 lg:py-16" aria-labelledby="build-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionLabel>What we build</SectionLabel>
            <h2 id="build-heading" className="font-display mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              What You Get with {p.name}
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {p.build.map((b) => (
                <li key={b.title} className="glass-card rounded-3xl border border-gray-100/90 bg-white/90 p-6">
                  <h3 className="font-display text-lg font-bold text-gray-900">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{b.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-8 lg:py-12" aria-labelledby="fit-heading">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <h2 id="fit-heading" className="font-display text-2xl font-extrabold text-gray-900">Where It Fits</h2>
              <ul className="mt-5 space-y-3">
                {p.fit.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                    <Check size={18} className="mt-0.5 shrink-0 text-[#5C0F26]" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-gray-900">What Affects the Cost</h2>
              <p className="mt-2 text-sm text-gray-500">After the free AI audit you get a written quote before any work begins.</p>
              <ul className="mt-5 space-y-3">
                {p.costFactors.map((c) => (
                  <li key={c} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                    <Check size={18} className="mt-0.5 shrink-0 text-[#5C0F26]" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-8 lg:py-12" aria-labelledby="process-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 id="process-heading" className="font-display text-2xl font-extrabold text-gray-900">{HOME_PROCESS.h2}</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-5">
              {HOME_PROCESS.steps.map((s, i) => (
                <li key={s.title} className="glass-card rounded-2xl border border-gray-100/90 bg-white/90 p-5">
                  <span className="text-xs font-bold text-[#5C0F26]">Step {i + 1}</span>
                  <h3 className="font-display mt-1 text-base font-bold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">{s.desc}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-gray-500">{HOME_PROCESS.footnote}</p>
          </div>
        </section>

        <section className="py-8 lg:py-12" aria-labelledby="related-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 id="related-heading" className="font-display text-xl font-extrabold text-gray-900">Related AI Services</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/${r.slug}`}
                    className="glass-card flex h-full items-center justify-between gap-3 rounded-2xl border border-gray-100/90 bg-white/90 p-5 text-sm font-semibold text-gray-900 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {r.name} <ArrowRight size={16} className="shrink-0 text-[#5C0F26]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="glass-mesh-page">
          <FAQSection items={p.faqs} />
        </div>
      </main>

      <Footer />
    </>
  );
}

export const AI_SERVICE_SLUGS = AI_SERVICE_PAGES.map((p) => p.slug);
