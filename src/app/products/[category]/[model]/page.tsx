import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { AddToQuote } from "@/components/ui/add-to-quote";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductCard } from "@/components/ui/product-card";
import { ProductGallery } from "@/components/ui/product-gallery";
import { SpecTable } from "@/components/ui/spec-table";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { HarvesterMedia } from "@/components/sections/harvester-media";
import { WalkingTractorAttachments } from "@/components/sections/walking-tractor-attachments";
import { WalkingTractorMedia } from "@/components/sections/walking-tractor-media";
import {
  featuredProducts,
  getCategory,
  getProduct,
  getProductsByCategory,
  products,
} from "@/content/products";
import { whatsappFor } from "@/lib/inquiry";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Params = { category: string; model: string };

export function generateStaticParams() {
  return products.map((product) => ({
    category: product.category,
    model: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { model } = await params;
  const product = getProduct(model);
  if (!product) return {};
  const hpSuffix =
    product.hpLabel && !product.name.includes(product.hpLabel)
      ? product.hpLabel
      : null;
  const fullTitle = hpSuffix
    ? `${product.name} — ${hpSuffix}`
    : product.name;
  // Keep the rendered title (template adds " | Guanjinlin") inside the SERP limit.
  const title =
    `${fullTitle} | Guanjinlin`.length > 60 ? product.name : fullTitle;
  return pageMetadata({
    title,
    description: product.description,
    path: `/products/${product.category}/${product.slug}/`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category: categorySlug, model } = await params;
  const product = getProduct(model);
  const category = getCategory(categorySlug);
  if (!product || !category || product.category !== category.slug) notFound();

  const related = getProductsByCategory(product.category).filter(
    (item) => item.slug !== product.slug,
  );
  const relatedItems =
    related.length >= 2
      ? related.slice(0, 3)
      : [
          ...related,
          ...featuredProducts.filter((item) => item.slug !== product.slug),
        ].slice(0, 3);

  const images = product.gallery?.length ? product.gallery : [product.image];
  const whatsappHref = whatsappFor(
    `Hello Guanjinlin, I'm interested in the ${product.name}. Could you send me a quotation?`,
  );

  return (
    <>
      <section className="border-b border-line">
        <div className="shell py-5">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Machines", href: "/products/" },
              { name: category.shortName, href: `/products/${category.slug}/` },
              { name: product.name },
            ]}
          />
        </div>
      </section>

      <section className="section-tight">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ProductGallery images={images} alt={product.name} />
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow">{category.name}</p>
            <h1 className="h2 mt-4 text-ink">{product.name}</h1>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              {product.model}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              {product.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-px border border-line bg-line">
              {product.specs.slice(0, 4).map((spec) => (
                <div key={spec.label} className="bg-bg p-4">
                  <dt className="label">{spec.label}</dt>
                  <dd className="mt-1.5 font-mono text-sm text-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <AddToQuote
                slug={product.slug}
                name={product.name}
                className="flex-1"
              />
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary flex-1"
              >
                <MessageCircle size={16} />
                Ask on WhatsApp
              </a>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-faint">
              Quotation in English, usually within one business day. Include the
              destination port and quantity for a delivered-price option.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
              <Link href="/contact/" className="arrow-link text-sm">
                Request a full spec sheet
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href={`/products/${category.slug}/`}
                className="text-xs text-faint transition hover:text-orange"
              >
                Back to {category.shortName}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-panel/20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Specifications</p>
            <h2 className="h2 mt-4 text-ink">The numbers that matter.</h2>
            <p className="lede mt-4">
              Typical specifications for this model. Final configuration,
              linkage and tire options are confirmed in your quotation.
            </p>
            <div className="mt-7 border border-line bg-bg">
              <SpecTable
                specs={product.specs}
                title={`${product.name} specifications`}
              />
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-faint">
              Images show a typical configuration. Decals, paint and branding can
              be customized for OEM orders. Confirm the final specification in
              your quotation.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow">Built for the work</p>
            <h2 className="h2 mt-4 text-ink">Features.</h2>
            <ul className="mt-6 space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border border-orange/40 text-orange">
                    <Check size={12} />
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="label">Applications</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.applications.map((application) => (
                  <span key={application} className="chip">
                    {application}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 border border-line bg-panel p-5">
              <p className="text-sm font-medium text-ink">
                Need help choosing the configuration?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Send your crop, soil, field size and tractor HP. We will confirm
                the right model, tires, PTO and attachments.
              </p>
              <Link
                href="/contact/"
                className="arrow-link mt-4 text-sm"
              >
                Talk to sales
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {product.category === "walking-tractors" && (
        <>
          <WalkingTractorMedia />
          <WalkingTractorAttachments />
        </>
      )}

      {product.category === "harvesters" && (
        <HarvesterMedia productSlug={product.slug} productName={product.name} />
      )}

      {relatedItems.length > 0 && (
        <section className="section">
          <div className="shell">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Related machines</p>
                <h2 className="h2 mt-4 text-ink">Keep comparing.</h2>
              </div>
              <Link href="/products/" className="arrow-link">
                View all machines
                <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedItems.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Machines", path: "/products/" },
          { name: category.name, path: `/products/${category.slug}/` },
          {
            name: product.name,
            path: `/products/${product.category}/${product.slug}/`,
          },
        ]}
      />
    </>
  );
}
