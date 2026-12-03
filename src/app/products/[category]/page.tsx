import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageHeader } from "@/components/ui/page-header";
import { ProductExplorer } from "@/components/ui/product-explorer";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import {
  categories,
  categoryHref,
  getCategory,
  getProductsByCategory,
} from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Params = { category: string };

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.name} for Export`,
    description: category.description,
    path: `/products/${category.slug}/`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = getProductsByCategory(category.slug);
  const otherCategories = categories.filter((item) => item.slug !== category.slug);

  return (
    <>
      <PageHeader
        eyebrow={`Machines / ${category.shortName}`}
        title={category.name}
        lede={category.intro}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Machines", href: "/products/" },
              { name: category.name },
            ]}
          />
        }
      >
        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          data-reveal
          style={{ ["--reveal-delay" as string]: "180ms" }}
        >
          <span className="chip" data-active="true">
            <span className="chip-dot" />
            {category.range}
          </span>
          {category.applications.map((application) => (
            <span key={application} className="chip">
              {application}
            </span>
          ))}
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
            {items.length} {items.length === 1 ? "machine" : "machines"}
          </span>
        </div>
      </PageHeader>

      <ProductExplorer
        key={category.slug}
        initialCategory={category.slug}
        showCategoryFilter={false}
      />

      <section className="border-t border-line bg-panel/20">
        <div className="shell py-12 lg:py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Other lines</p>
              <h2 className="h3 mt-3 text-ink">Keep exploring the range.</h2>
            </div>
            <Link href="/products/" className="arrow-link">
              All machines
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={categoryHref(item)}
                className="group flex items-center justify-between border border-line px-4 py-3 transition hover:border-orange hover:bg-panel-raised"
              >
                <span className="text-sm text-ink transition group-hover:text-orange">
                  {item.shortName}
                </span>
                <ArrowUpRight
                  size={14}
                  className="text-faint transition group-hover:text-orange"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Machines", path: "/products/" },
          { name: category.name, path: `/products/${category.slug}/` },
        ]}
      />
    </>
  );
}
