import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/copy";

export function Markets() {
  return (
    <section className="section">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={home.markets.eyebrow}
            title={home.markets.heading}
            lede={home.markets.lede}
          />
          <Link
            href="/contact/"
            className="arrow-link mt-8 inline-flex"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            Tell us where you farm
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-line">
            {home.markets.regions.map((region, index) => (
              <div
                key={region.name}
                className="group grid gap-4 border-b border-line py-7 transition-colors duration-300 hover:bg-panel/40 sm:grid-cols-12 sm:gap-6"
                data-reveal
                style={{
                  ["--reveal-delay" as string]: `${index * 70}ms`,
                }}
              >
                <div className="sm:col-span-5">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-orange">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-medium text-ink transition group-hover:text-orange">
                    {region.name}
                  </h3>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-sm leading-relaxed text-muted">
                    {region.body}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {region.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-faint"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 py-6">
              <p className="text-sm text-muted">
                Outside these markets? Send the requirement and we will confirm
                what is possible.
              </p>
              <Link
                href="/contact/"
                className="card-arrow shrink-0 text-muted transition hover:text-orange"
                aria-label="Contact Guanjinlin"
              >
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
