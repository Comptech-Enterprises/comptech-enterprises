/**
 * Plain text with two extras: "<strong>…</strong>" is bold, and "[CLIENT: …]" or "[X]" shows as a
 * yellow dashed placeholder tag until the client supplies the real text or figure.
 * Nothing is injected as HTML.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(<strong>.*?<\/strong>|\[[^\]]+\])/g).map((part, i) => {
        if (part.startsWith("<strong>")) return <strong key={i}>{part.replace(/<\/?strong>/g, "")}</strong>;
        if (/^\[[^\]]+\]$/.test(part)) {
          return (
            <span key={i} className="rounded border border-dashed border-[#C99700] bg-[#FFF4CC] px-1 text-[0.92em] text-[#6B4500]">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
