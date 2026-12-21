"use client";

import { useEffect, useMemo, useState } from "react";

/** Table of contents built from the article's h2 headings. */
export function BlogToc({ content }: { content: string }) {
  const items = useMemo(
    () =>
      Array.from(content.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g), (m) => ({
        id: m[1],
        html: m[2].replace(/<[^>]+>/g, ""),
      })),
    [content]
  );
  const [active, setActive] = useState(items[0]?.id);

  // The active entry is the last heading that has scrolled past the navbar.
  useEffect(() => {
    const onScroll = () => {
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav aria-label="Table of contents" className="xl:sticky xl:top-28 xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto">
      {/* Not a heading tag: sidebar titles stay out of the article outline. */}
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#121317]">Table of contents</p>
      <ul className="mt-4 border-l border-black/10">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`-ml-px block border-l-2 py-1.5 pl-4 text-[13.5px] leading-snug transition-colors ${
                active === item.id
                  ? "border-[#5C0F26] font-medium text-[#5C0F26]"
                  : "border-transparent text-[#5f6368] hover:text-[#121317]"
              }`}
              dangerouslySetInnerHTML={{ __html: item.html }}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
