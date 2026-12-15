"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudyPage } from "@/lib/case-studies";

/** Filter tabs plus the grid of case study cards. Every card is a real link and is in the server HTML. */
export function CaseStudyGrid({ items }: { items: CaseStudyPage[] }) {
  const filters = ["All", ...Array.from(new Set(items.map((c) => c.tag)))];
  const [active, setActive] = useState("All");

  return (
    <>
      <div className="mb-10 flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="Filter case studies">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              active === f ? "bg-blue-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((cs) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className={`card-lift h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white ${
              active !== "All" && cs.tag !== active ? "hidden" : "flex"
            }`}
          >
            <div className="p-6" style={{ background: "linear-gradient(135deg, #001A57 0%, #003DA5 100%)" }}>
              <span className="mb-3 inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                {cs.tag}
              </span>
              {cs.sample && (
                <span className="mb-3 ml-2 inline-block rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-800">
                  Sample figures
                </span>
              )}
              <h3 className="mb-1 font-display text-lg font-bold leading-snug text-white">{cs.title}</h3>
              <p className="text-sm text-white/60">{cs.client}</p>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="mb-5 text-sm leading-relaxed text-gray-500">{cs.excerpt}</p>
              <div className="mb-5 grid grid-cols-3 gap-2">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-gray-50 p-3 text-center">
                    <div className="font-display text-lg font-extrabold leading-tight text-red-500">{m.value}</div>
                    <div className="mt-1 text-xs leading-tight text-gray-400">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="mb-5 flex flex-wrap gap-2">
                {cs.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                Read case study <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
