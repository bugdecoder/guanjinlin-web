import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you requested could not be found. Browse the Guanjinlin machinery range or contact us for a quote.",
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="shell max-w-2xl">
        <p className="eyebrow">404</p>
        <h1 className="h2 mt-5 text-ink">This page is not in the field.</h1>
        <p className="lede mt-5">
          The link may be old, or the machine may have moved. Browse the current
          range or send your requirement directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/products/" className="btn btn-primary">
            Browse machines
            <ArrowUpRight size={15} />
          </Link>
          <Link href="/contact/" className="btn btn-secondary">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
