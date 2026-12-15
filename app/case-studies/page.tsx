import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/sections/PageHero";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyGrid } from "@/components/case-studies/CaseStudyGrid";
import { CASE_STUDY_PAGES, FEATURED_CASE_STUDY } from "@/lib/case-studies";
import { pageAlternates } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CASE_STUDY_STORIES } from "@/lib/case-study-pages";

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
  return (
    <>
      <Navbar />
      <Breadcrumbs path="/case-studies" />
      <main>
        <PageHero
          badge="Case Studies"
          title="Real Results for Real Enterprises"
          subtitle="See how we've solved complex IT challenges for hospitals, universities, government bodies, and corporations across India."
        />

        {/* Featured Case Study */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <RevealWrapper>
              <div
                className="rounded-3xl p-10 lg:p-14 grid lg:grid-cols-2 gap-10 items-center"
                style={{ background: "linear-gradient(135deg, #001A57 0%, #003DA5 100%)" }}
              >
                {/* Left */}
                <div>
                  <span className="inline-block text-xs font-semibold bg-white/15 border border-white/25 text-white px-3 py-1 rounded-full mb-5">
                    Healthcare • Featured
                  </span>
                  <h2 className="font-display font-extrabold text-3xl lg:text-4xl text-white leading-tight mb-4">
                    Multi-hospital Server Consolidation
                  </h2>
                  <p className="text-white/70 text-base leading-relaxed mb-8">
                    Comptech consolidated 47 physical servers into 6 Dell PowerEdge nodes with VMware virtualization for a 3-hospital group — eliminating hardware sprawl, cutting costs by 60%, and achieving 99.98% uptime with zero-downtime migration in 3 weeks.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["Dell PowerEdge", "VMware vSphere", "Infrastructure"].map((t) => (
                      <span key={t} className="text-xs bg-white/15 text-white border border-white/20 px-3 py-1 rounded-full font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right */}
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: "60%", label: "Cost Reduction" },
                      { value: "99.98%", label: "Uptime SLA" },
                      { value: "3 Weeks", label: "Migration Time" },
                    ].map((m) => (
                      <div key={m.label} className="bg-white/10 rounded-2xl p-5 text-center border border-white/15">
                        <div className="font-display font-extrabold text-2xl text-white mb-1">{m.value}</div>
                        <div className="text-xs text-white/60">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/case-studies/${FEATURED_CASE_STUDY.slug}`}
                    className="btn bg-white text-blue-700 hover:bg-blue-50 btn-lg w-full font-semibold rounded-2xl"
                  >
                    View Full Case Study
                  </Link>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </section>

        {/* Full case study pages */}
        <section className="bg-white pt-16" aria-label="Featured case study">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {CASE_STUDY_STORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/case-studies/${c.slug}`}
                className="group flex flex-col gap-3 rounded-3xl border border-[#D8DDE5] bg-[#FDF8F9] p-7 transition-all hover:-translate-y-1 hover:border-[#5C0F26]/40 hover:shadow-[0_14px_34px_rgba(92,15,38,0.12)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C0F26]">New · {c.badge}</span>
                  <h3 className="mt-1 font-display font-bold text-xl text-gray-900">{c.title}</h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                  Read case study <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="bg-gray-50 py-24" aria-labelledby="grid-title">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <RevealWrapper className="mb-12">
              <SectionLabel>All Case Studies</SectionLabel>
              <h2 id="grid-title" className="font-display font-extrabold text-display-md text-gray-900">
                Project Highlights
              </h2>
            </RevealWrapper>

            <CaseStudyGrid items={CASE_STUDY_PAGES.filter((c) => c.slug !== FEATURED_CASE_STUDY.slug)} />
          </div>
        </section>

        {/* Testimonial pull-quote */}
        <section className="bg-blue-900 py-20">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <RevealWrapper>
              <svg className="w-10 h-10 text-blue-400 mx-auto mb-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl lg:text-2xl text-white font-display font-medium leading-relaxed mb-8">
                &ldquo;Comptech transformed our IT infrastructure. Their team deployed our entire server environment in under 3 weeks with zero downtime — exceptional execution and genuine expertise.&rdquo;
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center font-display font-extrabold text-white">
                  RM
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Rajesh Mehta</div>
                  <div className="text-sm text-blue-300">CTO, Apollo Hospitals Group</div>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </section>

        
      </main>
      <Footer />
    </>
  );
}
