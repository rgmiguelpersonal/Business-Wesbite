type StampProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "tag" | "circle";
};

export default function Stamp({ children, className = "", variant = "tag" }: StampProps) {
  if (variant === "circle") {
    return (
      <span
        className={`inline-flex -rotate-6 items-center justify-center rounded-full border-2 border-pistachio-deep bg-pistachio/40 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-espresso ${className}`}
      >
        {children}
      </span>
    );
  }

  return (
    <p
      className={`text-xs font-bold uppercase tracking-[0.2em] text-espresso/75 ${className}`}
    >
      {children}
    </p>
  );
}
