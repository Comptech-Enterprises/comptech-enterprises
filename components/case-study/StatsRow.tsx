"use client";

import { Counter } from "@/components/ui/Counter";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import type { CaseHighlight } from "@/lib/case-studies";

/** "3" counts up, "100%" counts up with a suffix, "Real-time" is shown as is. */
function Value({ value }: { value: string }) {
  const m = value.match(/^(\d+)(%?)$/);
  if (!m) return <>{value}</>;
  return <Counter value={m[1]} suffix={m[2]} />;
}

/** Headline facts with count-up numbers. */
export function StatsRow({ stats }: { stats: readonly CaseHighlight[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {stats.map((s, i) => (
        <RevealWrapper key={s.label} delay={i * 110}>
          <div className="cs-stat relative h-full rounded-2xl border border-[#D8DDE5] bg-white p-7">
            <span className="absolute left-7 top-0 h-[3px] w-12 rounded-b bg-[#B91C1C]" />
            <div className="font-[family-name:var(--font-sora)] text-4xl font-semibold tracking-tight text-[#5C0F26] sm:text-5xl">
              <Value value={s.value} />
            </div>
            <div className="mt-3 text-sm font-semibold text-[#1A1D23]">{s.label}</div>
            <p className="mt-1 text-sm leading-relaxed text-[#5C6270]">{s.detail}</p>
          </div>
        </RevealWrapper>
      ))}
    </div>
  );
}
