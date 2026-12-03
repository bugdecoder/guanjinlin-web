import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { about } from "@/content/copy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Independent exporter in Linyi, Shandong, supplying 25–300 HP tractors, implements, harvesters and tillers to dealers and farms in Africa, Southeast Asia and the Middle East.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={about.eyebrow}
        title={about.title}
        lede={about.intro[0]}
      />

      <section className="section-tight">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow" data-reveal>
              Our model
            </p>
            <div className="mt-6 space-y-5" data-reveal>
              {about.intro.slice(1).map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-line pt-8" data-reveal>
              <p className="label">What we handle</p>
              <ul className="mt-4 space-y-3">
                {about.capabilities.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border border-orange/40 text-orange">
                      <Check size={12} />
                    </span>
                    <span className="text-sm leading-relaxed text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="plate aspect-[4/3]" data-reveal>
              <Image
                src="/images/products/sd604.webp"
                alt="Guanjinlin four-wheel tractor range"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain p-2"
              />
            </div>
            <div className="mt-4 border border-line bg-panel p-5" data-reveal>
              <p className="label">{about.location.heading}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {about.location.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-panel/20">
        <div className="shell">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="h2 mt-4 text-ink">Practical, not promotional.</h2>
          </div>
          <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
            {about.values.map((value, index) => (
              <div
                key={value.title}
                className="bg-bg p-6 transition-colors duration-300 hover:bg-panel-raised sm:p-8"
                data-reveal
                style={{
                  ["--reveal-delay" as string]: `${index * 70}ms`,
                }}
              >
                <span className="kicker-number">0{index + 1}</span>
                <h3 className="mt-5 text-lg font-medium text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
