import type { Accent } from "@/lib/content";
import { accentBorder } from "@/lib/accent";
import Annotation from "./Annotation";

type CaseFileProps = {
  fileNumber: string;
  title: string;
  accent: Accent;
  annotation?: string;
  children: React.ReactNode;
};

export default function CaseFile({ fileNumber, title, accent, annotation, children }: CaseFileProps) {
  return (
    <article
      className={`bg-grid-paper rounded-[2rem] border-2 ${accentBorder[accent]} bg-cream p-6 sm:p-10`}
    >
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-espresso/10 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cherry">
          Case File {fileNumber}
        </p>
        <h3 className="font-serif text-3xl text-espresso sm:text-4xl">{title}</h3>
      </header>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">{children}</div>

      {annotation ? (
        <Annotation className="mt-8" rotate="right">
          {annotation}
        </Annotation>
      ) : null}
    </article>
  );
}

type FieldProps = {
  label: string;
  children: React.ReactNode;
};

export function CaseFileField({ label, children }: FieldProps) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/75">{label}</p>
      <p className="mt-1.5 text-[15px] leading-relaxed text-espresso/85">{children}</p>
    </div>
  );
}
