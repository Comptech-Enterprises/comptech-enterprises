/** Illustrative MIS dashboard for the hero. Pure CSS, no private client data. */
const BARS = [46, 62, 54, 78, 66, 88, 74, 94];
const CENTRES = [
  { name: "Centre A", pct: 92 },
  { name: "Centre B", pct: 81 },
  { name: "Centre C", pct: 67 },
];

export function DashboardMock() {
  return (
    <div className="cs-float relative" aria-hidden="true">
      <div className="cs-glow absolute -inset-10 -z-10" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1A0F12] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]/70" />
          <span className="ml-3 text-[11px] font-medium text-white/50">Leadership dashboard</span>
          <span className="ml-auto flex items-center gap-1.5 text-[10px] text-[#F2A7B0]">
            <span className="cs-live h-1.5 w-1.5 rounded-full bg-[#F2A7B0]" /> Live
          </span>
        </div>

        <div className="space-y-4 p-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Occupancy", "86%"],
              ["Open leads", "148"],
              ["PPM on time", "94%"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="text-[10px] uppercase tracking-wider text-white/40">{k}</div>
                <div className="mt-1 font-[family-name:var(--font-sora)] text-xl font-semibold text-white">{v}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 text-[10px] uppercase tracking-wider text-white/40">Member activity</div>
            <div className="flex h-24 items-end gap-2">
              {BARS.map((h, i) => (
                <div
                  key={i}
                  className="cs-bar flex-1 rounded-t bg-gradient-to-t from-[#5C0F26] to-[#B91C1C]"
                  style={{ height: `${h}%`, animationDelay: `${0.4 + i * 0.09}s` }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {CENTRES.map((c, i) => (
              <div key={c.name} className="flex items-center gap-3 text-[11px] text-white/60">
                <span className="w-16 shrink-0">{c.name}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="cs-bar h-full origin-left rounded-full bg-[#F2A7B0]"
                    style={{ width: `${c.pct}%`, transform: "scaleX(0)", animationName: "cs-bar-x", animationDelay: `${1 + i * 0.15}s` }}
                  />
                </div>
                <span className="w-8 text-right text-white/80">{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes cs-bar-x{to{transform:scaleX(1)}}`}</style>
    </div>
  );
}
