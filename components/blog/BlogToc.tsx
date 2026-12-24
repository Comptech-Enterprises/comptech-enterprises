"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, List } from "lucide-react";

/** Table of contents built from the article's h2 headings. Collapsed behind a button below `xl`. */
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
  const [open, setOpen] = useState(false);

  // Closing the list moves the article up, so scroll only after it has closed.
  const jump = (e: React.MouseEvent, id: string) => {
    if (!open) return;
    e.preventDefault();
    setOpen(false);
    history.replaceState(null, "", `#${id}`);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  };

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
      <p className="hidden text-xs font-bold uppercase tracking-[0.14em] text-[#121317] xl:block">Table of contents</p>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="blog-toc-list"
        className="flex w-full items-center gap-3 rounded-2xl border border-black/10 bg-[#f8f9fa] px-5 py-4 text-left text-[15px] font-semibold text-[#121317] xl:hidden"
      >
        <List size={18} className="shrink-0 text-[#5C0F26]" aria-hidden="true" />
        Table of contents
        <span className="ml-auto text-xs font-medium text-[#5f6368]">{items.length} sections</span>
        <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <ul id="blog-toc-list" className={`mt-3 border-l border-black/10 xl:mt-4 xl:block ${open ? "block" : "hidden"}`}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => jump(e, item.id)}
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
