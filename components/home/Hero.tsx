import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FreeAuditButton } from "@/components/ui/FreeAuditButton";
import { HOME_HERO } from "@/lib/homepage";
import { HeroWires } from "@/components/home/HeroWires";

/** Hero text is static and visible on first paint (no video, no staged reveal). The wires behind it are decorative. */
export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingTop: "calc(var(--nav-height) + 3.5rem)" }}
      aria-label="Hero"
    >
      {/* Soft colour blobs for depth */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 top-1/4 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl" style={{ background: "#5C0F26" }} />
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full opacity-15 blur-3xl" style={{ background: "#1D4ED8" }} />
      </div>

      <HeroWires />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-14 text-center lg:px-8 lg:pb-20">
        <p className="mx-auto flex items-center justify-center gap-4 text-base font-medium text-gray-600 sm:text-lg">
          <span className="hidden h-px w-12 bg-[#5C0F26]/35 sm:block" aria-hidden="true" />
          <span>{HOME_HERO.eyebrow}</span>
          <span className="hidden h-px w-12 bg-[#5C0F26]/35 sm:block" aria-hidden="true" />
        </p>

        <h1
          className="mt-6 font-display font-extrabold leading-[1.08] tracking-tight text-gray-900"
          style={{ fontSize: "clamp(2.2rem, 5.6vw, 4.6rem)" }}
        >
          {HOME_HERO.h1Lead}{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(135deg, #5C0F26 0%, #E8435A 60%, #7C3AED 100%)" }}
          >
            {HOME_HERO.h1Accent}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">{HOME_HERO.intro}</p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <FreeAuditButton
            source="Homepage Hero - Free AI Audit Popup"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)", boxShadow: "0 8px 24px rgba(92, 15, 38, 0.25)" }}
          >
            Book a Free AI Audit <ArrowRight size={16} />
          </FreeAuditButton>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-sm font-semibold text-gray-700 backdrop-blur-md transition-all duration-200 hover:border-gray-400 hover:bg-white hover:text-gray-900"
          >
            See What We&apos;ve Built
          </Link>
        </div>

        <ul className="mx-auto mt-10 grid max-w-sm grid-cols-2 gap-2.5 text-xs font-semibold text-gray-700 sm:flex sm:max-w-4xl sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 sm:text-sm">
          {HOME_HERO.trust.map((t) => (
            <li key={t} className="flex items-center justify-center rounded-xl border border-[#5C0F26]/25 bg-white/60 px-3 py-2.5 text-center shadow-sm backdrop-blur-sm sm:px-4">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
