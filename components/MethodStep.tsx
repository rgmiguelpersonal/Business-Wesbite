type MethodStepProps = {
  number: string;
  title: string;
  copy: string;
  isLast?: boolean;
};

export default function MethodStep({ number, title, copy, isLast = false }: MethodStepProps) {
  return (
    <div className="relative flex gap-5 pb-10 last:pb-0">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-6 top-14 h-[calc(100%-2.5rem)] w-px bg-espresso/15"
        />
      )}
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-espresso bg-cream font-serif text-lg text-espresso">
        {number}
      </span>
      <div className="pt-1.5">
        <h3 className="font-serif text-2xl text-espresso">{title}</h3>
        <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-espresso/75">{copy}</p>
      </div>
    </div>
  );
}
