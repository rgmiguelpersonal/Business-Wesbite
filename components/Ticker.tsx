import { tickerItems } from "@/lib/content";

export default function Ticker() {
  const track = tickerItems.join(" ✦ ");

  return (
    <div
      className="overflow-hidden border-y-2 border-espresso bg-espresso py-3"
      role="presentation"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((rep) => (
          <span
            key={rep}
            aria-hidden={rep === 1}
            className="px-4 font-sans text-sm font-bold uppercase tracking-[0.3em] text-cream"
          >
            {track} ✦
          </span>
        ))}
      </div>
    </div>
  );
}
