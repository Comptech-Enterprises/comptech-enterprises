"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FAQAnswerBlocks } from "@/components/faq/FAQAnswerBlocks";
import type { FAQItem } from "@/lib/faqs";

/**
 * Equal-height question cards in two columns (one below `lg`), one answer open at a time. The columns
 * are separate stacks, so opening an answer does not move the other one. Every answer stays in the HTML.
 */
export function FAQList({
  items,
  headingLevel = 2,
  idPrefix = "faq",
  columns = 2,
}: {
  items: FAQItem[];
  /** Heading level for each question, so the page outline stays in order. */
  headingLevel?: 2 | 3 | 4;
  /** Prefix for element ids, to keep ids unique when a page has several lists. */
  idPrefix?: string;
  /** Use 1 where the list sits in a narrow column. */
  columns?: 1 | 2;
}) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Quick-link anchors (#faq-3) open the matching question.
  useEffect(() => {
    const openFromHash = () => {
      const m = window.location.hash.match(new RegExp(`^#${idPrefix}-(\\d+)$`));
      if (m) {
        const idx = Number(m[1]) - 1;
        if (idx >= 0 && idx < items.length) setOpenIndex(idx);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items.length, idPrefix]);

  const perColumn = Math.ceil(items.length / columns);
  const starts = Array.from({ length: columns }, (_, c) => c * perColumn);

  return (
    <div className={`grid items-start gap-3 ${columns === 2 ? "lg:grid-cols-2 lg:gap-x-5" : ""}`}>
      {starts.map((start) => (
        <div key={start} className="space-y-3">
          {items.slice(start, start + perColumn).map(({ q, a, blocks, links }, j) => {
            const i = start + j;
            const expanded = openIndex === i;
            return (
              <article
                key={q}
                id={`${idPrefix}-${i + 1}`}
                className={`scroll-mt-28 rounded-2xl border bg-white/90 transition-colors duration-300 ${expanded ? "border-[#5C0F26]/40" : "border-gray-200 hover:border-[#5C0F26]/30"}`}
              >
                <Heading className="m-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${idPrefix}-answer-${i + 1}`}
                    onClick={() => setOpenIndex(expanded ? null : i)}
                    className="flex min-h-[5rem] w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left font-display text-sm font-semibold leading-snug text-gray-900 sm:text-base"
                  >
                    {q}
                    <Plus size={18} aria-hidden="true" className={`shrink-0 text-[#5C0F26] transition-transform duration-300 ${expanded ? "rotate-45" : ""}`} />
                  </button>
                </Heading>

                {/* Closed answers are collapsed with CSS and made inert, so crawlers still see them. */}
                <div
                  id={`${idPrefix}-answer-${i + 1}`}
                  inert={!expanded}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                      <p>{a}</p>
                      {blocks && <FAQAnswerBlocks blocks={blocks} />}
                      {links?.map((l) => (
                        <p key={l.label}>
                          <Link href={l.href} className="font-semibold text-[#5C0F26] underline underline-offset-4">
                            {l.label}
                          </Link>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
