import { Megaphone, Table2, Users } from "lucide-react";

const ICONS = [Megaphone, Table2, Users];

/** Animated "ad to CRM" diagram: three nodes joined by dashed lines with a travelling dot. */
export function LeadFlow({ steps }: { steps: { title: string; sub: string }[] }) {
  return (
    <figure className="m-0">
      <ol className="flex flex-col items-stretch gap-0 md:flex-row md:items-center">
        {steps.map((s, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <li key={s.title} className="contents">
              <div className="flex flex-1 flex-col items-center rounded-2xl border border-[#D8DDE5] bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-md">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF4F6] text-[#5C0F26]">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-semibold text-[#1A1D23]">{s.title}</span>
                <span className="mt-1 text-xs text-[#5C6270]">{s.sub}</span>
              </div>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="cs-conn">
                  <span className="cs-dot" style={{ animationDelay: `${i * 0.8}s` }} />
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-center text-[13px] text-[#5C6270]">
        Leads move from the ad form to the CRM without manual entry.
      </figcaption>
    </figure>
  );
}
