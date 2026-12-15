import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog-data";
import { CASE_STUDY_PAGES } from "@/lib/case-studies";
import { AI_SERVICE_PAGES } from "@/lib/ai-services";
import { CASE_STUDY_STORIES } from "@/lib/case-study-pages";

const BASE_URL = "https://comptech.in";

/**
 * Last real content change per page (YYYY-MM-DD, India time). Update the date when a page's content
 * changes; do not use the build time, because Google ignores lastmod values that are always "now".
 * Blog posts use their own modified or publish date.
 */
const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-09",
  "/ai-solutions": "2026-11-25",
  "/geo": "2026-11-27",
  "/ai-agents": "2026-12-04",
  "/social-media-ai-agent": "2026-12-04",
  "/blog": "2026-11-18",
  "/services": "2026-11-18",
  "/case-studies": "2026-12-04",
  "/partners": "2026-11-18",
  "/careers": "2026-11-25",
  "/faq": "2026-12-04",
  "/contact": "2026-11-27",
  "/privacy": "2026-11-18",
  "/terms": "2026-11-18",
};

/** "Nov 13, 2026" -> Date at 09:00 India time, matching the dates used in the blog structured data. */
function blogDate(label: string): Date {
  const parsed = new Date(label);
  if (Number.isNaN(parsed.getTime())) return new Date(PAGE_LAST_MODIFIED["/blog"]);
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return new Date(`${y}-${m}-${d}T09:00:00+05:30`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.entries(PAGE_LAST_MODIFIED).map(([path, date]) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(`${date}T09:00:00+05:30`),
  }));

  const posts = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: blogDate(post.modifiedDate ?? post.publishDate),
  }));

  // Case study pages were added on 4 Dec 2026.
  const caseStudies = CASE_STUDY_PAGES.map((c) => ({
    url: `${BASE_URL}/case-studies/${c.slug}`,
    lastModified: new Date("2026-12-04T09:00:00+05:30"),
  }));

  const caseStudyStories = CASE_STUDY_STORIES.map((c) => ({
    url: `${BASE_URL}/case-studies/${c.slug}`,
    lastModified: new Date(`${c.lastModified}T09:00:00+05:30`),
  }));

  const aiServices = AI_SERVICE_PAGES.map((s) => ({
    url: `${BASE_URL}/${s.slug}`,
    lastModified: new Date(`${s.lastModified}T09:00:00+05:30`),
  }));

  return [...pages, ...aiServices, ...caseStudies, ...caseStudyStories, ...posts];
}
