import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroCursorGrid } from "@/components/sections/hero-cursor-grid";
import { home } from "@/content/copy";
import { site, whatsappHref } from "@/content/site";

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
          <div className="absolute -inset-6 border border-line/60" aria-hidden="true" />
          <div className="relative border border-line-strong bg-panel p-2">
            <div className="plate aspect-[4/3]">
              <Image
                src="/images/products/sd3004.webp"
                alt={home.hero.imageAlt}
                fill
                preload
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-contain p-2 sm:p-3"
              />
              <span className="absolute left-3 top-3 z-10 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f2efe8]">
                SD3004 · Flagship
              </span>
              <span className="absolute bottom-3 right-3 z-10 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f2efe8]/55">
                300 HP · 4WD
              </span>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 border border-line bg-bg/95 px-4 py-3 backdrop-blur sm:-left-5">
            <p className="label">Tractor range</p>
            <p className="mt-1 font-mono text-xl text-ink sm:text-2xl">
              25–300 <span className="text-sm text-orange">HP</span>
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -right-3 top-6 hidden border border-line bg-bg/95 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur transition hover:border-orange hover:text-orange sm:block"
          >
            WhatsApp us
          </a>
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
