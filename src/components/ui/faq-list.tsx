import { Plus } from "lucide-react";

export function FaqList({
  items,
  className = "",
}: {
  items: readonly { q: string; a: string }[];
  className?: string;
}) {
  return (
    <div className={`border-t border-line ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary>
            <span>{item.q}</span>
            <span className="faq-icon">
              <Plus size={14} />
            </span>
          </summary>
          <div className="faq-body">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
