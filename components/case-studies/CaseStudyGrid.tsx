"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CASE_CATEGORIES, type CaseStudy } from "@/lib/case-studies";

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Filter pills (sliding highlight) plus an animated grid of case study cards. Every card is a real link. */
export function CaseStudyGrid({ items }: { items: CaseStudy[] }) {
  const filters = ["All", ...CASE_CATEGORIES.filter((c) => items.some((i) => i.category === c))];
  const [active, setActive] = useState("All");
  const shown = items.filter((c) => active === "All" || c.category === active);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-[family-name:var(--font-sora)] text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#1A1D23] sm:text-[30px]">
          All case studies
        </h2>
        <p className="text-[15px] text-[#4B5563]" aria-live="polite">
          Showing {shown.length} of {items.length} case studies
        </p>
      </div>
      <div className="mb-10 flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="Filter case studies by service">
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
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#5C6270]">
                  {cs.sector} · {cs.location}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-sora)] text-xl font-semibold leading-snug text-[#1A1D23]">{cs.client}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">{cs.cardTitle}</p>
                <p className="mb-6 mt-4 font-[family-name:var(--font-sora)] text-lg font-semibold leading-snug text-[#5C0F26]">{cs.cardStat}</p>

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
