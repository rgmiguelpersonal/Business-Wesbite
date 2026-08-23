type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:-translate-y-0.5";

  const styles =
    variant === "primary"
      ? "bg-cherry text-cream shadow-[0_4px_0_0_var(--color-cherry-deep)] hover:shadow-[0_2px_0_0_var(--color-cherry-deep)]"
      : "border-2 border-espresso bg-transparent text-espresso shadow-[0_4px_0_0_var(--color-espresso)] hover:shadow-[0_2px_0_0_var(--color-espresso)]";

  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}
