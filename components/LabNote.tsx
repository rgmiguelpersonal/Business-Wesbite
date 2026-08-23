type LabNoteProps = {
  number?: string;
  children: React.ReactNode;
  className?: string;
};

export default function LabNote({ number, children, className = "" }: LabNoteProps) {
  return (
    <div
      className={`rounded-2xl border border-dashed border-espresso/25 bg-cream px-5 py-4 ${className}`}
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-cherry">
        Lab Note{number ? ` ${number}` : ""}
      </p>
      <p className="mt-1.5 font-serif text-xl leading-snug text-espresso italic">
        {children}
      </p>
    </div>
  );
}
