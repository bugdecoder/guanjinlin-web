import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/copy";
import { categories, categoryHref } from "@/content/products";

export function CategoryGrid() {
  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={home.categories.eyebrow}
            title={home.categories.heading}
            lede={home.categories.lede}
            className="max-w-2xl"
          />
          <Link
            href="/products/"
            className="arrow-link shrink-0"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            View the full range
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={categoryHref(category)}
              className="product-card group"
              data-reveal
              style={{
                ["--reveal-delay" as string]: `${Math.min(index * 60, 240)}ms`,
              }}
            >
              <div className="plate">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-contain p-2 transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 z-10 font-mono text-[10px] tracking-[0.16em] text-[#f2efe8]/35">
                  0{index + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-medium text-ink transition group-hover:text-orange">
                    {category.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-orange">
                    {category.range}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {category.applications.slice(0, 3).map((application) => (
                      <span
                        key={application}
                        className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-faint"
                      >
                        {application}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="card-arrow shrink-0 text-muted"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
