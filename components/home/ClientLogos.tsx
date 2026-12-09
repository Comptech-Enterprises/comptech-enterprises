// `logo` is a file in /public/clients. The doc's ten lead clients come first.
const CLIENTS: { name: string; logo: string; tall?: boolean }[] = [
  { name: "BCG", logo: "bcg" },
  { name: "DLF", logo: "dlf" },
  { name: "ITC", logo: "itc" },
  { name: "Coca-Cola", logo: "coca-cola" },
  { name: "Starbucks India", logo: "starbucks-india" },
  { name: "Canara Bank", logo: "canara-bank" },
  { name: "Leela Hotels", logo: "leela-hotels" },
  { name: "Urban Company", logo: "urban-company" },
  { name: "IIT Delhi", logo: "iit-delhi" },
  { name: "SRCC", logo: "srcc" },
  { name: "Casio", logo: "casio" },
  { name: "Pernod Ricard", logo: "pernod-ricard" },
  { name: "Bata India", logo: "bata-india" },
  { name: "Beanly Coffee", logo: "beanly-coffee" },
  { name: "Rebel Foods", logo: "rebel-foods" },
  { name: "HL Mando", logo: "hl-mando" },
  { name: "Shervani Hotels", logo: "shervani-hotels" },
  { name: "Summit Hotels", logo: "summit-hotels", tall: true },
  { name: "William Grant & Sons", logo: "william-grant-sons" },
  { name: "Fabstract", logo: "fabstract", tall: true },
  { name: "CoreWeave", logo: "coreweave" },
  { name: "N1 Care", logo: "n1-care" },
  { name: "BreezeLearn", logo: "breezelearn" },
  { name: "Anthem", logo: "anthem" },
  { name: "Food Talk", logo: "food-talk", tall: true },
  { name: "Onward Workspaces", logo: "onward-workspaces" },
  { name: "Stark Partners", logo: "stark-partners" },
];

/** "Trusted by teams at" logo strip. The looping second copy is hidden from screen readers and crawlers' text. */
export function ClientLogos() {
  return (
    <section className="relative w-full overflow-hidden py-6 lg:py-8" aria-label="Trusted by teams at">
      <div className="mx-auto mb-5 max-w-7xl px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200/80" />
          <p className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.24em] text-gray-400 sm:text-xs">Trusted by teams at</p>
          <div className="h-px flex-1 bg-gray-200/80" />
        </div>
      </div>

      <div className="relative overflow-hidden py-1">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F5F5F9] via-[#F5F5F9]/80 to-transparent sm:w-36" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F5F5F9] via-[#F5F5F9]/80 to-transparent sm:w-36" />

        <div className="flex w-max gap-4 hover:[animation-play-state:paused] sm:gap-5" style={{ animation: "ticker-scroll 55s linear infinite" }}>
          {CLIENTS.concat(CLIENTS).map((client, i) => {
            const copy = i >= CLIENTS.length;
            return (
              <span
                key={`${client.name}-${i}`}
                aria-hidden={copy ? true : undefined}
                className="glass-card inline-flex h-[60px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/90 bg-white/80 px-7 text-base font-bold text-gray-800 shadow-sm transition-all hover:border-gray-300 hover:bg-white hover:shadow-md sm:h-[72px] sm:px-10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/clients/${client.logo}.webp`}
                  alt={copy ? "" : `${client.name} logo`}
                  width={client.tall ? 140 : 120}
                  height={client.tall ? 48 : 36}
                  loading="lazy"
                  draggable={false}
                  className={`${client.tall ? "h-10 sm:h-12" : "h-7 sm:h-9"} w-auto max-w-[130px] object-contain sm:max-w-[170px]`}
                />
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
