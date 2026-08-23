import CountUp from "./CountUp";

type ResultCardProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  caption: string;
  attribution?: string;
  className?: string;
};

export default function ResultCard({
  value,
  prefix = "",
  suffix = "",
  caption,
  attribution,
  className = "",
}: ResultCardProps) {
  return (
    <div className={`rounded-3xl bg-cherry px-6 py-7 text-cream ${className}`}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-cream">Result</p>
      <p className="mt-2 font-serif text-5xl leading-none sm:text-6xl">
        <CountUp value={value} prefix={prefix} suffix={suffix} />
      </p>
      <p className="mt-3 text-sm font-medium text-cream">{caption}</p>
      {attribution ? (
        <p className="mt-4 text-xs leading-relaxed text-cream">{attribution}</p>
      ) : null}
    </div>
  );
}
