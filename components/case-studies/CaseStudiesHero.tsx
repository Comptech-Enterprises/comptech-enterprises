import Link from "next/link";
import { Counter } from "@/components/ui/Counter";

interface Props {
  total: number;
  countries: number;
  industries: number;
  sectors: string[];
  tools: string[];
}

/** Dark grid hero: word-by-word headline, drifting glow orbs, count-up stats and a sector ticker. */
export function CaseStudiesHero({ total, countries, industries, sectors, tools }: Props) {
  const words = "AI Case Studies: What We Built and the Results It Delivered".split(" ");
  const ticker = [...sectors, ...tools];

  return (
    <section className="cs-grid-light relative overflow-hidden pt-[calc(var(--nav-height)+4.5rem)] text-[#1A1D23]">
      <span className="cs-orb -left-24 top-10 h-72 w-72 bg-[#B91C1C]/15" aria-hidden="true" />
      <span className="cs-orb -right-20 top-40 h-80 w-80 bg-[#F2A7B0]/40" style={{ animationDelay: "-5s" }} aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 pb-14 lg:px-8 lg:pb-20">
        <span className="cs-rise inline-block rounded-full border border-[#5C0F26]/25 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#5C0F26]">
          Case studies
        </span>

        <h1 className="mt-5 max-w-4xl font-[family-name:var(--font-sora)] text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[56px]">
          {words.map((w, i) => (
            <span key={w + i}>
              <span className="cs-word" style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
                <span className={i >= 3 ? "cs-shine-dark" : ""}>{w}</span>
              </span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>

        <p className="cs-rise mt-6 max-w-2xl text-lg leading-relaxed text-[#4B5563]" style={{ animationDelay: "0.8s" }}>
          {total} client projects across India, Germany, the UAE and the US, from AI agents and custom software to AI training and GEO.
        </p>

        <div className="cs-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.9s" }}>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-[#B91C1C] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#9F1818]"
          >
            Book a Free AI Audit
          </Link>
          <Link
            href="#list"
            className="inline-flex items-center rounded-full border border-[#5C0F26]/30 bg-white px-7 py-3.5 text-base font-semibold text-[#5C0F26] transition-colors hover:bg-[#5C0F26] hover:text-white"
          >
            Browse case studies
          </Link>
        </div>

        <dl className="cs-rise mt-10 grid max-w-xl grid-cols-3 gap-4" style={{ animationDelay: "1s" }}>
          {[
            { v: String(total), s: "", l: "Client projects" },
            { v: String(countries), s: "", l: "Countries" },
            { v: String(industries), s: "", l: "Industries" },
          ].map((x) => (
            <div key={x.l} className="rounded-2xl border border-[#D8DDE5] bg-white p-4 shadow-sm">
              <dd className="font-[family-name:var(--font-sora)] text-3xl font-semibold text-[#5C0F26]">
                <Counter value={x.v} suffix={x.s} duration={1600} />
              </dd>
              <dt className="mt-1 text-xs text-[#5C6270]">{x.l}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative border-t border-[#D8DDE5] bg-white/70 py-5">
        <div className="cs-marq-mask overflow-hidden" aria-hidden="true">
          <div className="cs-marq gap-3">
            {ticker.concat(ticker).map((t, i) => (
              <span key={t + i} className="shrink-0 rounded-full border border-[#D8DDE5] bg-white px-4 py-1.5 text-sm text-[#4B5563]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
