interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : ""} ${className}`}
      data-reveal
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h2 mt-5 text-ink">{title}</h2>
      {lede && <p className="lede mt-5">{lede}</p>}
    </div>
  );
}
