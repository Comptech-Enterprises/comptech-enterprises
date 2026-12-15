"use client";

import { Counter } from "@/components/ui/Counter";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import type { CaseStudyStat } from "@/lib/case-study-pages";

/** Headline results with count-up numbers. */
export function StatsRow({ stats }: { stats: CaseStudyStat[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {stats.map((s, i) => (
        <RevealWrapper key={s.label} delay={i * 110}>
          <div className="cs-stat relative h-full rounded-2xl border border-[#D8DDE5] bg-white p-7">
            <span className="absolute left-7 top-0 h-[3px] w-12 rounded-b bg-[#B91C1C]" />
            {s.sample && (
              <span className="absolute right-4 top-4 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                Sample
              </span>
            )}
            <div className="font-[family-name:var(--font-sora)] text-5xl font-semibold tracking-tight text-[#5C0F26]">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-sm font-semibold text-[#1A1D23]">{s.label}</div>
            <p className="mt-1 text-sm leading-relaxed text-[#5C6270]">{s.detail}</p>
          </div>
        </RevealWrapper>
      ))}
    </div>
  );
}
