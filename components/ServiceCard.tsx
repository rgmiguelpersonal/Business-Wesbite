import type { Service } from "@/lib/content";
import { accentBg, accentBorder } from "@/lib/accent";
import LabNote from "./LabNote";

export default function ServiceCard({ name, outcome, symbol, labNote, accent }: Service) {
  return (
    <div
      className={`group flex h-full flex-col gap-4 rounded-3xl border ${accentBorder[accent]} ${accentBg[accent]} p-6 transition-transform duration-200 ease-out hover:-translate-y-1.5`}
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-xl text-espresso"
      >
        {symbol}
      </span>
      <div>
        <h3 className="font-serif text-2xl text-espresso">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-espresso/80">{outcome}</p>
      </div>
      {labNote ? (
        <LabNote className="mt-auto border-espresso/20 bg-cream/70">{labNote}</LabNote>
      ) : (
        <div className="mt-auto" />
      )}
    </div>
  );
}
