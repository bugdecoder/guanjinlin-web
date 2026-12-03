"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRfq } from "@/components/layout/rfq-provider";
import { categoryBySlug, productHref } from "@/content/products";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useRfq();
  const category = categoryBySlug.get(product.category);

  return (
    <article className="product-card">
      <Link
        href={productHref(product)}
        className="block"
        aria-label={
          product.badge
            ? `View ${product.name} — ${product.badge}`
            : `View ${product.name}`
        }
      >
        <div className="plate">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
            className="object-contain p-2"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 z-10 border border-orange/40 bg-bg/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-orange">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="label">{category?.shortName}</span>
          {product.hpLabel && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange">
              {product.hpLabel}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-medium leading-snug text-ink">
          <Link
            href={productHref(product)}
            className="transition hover:text-orange"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {product.tagline}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="flex min-w-0 flex-wrap gap-x-3 gap-y-1">
            {product.specs.slice(0, 2).map((spec) => (
              <span
                key={spec.label}
                className="font-mono text-[10px] uppercase tracking-wide text-faint"
              >
                {spec.value}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => add(product.slug)}
              className="grid h-9 w-9 place-items-center border border-line text-muted transition hover:border-orange hover:text-orange"
              aria-label={`Add ${product.name} to quote list`}
              title="Add to quote list"
            >
              <Plus size={15} />
            </button>
            <Link
              href={productHref(product)}
              className="card-arrow grid h-9 w-9 place-items-center border border-line text-muted transition hover:border-orange hover:text-orange"
              aria-label={`View ${product.name}`}
            >
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
