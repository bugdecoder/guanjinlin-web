import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  lede,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  breadcrumbs?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="hero-grid opacity-60" aria-hidden="true" />
      <div className="shell relative z-10 py-14 lg:py-20">
        {breadcrumbs && <div className="mb-8">{breadcrumbs}</div>}
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
        <h1
          className="h2 mt-5 max-w-4xl text-ink"
          data-reveal
          style={{ ["--reveal-delay" as string]: "60ms" }}
        >
          {title}
        </h1>
        {lede && (
          <p
            className="lede mt-5"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
