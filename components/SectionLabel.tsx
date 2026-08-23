type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

export default function SectionLabel({
  children,
  className = "",
  tone = "light",
}: SectionLabelProps) {
  const toneStyles =
    tone === "dark"
      ? "border-cream/25 bg-transparent text-cream/85"
      : "border-espresso/15 bg-cream text-espresso/75";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${toneStyles} ${className}`}
    >
      <span aria-hidden="true" className="text-cherry">
        ✦
      </span>
      {children}
    </span>
  );
}
