import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  description: "The page you are looking for does not exist. Explore Comptech's AI solutions, GEO services, blog and contact page.",
};

const KEY_LINKS = [
  { href: "/", label: "Home", desc: "Comptech Enterprises overview" },
  { href: "/ai-solutions", label: "AI Solutions", desc: "Custom AI agents, automation and training" },
  { href: "/ai-agents", label: "AI Agents", desc: "Sales, social media and meeting AI employees" },
  { href: "/geo", label: "GEO Services", desc: "Get cited by ChatGPT, Gemini and Perplexity" },
  { href: "/services", label: "IT Services", desc: "Infrastructure, networking, cloud and AMC" },
  { href: "/blog", label: "Blog", desc: "Guides on AI agents, GEO and RAG" },
  { href: "/faq", label: "FAQs", desc: "Answers to common questions" },
  { href: "/contact", label: "Contact", desc: "Talk to our team or book a free AI audit" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="glass-mesh-page pb-20 pt-[calc(var(--nav-height)+4rem)]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#E8435A]">Error 404</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            This page could not be found
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600">
            The link may be old or mistyped. Try one of these pages, or head back to the home page.
          </p>
          <nav aria-label="Helpful links" className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {KEY_LINKS.map(({ href, label, desc }) => (
              <Link
                key={href}
                href={href}
                className="glass-card group flex items-center justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-[#5C0F26]/40"
              >
                <span>
                  <span className="block font-display text-base font-extrabold text-gray-900">{label}</span>
                  <span className="mt-0.5 block text-sm text-gray-600">{desc}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-[#5C0F26] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
