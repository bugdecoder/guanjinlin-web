import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageHeader } from "@/components/ui/page-header";
import { ProductExplorer } from "@/components/ui/product-explorer";
import { CtaBand } from "@/components/sections/cta-band";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Farm Machinery for Export",
  description:
    "Browse 25–300 HP tractors, implements, corn harvesters, walking tractors, tillers and diesel engines. Filter by line or power, then build one quote list.",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Machines / Full range"
        title="Machines for every stage of the season."
        lede="25–300 HP tractors, eight implement types, corn harvesters, walking tractors and tillers. Filter by line or power, then add the machines you need to one quote list."
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Machines" },
            ]}
          />
        }
      >
        <div
          className="mt-7 flex flex-wrap gap-2"
          data-reveal
          style={{ ["--reveal-delay" as string]: "180ms" }}
        >
          <span className="chip">
            <span className="chip-dot" />
            Quotation in English
          </span>
          <span className="chip">OEM / ODM</span>
          <span className="chip">Spare-parts support</span>
          <Link href="/contact/" className="chip">
            Can&apos;t find a model?
            <ArrowUpRight size={12} />
          </Link>
        </div>
      </PageHeader>

      <ProductExplorer />
      <CtaBand />
    </>
  );
}
