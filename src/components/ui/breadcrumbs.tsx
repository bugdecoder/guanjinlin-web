import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <span key={`${item.name}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && (
              <ChevronRight size={12} className="text-faint" aria-hidden="true" />
            )}
            {item.href && !last ? (
              <Link
                href={item.href}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition hover:text-orange"
              >
                {item.name}
              </Link>
            ) : (
              <span
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                aria-current={last ? "page" : undefined}
              >
                {item.name}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
