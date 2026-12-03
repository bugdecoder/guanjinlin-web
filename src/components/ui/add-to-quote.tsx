"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useRfq } from "@/components/layout/rfq-provider";

export function AddToQuote({
  slug,
  name,
  className = "",
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const { add } = useRfq();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        add(slug);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className={`btn btn-primary ${className}`}
    >
      {added ? <Check size={16} /> : <Plus size={16} />}
      {added ? "Added to quote list" : "Add to quote list"}
      <span className="sr-only"> — {name}</span>
    </button>
  );
}
