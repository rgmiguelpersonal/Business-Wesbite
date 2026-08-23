import { journeyStages } from "@/lib/content";

const dotAccents = [
  "bg-pink border-pink-deep",
  "bg-blue border-blue-deep",
  "bg-butter border-butter-deep",
  "bg-cherry border-cherry-deep",
  "bg-pistachio border-pistachio-deep",
  "bg-espresso border-espresso",
];

export default function JourneyDiagram() {
  return (
    <div className="bg-grid-paper rounded-[2rem] border border-espresso/10 p-6 sm:p-10">
      <ol className="relative flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div
          aria-hidden="true"
          className="absolute left-0 top-[15px] hidden h-px w-full bg-espresso/15 sm:block"
        />
        {journeyStages.map((stage, i) => (
          <li key={stage.label} className="relative flex flex-1 items-start gap-3 sm:flex-col sm:items-center sm:text-center">
            <span
              aria-hidden="true"
              className={`relative z-10 mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 sm:mt-0 ${dotAccents[i % dotAccents.length]}`}
            />
            <div>
              <p className="font-serif text-xl text-espresso sm:mt-4">{stage.label}</p>
              <p className="mt-1 max-w-[9rem] text-xs leading-snug text-espresso/75">
                {stage.note}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
