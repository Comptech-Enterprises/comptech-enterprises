import Link from "next/link";
import { ArrowRight, Check, Cloud, Server, ShieldCheck } from "lucide-react";
import { HeroWires } from "@/components/home/HeroWires";
import "@/components/case-study/case-study.css";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AuditForm } from "@/components/ai-solutions/AuditForm";
import { getCaseStudy, type CaseStudy } from "@/lib/case-studies";
import {
  AIS_AGENTS,
  AIS_CTA,
  AIS_HERO,
  AIS_OUTCOMES,
  AIS_POSITIONING,
  AIS_PROCESS,
  AIS_RELATED,
  AIS_SECURITY,
  AIS_SERVICES,
  AIS_USE_CASES,
  AIS_WHY,
} from "@/lib/ai-solutions";

const GRAD_BG = { backgroundImage: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)" };
const BTN = { background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)", boxShadow: "0 8px 24px rgba(92, 15, 38, 0.25)" };
const H2 = "font-display font-extrabold tracking-tight text-gray-900 text-3xl sm:text-4xl leading-tight";
const CARD =
  "glass-card group rounded-3xl border border-gray-100/90 bg-white/90 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(92,15,38,0.12)]";
const DEPLOY_ICONS = [Cloud, ShieldCheck, Server];

function Heading({ id, label, children, intro }: { id: string; label?: string; children: React.ReactNode; intro?: string }) {
  return (
    <RevealWrapper className="mb-10 max-w-3xl">
      {label && <SectionLabel>{label}</SectionLabel>}
      <h2 id={id} className={`${H2} ${label ? "mt-3" : ""}`}>
        {children}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">{intro}</p>}
    </RevealWrapper>
  );
}

/** The /ai-solutions hub, sections 1 to 12 of the content doc (the FAQ block is rendered by the route). */
export function AISolutionsPage() {
  const caseStudies = AIS_OUTCOMES.caseSlugs.map((s) => getCaseStudy(s)).filter((c): c is CaseStudy => Boolean(c));

  return (
    <main>
      {/* 1. Hero */}
      <section className="relative overflow-hidden" style={{ paddingTop: "calc(var(--nav-height) + 3.5rem)" }} aria-label="Hero">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-20 top-1/4 h-[460px] w-[460px] rounded-full opacity-20 blur-3xl" style={{ background: "#5C0F26" }} />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full opacity-15 blur-3xl" style={{ background: "#E8435A" }} />
        </div>
        <HeroWires />
        <div className="relative z-10 mx-auto max-w-5xl px-6 pb-14 text-center lg:px-8 lg:pb-20">
          <p className="cs-rise text-base font-medium text-gray-600 sm:text-lg">{AIS_HERO.eyebrow}</p>
          <h1
            className="cs-rise mt-5 font-display font-extrabold leading-[1.08] tracking-tight text-gray-900"
            style={{ fontSize: "clamp(2.2rem, 5.4vw, 4.4rem)", animationDelay: "0.1s" }}
          >
            {AIS_HERO.h1Lead}{" "}
            <span className="bg-clip-text text-transparent" style={GRAD_BG}>
              {AIS_HERO.h1Accent}
            </span>
          </h1>
          <p className="cs-rise mx-auto mt-6 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg" style={{ animationDelay: "0.2s" }}>
            {AIS_HERO.intro}
          </p>
          <ul className="cs-rise mt-6 flex flex-wrap justify-center gap-2.5" style={{ animationDelay: "0.3s" }}>
            {AIS_HERO.points.map((p) => (
              <li key={p} className="rounded-full border border-[#5C0F26]/20 bg-white/70 px-4 py-2 text-sm font-medium text-[#5C0F26] backdrop-blur-sm">
                {p}
              </li>
            ))}
          </ul>
          <div className="cs-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: "0.4s" }}>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-200 hover:scale-105" style={BTN}>
              Book a Free AI Audit <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="#ai-services"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-white"
            >
              Explore AI Solutions
            </a>
          </div>
          <ul className="cs-rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500" style={{ animationDelay: "0.5s" }}>
            {AIS_HERO.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={15} className="text-[#5C0F26]" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Positioning */}
      <section className="py-12 lg:py-16" aria-labelledby="positioning-title">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:px-8">
          <RevealWrapper>
            <h2 id="positioning-title" className={H2}>
              {AIS_POSITIONING.h2}
            </h2>
            <div className="mt-5 h-1 w-16 rounded-full" style={GRAD_BG} aria-hidden="true" />
          </RevealWrapper>
          <RevealWrapper delay={120} className="space-y-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            {AIS_POSITIONING.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </RevealWrapper>
        </div>
      </section>

      {/* 3. Core services */}
      <section id="ai-services" className="scroll-mt-24 py-12 lg:py-16" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="services-title" label="AI Services" intro={AIS_SERVICES.intro}>
            {AIS_SERVICES.h2}
          </Heading>
          <div role="list" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AIS_SERVICES.items.map((s, i) => (
              <RevealWrapper key={s.title} delay={(i % 3) * 90} className="h-full">
                <div role="listitem" className="h-full">
                  <Link href={s.href} className={`${CARD} flex h-full flex-col`}>
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white" style={GRAD_BG}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-lg font-bold text-gray-900">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{s.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                      Learn more <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Use cases */}
      <section className="py-12 lg:py-16" aria-labelledby="usecases-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="usecases-title" label="Use cases" intro={AIS_USE_CASES.intro}>
            {AIS_USE_CASES.h2}
          </Heading>
          <div role="list" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AIS_USE_CASES.items.map((u, i) => (
              <RevealWrapper key={u.title} delay={(i % 3) * 90} className="h-full">
                <div role="listitem" className={`${CARD} h-full`}>
                  <h3 className="font-display text-lg font-bold text-gray-900">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{u.desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper className="mt-8">
            <Link href={AIS_USE_CASES.cta.href} className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-all hover:scale-105" style={BTN}>
              {AIS_USE_CASES.cta.label} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </RevealWrapper>
        </div>
      </section>

      {/* 5. Agents */}
      <section className="py-12 lg:py-16" aria-labelledby="agents-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="agents-title" label="AI Agents" intro={AIS_AGENTS.intro}>
            {AIS_AGENTS.h2}
          </Heading>
          <div role="list" className="grid gap-5 md:grid-cols-3">
            {AIS_AGENTS.items.map((a, i) => (
              <RevealWrapper key={a.title} delay={i * 110} className="h-full">
                <div role="listitem" className={`${CARD} flex h-full flex-col`}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-gray-900">{a.title}</h3>
                    {a.status && (
                      <span className="shrink-0 rounded-full border border-dashed border-[#5C0F26]/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#5C0F26]">
                        {a.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{a.desc}</p>
                  {a.features.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {a.features.map((f) => (
                        <li key={f} className="rounded-full bg-[#FDF4F6] px-3 py-1 text-xs font-medium text-[#5C0F26]">
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link href={a.cta.href} className="mt-5 inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#5C0F26] hover:underline">
                    {a.cta.label} <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                  </Link>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Security and infrastructure */}
      <section className="py-12 lg:py-16" aria-labelledby="security-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="security-title" label="Security and infrastructure" intro={AIS_SECURITY.intro}>
            {AIS_SECURITY.h2}
          </Heading>
          <RevealWrapper>
            <h3 className="font-display text-xl font-bold text-gray-900">{AIS_SECURITY.deploymentHeading}</h3>
            <p className="mt-1 text-sm text-gray-600">{AIS_SECURITY.deploymentIntro}</p>
          </RevealWrapper>
          <div role="list" className="mt-5 grid gap-5 md:grid-cols-3">
            {AIS_SECURITY.models.map((m, i) => {
              const Icon = DEPLOY_ICONS[i];
              return (
                <RevealWrapper key={m.name} delay={i * 100} className="h-full">
                  <div role="listitem" className={`${CARD} h-full`}>
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF4F6] text-[#5C0F26] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-base font-bold text-gray-900">{m.name}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{m.when}</p>
                  </div>
                </RevealWrapper>
              );
            })}
          </div>
          <RevealWrapper className="mt-8 rounded-3xl border border-[#5C0F26]/10 bg-[#FDF8F9] p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-gray-900">{AIS_SECURITY.controlsHeading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{AIS_SECURITY.controls}</p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">{AIS_SECURITY.note}</p>
            <Link href={AIS_SECURITY.cta.href} className="mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-all hover:scale-105" style={BTN}>
              {AIS_SECURITY.cta.label} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </RevealWrapper>
        </div>
      </section>

      {/* 7. Delivery process */}
      <section className="py-12 lg:py-16" aria-labelledby="process-title">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <Heading id="process-title" label="Delivery process" intro={AIS_PROCESS.intro}>
            {AIS_PROCESS.h2}
          </Heading>
          <div role="list" className="relative space-y-5 border-l-2 border-[#5C0F26]/15 pl-8 sm:pl-10">
            {AIS_PROCESS.steps.map((s, i) => (
              <RevealWrapper key={s.title} delay={i * 80} direction="left">
                <div role="listitem" className="relative">
                  <span
                    className="absolute -left-[calc(2rem+17px)] top-5 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white ring-4 ring-white sm:-left-[calc(2.5rem+17px)]"
                    style={GRAD_BG}
                  >
                    {i + 1}
                  </span>
                  <div className={CARD}>
                    <h3 className="font-display text-lg font-bold text-gray-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Outcomes and evidence */}
      <section className="py-12 lg:py-16" aria-labelledby="outcomes-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="outcomes-title" label="Business outcomes" intro={AIS_OUTCOMES.intro}>
            {AIS_OUTCOMES.h2}
          </Heading>
          <div role="list" className="grid gap-5 md:grid-cols-3">
            {AIS_OUTCOMES.items.map((o, i) => (
              <RevealWrapper key={o.title} delay={i * 100} className="h-full">
                <div role="listitem" className="h-full  border-t-[3px] border-[#5C0F26] bg-white/80 p-6 shadow-sm transition-shadow hover:shadow-md">
                  <h3 className="font-display text-lg font-bold text-gray-900">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{o.desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper className="mt-12 mb-5">
            <h3 className="font-display text-2xl font-extrabold text-gray-900">{AIS_OUTCOMES.caseHeading}</h3>
          </RevealWrapper>
          <div role="list" className="grid gap-5 md:grid-cols-3">
            {caseStudies.map((c, i) => (
              <RevealWrapper key={c.slug} delay={i * 100} className="h-full">
                <div role="listitem" className="h-full">
                  <Link href={`/case-studies/${c.slug}`} className={`${CARD} flex h-full flex-col`}>
                    <span className="mb-3 inline-flex w-fit rounded-full bg-[#FDF4F6] px-3 py-1 text-xs font-semibold text-[#5C0F26]">{c.sector}</span>
                    <h4 className="font-display text-lg font-bold text-gray-900">{c.client}</h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{c.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                      Read case study <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </RevealWrapper>
            ))}
          </div>
          <RevealWrapper className="mt-7">
            <Link href={AIS_OUTCOMES.caseCta.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C0F26] hover:underline">
              {AIS_OUTCOMES.caseCta.label} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </RevealWrapper>
        </div>
      </section>

      {/* 9. Why Comptech */}
      <section className="py-12 lg:py-16" aria-labelledby="why-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="why-title" label="Why Comptech">
            {AIS_WHY.h2}
          </Heading>
          <div role="list" className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {AIS_WHY.items.map((w, i) => (
              <RevealWrapper key={w.title} delay={(i % 2) * 100}>
                <div role="listitem" className="flex  gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5C0F26] text-white">
                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-gray-900">{w.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{w.desc}</p>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Related services */}
      <section className="py-12 lg:py-16" aria-labelledby="related-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading id="related-title" label="Related services" intro={AIS_RELATED.intro}>
            {AIS_RELATED.h2}
          </Heading>
          <div role="list" className="grid gap-5 md:grid-cols-2">
            {AIS_RELATED.items.map((r, i) => (
              <RevealWrapper key={r.title} delay={i * 110} className="h-full">
                <div role="listitem" className="h-full">
                  <Link href={r.cta.href} className={`${CARD} flex h-full flex-col`}>
                    <h3 className="font-display text-xl font-bold text-gray-900">{r.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{r.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                      {r.cta.label} <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/** 12. Closing call to action with the audit form (rendered after the FAQ). */
export function AISolutionsCTA() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24" aria-labelledby="cta-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-15 blur-3xl" style={{ background: "#E8435A" }} />
      </div>
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <RevealWrapper>
          <h2 id="cta-title" className={H2}>
            {AIS_CTA.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">{AIS_CTA.intro}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={AIS_CTA.secondary.href} className="inline-flex items-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:border-gray-300">
              {AIS_CTA.secondary.label}
            </Link>
          </div>
        </RevealWrapper>
        <RevealWrapper delay={120} className="mt-8">
          <AuditForm />
        </RevealWrapper>
      </div>
    </section>
  );
}
