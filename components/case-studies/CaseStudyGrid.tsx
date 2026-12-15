"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import type { CaseStudyPage } from "@/lib/case-studies";

/** "99.98%" -> count-up when it has at most one decimal, otherwise shown as is. */
function MetricValue({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return <>{value}</>;
  const [, prefix, num, suffix] = m;
  const clean = num.replace(/,/g, "");
  const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;
  if (decimals > 1) return <>{value}</>;
  return <Counter value={clean} prefix={prefix} suffix={suffix} duration={1400} />;
}

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Filter pills (sliding highlight) plus an animated grid of case study cards. Every card is a real link. */
export function CaseStudyGrid({ items }: { items: CaseStudyPage[] }) {
  const filters = ["All", ...Array.from(new Set(items.map((c) => c.tag)))];
  const [active, setActive] = useState("All");
  const shown = items.filter((c) => active === "All" || c.tag === active);

  return (
    <>
      <div className="mb-10 flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="Filter case studies">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`relative shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              active === f ? "text-white" : "text-[#4B5563] hover:text-[#5C0F26]"
            }`}
          >
            {active === f && (
              <motion.span
                layoutId="cs-filter-pill"
                className="absolute inset-0 rounded-full bg-[#5C0F26]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((cs, i) => (
            <motion.div
              key={cs.slug}
              layout
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <Link
                href={`/case-studies/${cs.slug}`}
                onMouseMove={spotlight}
                className="cs-card group flex h-full flex-col overflow-hidden rounded-3xl border border-[#D8DDE5] bg-white p-6 shadow-sm transition-all hover:border-[#5C0F26]/40 hover:shadow-[0_18px_40px_rgba(92,15,38,0.12)]"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#5C0F26]/20 bg-[#FDF4F6] px-3 py-1 text-xs font-semibold text-[#5C0F26]">
                    {cs.tag}
                  </span>
                  {cs.sample && (
                    <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-800">
                      Sample figures
                    </span>
                  )}
                </div>

                <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold leading-snug text-[#1A1D23]">{cs.title}</h3>
                <p className="mt-1 text-sm text-[#5C6270]">{cs.client}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">{cs.excerpt}</p>

                <div className="my-6 grid grid-cols-3 gap-2">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl border border-[#D8DDE5] bg-[#FDF8F9] p-3 text-center">
                      <div className="font-[family-name:var(--font-sora)] text-lg font-semibold leading-tight text-[#5C0F26]">
                        <MetricValue value={m.value} />
                      </div>
                      <div className="mt-1 text-[11px] leading-tight text-[#5C6270]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-5 flex flex-wrap gap-2">
                  {cs.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#D8DDE5] px-3 py-1 text-xs text-[#4B5563]">
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F26]">
                  Read case study
                  <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2" />
                </span>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
