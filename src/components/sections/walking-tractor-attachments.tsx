import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { walkingTractorAttachments } from "@/content/walking-tractor-attachments";

/*
 * Auto-scrolling strip of implement cutouts. The list is rendered twice so
 * the track can loop seamlessly; the duplicate is hidden from assistive
 * technology. Animation pauses on hover, and reduced-motion users get a
 * normal horizontal scroller instead of the marquee.
 */
export function WalkingTractorAttachments() {
  return (
    <section className="section border-b border-line bg-panel/20">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl" data-reveal>
            <span className="eyebrow">Attachments &amp; implements</span>
            <h2 className="h2 mt-5 text-ink">One chassis. More field work.</h2>
            <p className="lede mt-5">
              Ploughs, tillers, seeders, harvesters and pumps that work with the
              101, 121 and 151 walking tractors. Send the job — we confirm the
              mounting, drive and belt or PTO setup for your model.
            </p>
          </div>
          <Link
            href="/contact/"
            className="arrow-link shrink-0"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            Ask about implement matching
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="implement-marquee mt-12">
        <div className="implement-track py-1">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="implement-group"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {walkingTractorAttachments.map((item, index) => (
                <li key={item.src} className="w-[212px] shrink-0 sm:w-[264px]">
                  <figure className="group border border-line bg-panel transition-colors duration-300 hover:border-orange/50">
                    <div className="plate aspect-square">
                      <Image
                        src={item.src}
                        alt={copy === 0 ? item.alt : ""}
                        fill
                        sizes="(min-width: 640px) 264px, 212px"
                        className="object-contain p-3 transition duration-700 group-hover:scale-[1.05] sm:p-5"
                      />
                      <span className="absolute left-3 top-3 z-10 font-mono text-[10px] tracking-[0.16em] text-[#f2efe8]/35">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <figcaption className="flex items-center justify-between gap-3 border-t border-line px-3.5 py-3">
                      <span className="text-[13px] font-medium leading-snug text-ink">
                        {item.name}
                      </span>
                      <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                        {item.tag}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="shell mt-7">
        <p className="text-[11px] leading-relaxed text-faint">
          Representative implements. Compatibility, mounting points and drive
          configuration are confirmed for your chassis in the quotation.
        </p>
      </div>
    </section>
  );
}
