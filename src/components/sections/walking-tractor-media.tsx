import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { YouTubeEmbed } from "@/components/ui/youtube-embed";
import { walkingTractorMedia } from "@/content/copy";

/*
 * Range cutout on the left, field footage on the right. Shown on every
 * Walking Tractors product page, below the specifications.
 */
export function WalkingTractorMedia() {
  const { image, video } = walkingTractorMedia;

  return (
    <section className="section border-b border-line">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="relative border border-line-strong bg-panel p-2">
            <div className="flex items-center justify-between gap-3 px-1 pb-2 pt-0.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                {image.label}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                {image.meta}
              </span>
            </div>
            <div className="plate aspect-square">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-contain p-1 sm:p-2"
              />
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="lg:absolute lg:inset-0">
            <div className="mx-auto flex h-full w-full max-w-[420px] flex-col border border-line-strong bg-panel p-2">
              <div className="flex items-center justify-between gap-3 px-1 pb-2 pt-0.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  {video.label}
                </span>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition hover:text-orange"
                >
                  YouTube
                  <ArrowUpRight size={10} />
                </a>
              </div>
              <div className="flex-1 lg:flex lg:min-h-0 lg:items-center lg:justify-center">
                <div className="plate aspect-[9/16] w-full lg:h-full lg:w-auto">
                  <YouTubeEmbed videoId={video.id} title={video.title} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
