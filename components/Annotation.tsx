type AnnotationProps = {
  children: React.ReactNode;
  className?: string;
  rotate?: "left" | "right" | "none";
};

const rotation = {
  left: "-rotate-2",
  right: "rotate-2",
  none: "",
};

export default function Annotation({
  children,
  className = "",
  rotate = "left",
}: AnnotationProps) {
  return (
    <p
      className={`font-hand text-2xl leading-none text-cherry ${rotation[rotate]} ${className}`}
    >
      {children}
    </p>
  );
}
