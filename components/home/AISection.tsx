import Link from "next/link";
import { ArrowRight, Bot, Code2, Workflow, Database, Lock, GraduationCap, Globe2 } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FreeAuditButton } from "@/components/ui/FreeAuditButton";
import { HOME_SERVICES } from "@/lib/homepage";
import { CardCarousel } from "@/components/home/CardCarousel";

const ICONS = { bot: Bot, code: Code2, workflow: Workflow, database: Database, lock: Lock, graduation: GraduationCap, globe: Globe2 } as const;

const ACCENTS = [
  { color: "#5C0F26", bg: "#FDF4F6" },
  { color: "#1D4ED8", bg: "#EFF6FF" },
  { color: "#7C3AED", bg: "#F5F3FF" },
  { color: "#BE185D", bg: "#FDF2F8" },
  { color: "#0F766E", bg: "#F0FDFA" },
  { color: "#B45309", bg: "#FFFBEB" },
  { color: "#E8435A", bg: "#FFF1F3" },
];

/** Section 4: seven AI services. Each card is a real link. */
export function AISection() {
  return (
    <section id="ai" className="relative overflow-hidden py-10 lg:py-14" aria-labelledby="ai-title">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <SectionLabel className="mb-3">AI Solutions</SectionLabel>
          <h2
            id="ai-title"
            className="mb-4 font-display font-extrabold leading-[1.12] tracking-tight text-gray-900"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)" }}
          >
            Our AI Development{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #5C0F26 0%, #E8435A 60%, #7C3AED 100%)" }}>
              Services and Solutions
            </span>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-gray-500 sm:text-lg">{HOME_SERVICES.intro}</p>
        </div>

        <CardCarousel label="AI development services">
          {HOME_SERVICES.items.map((s, i) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS] ?? Bot;
            const a = ACCENTS[i % ACCENTS.length];
            return (
              <Link
                key={s.title}
                href={s.href}
                className="group relative flex w-[78vw] max-w-[320px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border bg-white/90 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:w-[300px] sm:max-w-none sm:p-7 lg:w-[calc((100%-2.5rem)/3)]"
                style={{ borderColor: `${a.color}25` }}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105" style={{ background: a.bg }}>
                      <Icon size={22} style={{ color: a.color }} />
                    </div>
                    <div className="flex h-8 w-8 -translate-x-2 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" style={{ background: a.bg }}>
                      <ArrowRight size={15} style={{ color: a.color }} />
                    </div>
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold leading-snug text-gray-900">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-500">{s.desc}</p>
                </div>
                <div className="mt-4">
                  <p className="border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-500">
                    <span className="font-semibold text-gray-900">Example:</span> {s.example}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: a.color }}>
                    Learn more <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </CardCarousel>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row">
          <FreeAuditButton
            source="Homepage AI Section - Free AI Audit Popup"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)", boxShadow: "0 8px 24px rgba(92, 15, 38, 0.25)" }}
          >
            Book a Free AI Audit <ArrowRight size={16} />
          </FreeAuditButton>
          <Link
            href="/ai-solutions"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-sm font-semibold text-gray-700 backdrop-blur-md transition-all duration-200 hover:border-gray-400 hover:bg-white hover:text-gray-900"
          >
            Explore All AI Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
