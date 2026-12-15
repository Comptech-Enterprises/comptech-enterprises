import { Check } from "lucide-react";

interface Props {
  client: string;
  services: string[];
  tech: string[];
}

/** Hero visual for case studies without a product screenshot: what was delivered, ticking in one by one. */
export function ProjectPanel({ client, services, tech }: Props) {
  return (
    <div className="cs-float relative" role="img" aria-label={`What Comptech delivered for ${client}`}>
      <div className="cs-glow absolute -inset-10 -z-10" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1A0F12] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/70" />
          <span className="ml-3 truncate text-[11px] font-medium text-white/50">Delivered for {client}</span>
          <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[10px] text-[#F2A7B0]">
            <span className="cs-live h-1.5 w-1.5 rounded-full bg-[#F2A7B0]" /> Live
          </span>
        </div>

        <ul className="space-y-2.5 p-4" aria-hidden="true">
          {services.map((s, i) => (
            <li
              key={s}
              className="cs-rise flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3"
              style={{ animationDelay: `${0.5 + i * 0.14}s` }}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B91C1C] text-white">
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="text-[13px] font-medium leading-snug text-white">{s}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3.5" aria-hidden="true">
          {tech.slice(0, 5).map((t, i) => (
            <span
              key={t}
              className="cs-rise rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#C9CCD3]"
              style={{ animationDelay: `${0.9 + services.length * 0.14 + i * 0.08}s` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
