import Link from "next/link";
import { ArrowRight, Check, Globe2, MessageCircleQuestion } from "lucide-react";
import "@/components/case-study/case-study.css";
import { AnthropicLogo, GeminiLogo, OpenAILogo, PerplexityLogo } from "@/components/geo/AIEngineLogos";
import { HeroWires } from "@/components/home/HeroWires";
import { FreeAuditButton } from "@/components/ui/FreeAuditButton";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { COMPANY } from "@/lib/constants";
import {
  GEO_AUDIT_LABEL,
  GEO_CHOOSE,
  GEO_CTA,
  GEO_FIT,
  GEO_HERO,
  GEO_META,
  GEO_PLATFORMS,
  GEO_PROCESS,
  GEO_RESULTS,
  GEO_SERVICES,
  GEO_START,
  GEO_WHAT,
  GEO_WHY_MISSING,
  type Point,
} from "@/lib/geo";

const GRAD_BG = { backgroundImage: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)" };
const BTN = { ...GRAD_BG, boxShadow: "0 8px 24px rgba(92, 15, 38, 0.25)" };
const H2 = "font-display font-extrabold tracking-tight text-gray-900 text-3xl sm:text-4xl leading-tight";
const H3 = "font-display text-2xl font-extrabold tracking-tight text-gray-900";
const BODY = "text-base leading-relaxed text-gray-600";
const CARD = "h-full rounded-3xl border border-gray-100 bg-white/90 p-6 shadow-[0_4px_20px_rgba(92,15,38,0.05)]";
const SECTION = "scroll-mt-24 py-12 lg:py-16";
const WRAP = "mx-auto max-w-7xl px-6 lg:px-8";

const PLATFORM_LOGOS: Record<string, React.ComponentType<{ className?: string }>> = {
  chatgpt: OpenAILogo,
  google: GeminiLogo,
  perplexity: PerplexityLogo,
  claude: AnthropicLogo,
};

function AuditButton({ source }: { source: string }) {
  return (
    <FreeAuditButton
      source={source}
      auditName="AI Visibility Audit"
      description="Tell us a little about your business. We'll check where your brand appears in AI answers today and who gets named instead."
      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-transform duration-200 hover:scale-105"
      style={BTN}
    >
      {GEO_AUDIT_LABEL} <ArrowRight size={16} aria-hidden="true" />
    </FreeAuditButton>
  );
}

function Heading({ id, label, children, intro }: { id: string; label: string; children: React.ReactNode; intro?: string }) {
  return (
    <RevealWrapper className="mb-8 max-w-3xl">
      <SectionLabel>{label}</SectionLabel>
      <h2 id={id} className={`${H2} mt-3`}>
        {children}
      </h2>
      {intro && <p className={`${BODY} mt-4 sm:text-lg`}>{intro}</p>}
    </RevealWrapper>
  );
}

function CheckList({ items, className = "" }: { items: Point[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((p) => (
        <li key={p.lead} className="flex gap-3 text-[15px] leading-relaxed text-gray-600">
          <Check size={18} className="mt-1 shrink-0 text-[#5C0F26]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-gray-900">{p.lead}</strong> {p.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The /geo service page. The FAQ block is rendered by the route, between this and GEOClosingCTA. */
export function GEOServicePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ paddingTop: "calc(var(--nav-height) + 3.5rem)" }} aria-labelledby="geo-title">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-20 top-1/4 h-[460px] w-[460px] rounded-full opacity-20 blur-3xl" style={{ background: "#5C0F26" }} />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full opacity-15 blur-3xl" style={{ background: "#E8435A" }} />
        </div>
        <HeroWires />
        <div className="relative z-10 mx-auto max-w-5xl px-6 pb-12 text-center lg:px-8 lg:pb-16">
          <h1
            id="geo-title"
            className="cs-rise font-display font-extrabold leading-[1.08] tracking-tight text-gray-900"
            style={{ fontSize: "clamp(2.1rem, 5.2vw, 4.2rem)" }}
          >
            {GEO_HERO.h1Lead}{" "}
            <span className="bg-clip-text text-transparent" style={GRAD_BG}>
              {GEO_HERO.h1Accent}
            </span>
          </h1>
          <p className="cs-rise mt-4 text-sm text-gray-500" style={{ animationDelay: "0.05s" }}>
            Updated <time dateTime={GEO_META.updated.iso}>{GEO_META.updated.label}</time>
          </p>
          {GEO_HERO.paragraphs.map((p) => (
            <p key={p} className="cs-rise mx-auto mt-5 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg" style={{ animationDelay: "0.1s" }}>
              {p}
            </p>
          ))}
          <div className="cs-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: "0.2s" }}>
            <AuditButton source="GEO Page Hero - Free AI Visibility Audit" />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-300 hover:bg-white"
            >
              Talk to Our Team
            </Link>
          </div>
          <ul className="cs-rise mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500" style={{ animationDelay: "0.3s" }}>
            {GEO_HERO.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={15} className="text-[#5C0F26]" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <p className="cs-rise mx-auto mt-8 max-w-3xl rounded-3xl border border-[#5C0F26]/10 bg-white/80 p-5 text-[15px] leading-relaxed text-gray-600 sm:p-6" style={{ animationDelay: "0.4s" }}>
            <strong className="text-gray-900">Recent results:</strong> a Dubai real estate agent who had no online presence now gets{" "}
            <strong className="text-[#5C0F26]">25 inbound inquiries a month from SEO and GEO</strong>. A premium clothing brand gets{" "}
            <strong className="text-[#5C0F26]">5 new qualified leads a week</strong> from search and AI, with no ad spend.{" "}
            <a href="#results" className="font-semibold text-[#5C0F26] underline underline-offset-4">
              See the case studies
            </a>
          </p>
        </div>
      </section>

      {/* What is GEO */}
      <section className={SECTION} aria-labelledby="what-title">
        <div className={WRAP}>
          <Heading id="what-title" label="GEO explained">
            {GEO_WHAT.h2}
          </Heading>
          <RevealWrapper className="max-w-3xl space-y-4">
            {GEO_WHAT.paragraphs.map((p) => (
              <p key={p} className={BODY}>
                {p}
              </p>
            ))}
            <p className={BODY}>
              {GEO_WHAT.guideLead}{" "}
              <Link href={GEO_WHAT.guide.href} className="font-semibold text-[#5C0F26] underline underline-offset-4">
                {GEO_WHAT.guide.label}
              </Link>
            </p>
          </RevealWrapper>
          <RevealWrapper className="mt-10">
            <h3 id="compare-title" className={H3}>
              {GEO_WHAT.compareH3}
            </h3>
            <div className="mt-5 overflow-x-auto rounded-3xl border border-gray-200 bg-white" tabIndex={0} role="region" aria-labelledby="compare-title">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm leading-relaxed text-gray-600">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-900">
                    <td className="w-[16%] p-4" />
                    {GEO_WHAT.compareHead.map((h, i) => (
                      <th key={h} scope="col" className={`w-[28%] p-4 font-display font-bold ${i === 2 ? "bg-[#FDF4F6] text-[#5C0F26]" : ""}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {GEO_WHAT.compareRows.map(([name, ...cells]) => (
                    <tr key={name} className="border-b border-gray-100 align-top last:border-0">
                      <th scope="row" className="p-4 font-semibold text-gray-900">
                        {name}
                      </th>
                      {cells.map((c, i) => (
                        <td key={c} className={`p-4 ${i === 2 ? "bg-[#FDF4F6] text-gray-800" : ""}`}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`${BODY} mt-5 max-w-3xl`}>{GEO_WHAT.compareNote}</p>
          </RevealWrapper>
        </div>
      </section>

      {/* Why brands are missing */}
      <section className={SECTION} aria-labelledby="missing-title">
        <div className={WRAP}>
          <Heading id="missing-title" label="The problem" intro={GEO_WHY_MISSING.intro}>
            {GEO_WHY_MISSING.h2}
          </Heading>
          <RevealWrapper>
            <ul className="grid gap-3 sm:grid-cols-2">
              {GEO_WHY_MISSING.questions.map((q) => (
                <li key={q} className="flex items-center gap-3 rounded-2xl border border-[#5C0F26]/15 bg-white/90 px-5 py-4 text-[15px] font-medium text-gray-800">
                  <MessageCircleQuestion size={19} className="shrink-0 text-[#5C0F26]" aria-hidden="true" />“{q}”
                </li>
              ))}
            </ul>
            <p className={`${BODY} mt-8 max-w-3xl`}>{GEO_WHY_MISSING.reasonsIntro}</p>
            <ul className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {GEO_WHY_MISSING.reasons.map((r) => (
                <li key={r.lead} className="border-l-[3px] border-[#5C0F26] pl-5 text-[15px] leading-relaxed text-gray-600">
                  <strong className="block font-display text-base font-bold text-gray-900">{r.lead}</strong>
                  <span className="mt-1 block">{r.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-semibold text-gray-900">{GEO_WHY_MISSING.outro}</p>
          </RevealWrapper>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={SECTION} aria-labelledby="services-title">
        <div className={WRAP}>
          <Heading id="services-title" label="GEO services">
            {GEO_SERVICES.h2}
          </Heading>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {GEO_SERVICES.items.map((s, i) => (
              // Seven cards: a row of three, then two rows of two.
              <li key={s.title} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                <div className={CARD}>
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white" style={GRAD_BG} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Platforms */}
      <section className={SECTION} aria-labelledby="platforms-title">
        <div className={WRAP}>
          <Heading id="platforms-title" label="AI platforms" intro={GEO_PLATFORMS.intro}>
            {GEO_PLATFORMS.h2}
          </Heading>
          <RevealWrapper>
            <ul className="divide-y divide-gray-200/80 rounded-3xl border border-gray-200 bg-white/90 px-6">
              {GEO_PLATFORMS.items.map((p) => {
                const Logo = PLATFORM_LOGOS[p.id] ?? Globe2;
                return (
                  <li key={p.id} className="grid gap-2 py-5 md:grid-cols-[17rem_1fr] md:gap-8">
                    <span className="flex items-center gap-3 self-start font-display text-base font-bold text-gray-900">
                      <Logo className="h-5 w-5 shrink-0" aria-hidden="true" /> {p.lead}
                    </span>
                    <span className="text-[15px] leading-relaxed text-gray-600">{p.text}</span>
                  </li>
                );
              })}
            </ul>
          </RevealWrapper>
        </div>
      </section>

      {/* Process and metrics */}
      <section id="methodology" className={SECTION} aria-labelledby="process-title">
        <div className={WRAP}>
          <Heading id="process-title" label="Process">
            {GEO_PROCESS.h2}
          </Heading>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <RevealWrapper>
              <ol className="space-y-6">
                {GEO_PROCESS.steps.map((s, i) => (
                  <li key={s.lead} className="flex gap-4 text-[15px] leading-relaxed text-gray-600">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={GRAD_BG} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">
                      <strong className="font-semibold text-gray-900">{s.lead}</strong> {s.text}
                    </span>
                  </li>
                ))}
              </ol>
            </RevealWrapper>
            <RevealWrapper delay={100}>
              <h3 className={H3}>{GEO_PROCESS.measureH3}</h3>
              <p className={`${BODY} mt-2`}>{GEO_PROCESS.measureIntro}</p>
              <div className="mt-5 overflow-hidden rounded-3xl border border-gray-200 bg-white">
                <table className="w-full border-collapse text-left text-sm leading-relaxed text-gray-600">
                  <thead>
                    <tr className="border-b border-gray-200 bg-[#FDF4F6] text-[#5C0F26]">
                      <th scope="col" className="w-[38%] px-4 py-3 font-display font-bold">Metric</th>
                      <th scope="col" className="px-4 py-3 font-display font-bold">What it tells you</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GEO_PROCESS.metrics.map(([name, desc]) => (
                      <tr key={name} className="border-b border-gray-100 align-top last:border-0">
                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">{name}</th>
                        <td className="px-4 py-3">{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Case studies: the clients whose work included GEO */}
      <section id="results" className={SECTION} aria-labelledby="results-title">
        <div className={WRAP}>
          <Heading id="results-title" label="GEO case studies">
            {GEO_RESULTS.h2}
          </Heading>
          <div className="grid gap-5 lg:grid-cols-3">
            {GEO_RESULTS.items.map((r) => (
              <div key={r.href} className={`${CARD} flex flex-col sm:p-8`}>
                <p className="text-sm font-semibold text-gray-500">{r.client}</p>
                {/* Plain text on purpose: crawlers that run no scripts must see the real number. */}
                <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-[#5C0F26] sm:text-3xl">{r.number}</p>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-gray-600">{r.text}</p>
                <Link href={r.href} aria-label={`Read the case study: ${r.linkName}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26] hover:underline">
                  Read the case study <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <Link href="/case-studies" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#5C0F26] hover:underline">
            See all case studies <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <p className={`${BODY} mt-7 max-w-4xl`}>{GEO_RESULTS.note}</p>
        </div>
      </section>

      {/* Ways to start */}
      <section className={SECTION} aria-labelledby="start-title">
        <div className={WRAP}>
          <Heading id="start-title" label="Get started">
            {GEO_START.h2}
          </Heading>
          <ul className="grid gap-5 md:grid-cols-3">
            {GEO_START.items.map((s) => (
              <li key={s.lead} className="border-t-[3px] border-[#5C0F26] bg-white/80 p-6 shadow-sm">
                <strong className="font-display text-lg font-bold text-gray-900">{s.lead}</strong>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it is for, and how to choose */}
      <section className={SECTION} aria-labelledby="fit-title">
        <div className={WRAP}>
          <Heading id="fit-title" label="Is GEO right for you">
            {GEO_FIT.h2}
          </Heading>
          <RevealWrapper>
            <CheckList items={GEO_FIT.items} className="grid gap-x-10 gap-y-4 md:grid-cols-2" />
            <p className="mt-8 rounded-3xl border border-gray-200 bg-white/90 p-6 text-[15px] leading-relaxed text-gray-600">
              <strong className="font-semibold text-gray-900">{GEO_FIT.notFit.lead}</strong> {GEO_FIT.notFit.text}
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section className={SECTION} aria-labelledby="choose-title">
        <div className={WRAP}>
          <Heading id="choose-title" label="Buyer checklist" intro={GEO_CHOOSE.intro}>
            {GEO_CHOOSE.h2}
          </Heading>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <RevealWrapper>
              <CheckList items={GEO_CHOOSE.items} className="space-y-4" />
            </RevealWrapper>
            <RevealWrapper delay={100} className="rounded-3xl border border-[#5C0F26]/10 bg-[#FDF8F9] p-6 sm:p-8">
              <h3 className="font-display text-xl font-extrabold text-gray-900">{GEO_CHOOSE.whyH3}</h3>
              <CheckList items={GEO_CHOOSE.why} className="mt-5 space-y-4" />
            </RevealWrapper>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Closing call to action, rendered after the FAQ. */
export function GEOClosingCTA() {
  return (
    <section className="pb-16 pt-4 lg:pb-24" aria-labelledby="geo-cta-title">
      <div className={WRAP}>
        <RevealWrapper className="rounded-3xl border border-[#5C0F26]/10 bg-white/90 px-6 py-12 text-center sm:px-12">
          <h2 id="geo-cta-title" className={H2}>
            {GEO_CTA.h2}
          </h2>
          {GEO_CTA.paragraphs.map((p) => (
            <p key={p} className={`${BODY} mx-auto mt-4 max-w-3xl`}>
              {p}
            </p>
          ))}
          <div className="mt-8">
            <AuditButton source="GEO Page Closing CTA - Free AI Visibility Audit" />
          </div>
          <p className="mt-7 text-sm leading-relaxed text-gray-600">
            Call{" "}
            <a href={COMPANY.phoneHref} className="font-semibold text-[#5C0F26] hover:underline">
              {COMPANY.phone}
            </a>{" "}
            or{" "}
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5C0F26] hover:underline">
              WhatsApp us
            </a>{" "}
            · Email{" "}
            <a href={`mailto:${COMPANY.email}`} className="font-semibold text-[#5C0F26] hover:underline">
              {COMPANY.email}
            </a>
          </p>
          <p className="mt-2 text-sm text-gray-500">Office: {COMPANY.address}</p>
        </RevealWrapper>
      </div>
    </section>
  );
}
