import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Car, Check, Factory, GraduationCap, Hotel, ShieldCheck, ShoppingBag } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  HOME_POSITIONING,
  HOME_SECURITY,
  HOME_PROCESS,
  HOME_CAPABILITIES,
  HOME_INDUSTRIES,
  HOME_WHY,
  HOME_IT,
  HOME_CASES,
} from "@/lib/homepage";

const H2 = "font-display font-extrabold text-gray-900 tracking-tight leading-tight";
const GRAD = "bg-clip-text text-transparent";
const GRAD_BG = { backgroundImage: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)" };

/** Section 3: centered heading, then the doc's three paragraphs as three plain columns. */
const POSITIONING_LABELS = ["The problem", "Where we start", "After go-live"];

export function PositioningSection() {
  return (
    <section className="relative py-12 lg:py-20" aria-labelledby="positioning-title">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="positioning-title" className={H2} style={{ fontSize: "clamp(1.9rem, 3.6vw, 3rem)" }}>
            Your AI Engineering and Development <span className={GRAD} style={GRAD_BG}>Partner</span>
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full" style={GRAD_BG} aria-hidden="true" />
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {HOME_POSITIONING.paragraphs.map((p, i) => (
            <li key={p} className="border-t-2 border-[#5C0F26]/20 pt-5">
              <span className="font-display text-5xl font-extrabold leading-none text-[#5C0F26]/20" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-gray-900">{POSITIONING_LABELS[i]}</h3>
              <p className="mt-2 text-base leading-relaxed text-gray-600">{p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Section 6 (cards): three case studies, each linking to its own page. */
export function CaseStudyCardsSection() {
  return (
    <section className="relative py-8 lg:py-12" aria-label="Case studies">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <SectionLabel>{HOME_CASES.label}</SectionLabel>
          <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26] hover:underline">
            See all case studies <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {HOME_CASES.cards.map((c) => (
            <li key={c.client} className="h-full">
              <Link
                href={HOME_CASES.href}
                className="glass-card group flex h-full flex-col rounded-3xl border border-gray-100/90 bg-white/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex w-fit rounded-full bg-[#FDF4F6] px-3 py-1 text-xs font-semibold text-[#5C0F26]">{c.tag}</span>
                  {HOME_CASES.isPlaceholder && (
                    <span className="inline-flex w-fit rounded-full border border-dashed border-gray-300 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gray-500">Sample</span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-gray-900">{c.client}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{c.problem} We built {c.built}</p>
                <p className="mt-4 rounded-xl bg-gray-50 p-3 text-sm font-semibold leading-snug text-[#5C0F26]">Result: {c.result}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                  See case studies <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Section 7: heading block on the left, the four points as a checklist on the right (no cards). */
export function DataSecuritySection() {
  return (
    <section className="relative py-10 lg:py-16" aria-labelledby="security-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-8">
        <div>
          <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg" style={GRAD_BG}>
            <ShieldCheck size={28} />
          </span>
          <SectionLabel className="mb-3">Data Security</SectionLabel>
          <h2 id="security-title" className={H2} style={{ fontSize: "clamp(1.9rem, 3.6vw, 3rem)" }}>
            Your Data Stays <span className={GRAD} style={GRAD_BG}>Under Your Control</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-gray-600 sm:text-lg">{HOME_SECURITY.intro}</p>
        </div>

        <ul className="divide-y divide-[#5C0F26]/10 border-y border-[#5C0F26]/10">
          {HOME_SECURITY.items.map((it) => (
            <li key={it.title} className="flex items-start gap-4 py-5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5C0F26] text-white">
                <Check size={16} strokeWidth={3} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-gray-900">{it.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600 sm:text-base">{it.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Section 8. */
export function ProcessSection() {
  return (
    <section className="relative py-10 lg:py-14" aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <SectionLabel className="mb-3">Process</SectionLabel>
          <h2 id="process-title" className={H2} style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.8rem)" }}>
            How We Build and <span className={GRAD} style={GRAD_BG}>Deploy AI Solutions</span>
          </h2>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {HOME_PROCESS.steps.map((s, i) => (
            <li key={s.title} className="glass-card relative rounded-3xl border border-gray-100/90 bg-white/85 p-6">
              <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold text-white" style={GRAD_BG}>
                {i + 1}
              </span>
              <h3 className="font-display text-base font-bold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm font-semibold text-[#5C0F26]">{HOME_PROCESS.footnote}</p>
      </div>
    </section>
  );
}

/** Section 9. */
export function CapabilitiesSection() {
  return (
    <section className="relative py-10 lg:py-14" aria-labelledby="capabilities-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <SectionLabel className="mb-3">Capabilities</SectionLabel>
          <h2 id="capabilities-title" className={H2} style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.8rem)" }}>
            Our AI <span className={GRAD} style={GRAD_BG}>Engineering Capabilities</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="glass-card rounded-3xl border border-gray-100/90 bg-white/85 p-6">
            <h3 className="font-display text-lg font-bold text-gray-900">What we build</h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{HOME_CAPABILITIES.build}</p>
          </div>

          <div className="glass-card rounded-3xl border border-gray-100/90 bg-white/85 p-6">
            <h3 className="font-display text-lg font-bold text-gray-900">Platforms we build on</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {HOME_CAPABILITIES.platforms.map((p) => (
                <li key={p.name} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-800">
                  {p.logo && <Image src={p.logo} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" unoptimized />}
                  {p.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-3xl border border-gray-100/90 bg-white/85 p-6">
            <h3 className="font-display text-lg font-bold text-gray-900">Business systems we connect to</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {HOME_CAPABILITIES.systems.map((s) => (
                <li key={s} className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-800">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const INDUSTRY_ICONS = { hotel: Hotel, education: GraduationCap, factory: Factory, retail: ShoppingBag, car: Car, briefcase: Briefcase } as const;

/** Section 10. */
export function IndustriesSection() {
  return (
    <section className="relative py-10 lg:py-14" aria-labelledby="industries-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <SectionLabel className="mb-3">Industries</SectionLabel>
          <h2 id="industries-title" className={H2} style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.8rem)" }}>
            AI Solutions for <span className={GRAD} style={GRAD_BG}>Your Industry</span>
          </h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_INDUSTRIES.items.map((it) => {
            const Icon = INDUSTRY_ICONS[it.icon as keyof typeof INDUSTRY_ICONS];
            return (
              <li key={it.name} className="glass-card flex gap-4 rounded-3xl border border-gray-100/90 bg-white/85 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF4F6] text-[#5C0F26]">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-gray-900">{it.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{it.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Section 11. */
export function WhyComptechSection() {
  return (
    <section className="relative py-10 lg:py-14" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <SectionLabel className="mb-3">Why Comptech</SectionLabel>
          <h2 id="why-title" className={H2} style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.8rem)" }}>
            Why Businesses <span className={GRAD} style={GRAD_BG}>Choose Comptech</span>
          </h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_WHY.items.map((it) => (
            <li key={it.title} className="glass-card rounded-3xl border border-gray-100/90 bg-white/85 p-6">
              <h3 className="font-display text-lg font-bold text-gray-900">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{it.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Section 12. */
export function ITInfraSection() {
  return (
    <section id="it-infrastructure" className="relative py-10 lg:py-14" aria-labelledby="it-title">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-[1.3fr_1fr] lg:gap-12 lg:px-8">
        <div>
          <SectionLabel className="mb-3">IT Infrastructure</SectionLabel>
          <h2 id="it-title" className={H2} style={{ fontSize: "clamp(1.85rem, 3.4vw, 2.8rem)" }}>
            Enterprise IT <span className={GRAD} style={GRAD_BG}>Infrastructure Solutions</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">{HOME_IT.body}</p>

          <div className="mt-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gray-400">{HOME_IT.partnersLabel}</p>
            <ul className="flex flex-wrap gap-2.5">
              {HOME_IT.partners.map((p) => (
                <li key={p.name} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-800">
                  {p.logo && <Image src={p.logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" unoptimized />}
                  {p.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)", boxShadow: "0 8px 24px rgba(92, 15, 38, 0.25)" }}
            >
              Explore IT Infrastructure Solutions <ArrowRight size={16} />
            </Link>
            <Link
              href="/hardware"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-3.5 text-sm font-semibold text-gray-700 transition-all duration-200 hover:border-gray-300 hover:bg-gray-50"
            >
              Enterprise Hardware <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-3xl border border-gray-100/90 bg-white/85 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5C0F26]">{HOME_IT.caseLabel}</p>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
            {HOME_IT.caseStats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-gray-50 p-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-xl font-extrabold text-gray-900 sm:text-2xl">{s.value}</dd>
                <p className="mt-1 text-xs text-gray-500" aria-hidden="true">{s.label}</p>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-gray-600">{HOME_IT.caseText}</p>
        </div>
      </div>
    </section>
  );
}
