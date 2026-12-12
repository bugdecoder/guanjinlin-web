import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/ui/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/copy";
import { productBySlug } from "@/content/products";
import type { Product } from "@/lib/types";

// The homepage highlights the three export lines first, then the tractor and
// tillage flagships.
const homepageProductSlugs = [
  "walking-tractor-12hp-101",
  "walking-tractor-25hp-151",
  "diesel-engine-8hp",
  "diesel-engine-15-22hp",
  "corn-harvester-4yz-1-bagging",
  "corn-harvester-4yz-1-self-propelled",
  "sd3004",
  "offset-disc-harrow",
];

export function FeaturedProducts() {
  const items = homepageProductSlugs
    .map((slug) => productBySlug.get(slug))
    .filter((product): product is Product => product !== undefined);

  return (
    <section className="section border-y border-line bg-panel/20">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={home.featured.eyebrow}
            title={home.featured.heading}
            lede={home.featured.lede}
            className="max-w-2xl"
          />
          <Link
            href="/products/"
            className="arrow-link shrink-0"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {home.featured.cta}
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
