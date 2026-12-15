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
            className="relative shrink-0 rounded-full px-5 py-2 text-sm font-medium text-[#C9CCD3] transition-colors hover:text-white"
          >
            {active === f && (
              <motion.span
                layoutId="cs-filter-pill"
                className="absolute inset-0 rounded-full bg-[#B91C1C]"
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
                className="cs-card group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1A0F12] p-6 transition-colors hover:border-[#F2A7B0]/40"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#F2A7B0]/30 bg-[#F2A7B0]/10 px-3 py-1 text-xs font-semibold text-[#F2A7B0]">
                    {cs.tag}
                  </span>
                  {cs.sample && (
                    <span className="rounded-full border border-amber-300/60 bg-amber-300/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-200">
                      Sample figures
                    </span>
                  )}
                </div>

                <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold leading-snug text-white">{cs.title}</h3>
                <p className="mt-1 text-sm text-[#9CA0A9]">{cs.client}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#C9CCD3]">{cs.excerpt}</p>

                <div className="my-6 grid grid-cols-3 gap-2">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
                      <div className="font-[family-name:var(--font-sora)] text-lg font-semibold leading-tight text-white">
                        <MetricValue value={m.value} />
                      </div>
                      <div className="mt-1 text-[11px] leading-tight text-[#9CA0A9]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-5 flex flex-wrap gap-2">
                  {cs.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#C9CCD3]">
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2A7B0]">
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
