import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroCursorGrid } from "@/components/sections/hero-cursor-grid";
import { HeroCutout } from "@/components/sections/hero-cutout";
import { home } from "@/content/copy";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="hero-grid-mask" aria-hidden="true">
        <div className="hero-grid hero-grid-animated" aria-hidden="true" />
        <HeroCursorGrid radius={230} maxOpacity={0.85} />
      </div>
      <div
        className="hero-glow -right-[20%] -top-[30%]"
        aria-hidden="true"
      />

      <div className="shell relative z-10 grid min-h-[calc(100vh-76px)] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-7">
          <p className="eyebrow">
            <span className="sm:hidden">{home.hero.eyebrowMobile}</span>
            <span className="hidden sm:inline">{home.hero.eyebrow}</span>
          </p>
          <h1 className="display mt-6">
            Machinery that{" "}
            <span className="text-gradient">{home.hero.highlight}</span>
          </h1>
          <p className="lede mt-7 max-w-xl">
            <span className="sm:hidden">{home.hero.ledeMobile}</span>
            <span className="hidden sm:inline">{home.hero.lede}</span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/products/"
              className="btn btn-primary w-full sm:w-auto"
            >
              {home.hero.primaryCta}
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact/"
              className="btn btn-secondary w-full sm:w-auto"
            >
              {home.hero.secondaryCta}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2">
            {home.hero.chips.map((chip) => (
              <span
                key={chip}
                className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
              >
                <span className="h-1 w-1 rounded-full bg-orange" />
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <HeroCutout
            src={home.hero.image.src}
            alt={home.hero.image.alt}
            caption={home.hero.image.caption}
            meta={home.hero.image.meta}
          />
        </div>
      </div>

      <div className="shell relative z-10 border-t border-line/70 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          <span>{site.legalName}</span>
          <span>Linyi · Shandong · China</span>
        </div>
      </div>
    </section>
  );
}
