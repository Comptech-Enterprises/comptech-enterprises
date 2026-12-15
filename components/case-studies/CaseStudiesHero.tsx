import { Counter } from "@/components/ui/Counter";

interface Props {
  total: number;
  sectors: string[];
  tools: string[];
}

/** Dark grid hero: word-by-word headline, drifting glow orbs, count-up stats and a sector ticker. */
export function CaseStudiesHero({ total, sectors, tools }: Props) {
  const words = "Real results for real enterprises".split(" ");
  const ticker = [...sectors, ...tools];

  return (
    <section className="cs-grid-bg relative overflow-hidden pt-[calc(var(--nav-height)+4.5rem)] text-white">
      <span className="cs-orb -left-24 top-10 h-72 w-72 bg-[#B91C1C]/30" aria-hidden="true" />
      <span className="cs-orb -right-20 top-40 h-80 w-80 bg-[#5C0F26]/50" style={{ animationDelay: "-5s" }} aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 pb-14 lg:px-8 lg:pb-20">
        <span className="cs-rise inline-block rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#F2A7B0]">
          Case studies
        </span>

        <h1 className="mt-5 max-w-4xl font-[family-name:var(--font-sora)] text-[38px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
          {words.map((w, i) => (
            <span
              key={w + i}
              className="cs-word mr-[0.28em]"
              style={{ animationDelay: `${0.1 + i * 0.09}s` }}
            >
              <span className={i >= 3 ? "cs-shine" : ""}>{w}</span>
            </span>
          ))}
        </h1>

        <p className="cs-rise mt-6 max-w-2xl text-lg leading-relaxed text-[#C9CCD3]" style={{ animationDelay: "0.8s" }}>
          How we solved IT and AI problems for hospitals, universities, government bodies and growing businesses across India.
        </p>

        <dl className="cs-rise mt-10 grid max-w-xl grid-cols-3 gap-4" style={{ animationDelay: "0.95s" }}>
          {[
            { v: String(total), s: "", l: "Case studies" },
            { v: String(sectors.length), s: "", l: "Sectors" },
            { v: "100", s: "+", l: "Live deployments" },
          ].map((x) => (
            <div key={x.l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
              <dd className="font-[family-name:var(--font-sora)] text-3xl font-semibold text-white">
                <Counter value={x.v} suffix={x.s} duration={1600} />
              </dd>
              <dt className="mt-1 text-xs text-[#9CA0A9]">{x.l}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative border-t border-white/10 py-5">
        <div className="cs-marq-mask overflow-hidden" aria-hidden="true">
          <div className="cs-marq gap-3">
            {ticker.concat(ticker).map((t, i) => (
              <span key={t + i} className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-[#C9CCD3]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
