import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems, home } from "@/content/copy";

export function FaqSection() {
  return (
    <section id="faq" className="section border-y border-line bg-panel/20">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={home.faq.eyebrow}
            title={home.faq.heading}
            lede={home.faq.lede}
          />
          <Link
            href="/contact/"
            className="arrow-link mt-8 inline-flex"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            Ask your question
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="lg:col-span-7" data-reveal>
          <FaqList items={faqItems} />
        </div>
      </div>
    </section>
  );
}
