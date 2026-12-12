import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { YouTubeEmbed } from "@/components/ui/youtube-embed";
import {
  harvesterDetailImages,
  harvesterVideo,
} from "@/content/harvester-media";

/*
 * Detail cutouts and field footage for the corn harvester pages. The left
 * mosaic defines the row height; the video panel stretches to match it.
 */
export function HarvesterMedia({
  productSlug,
  productName,
}: {
  productSlug: string;
  productName: string;
}) {
  const images = harvesterDetailImages[productSlug];
  if (!images?.length) return null;

  const [mainImage, ...detailImages] = images;

  return (
    <section className="section border-b border-line">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          {detailImages.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <figure className="plate relative aspect-[16/9] sm:col-span-2">
                <Image
                  src={mainImage}
                  alt={`${productName} — detail view 1`}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-contain p-2 sm:p-3"
                />
                <span className="absolute left-3 top-3 z-10 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f2efe8]">
                  01 / {String(images.length).padStart(2, "0")}
                </span>
              </figure>

              {detailImages.map((image, index) => (
                <figure key={image} className="plate relative aspect-[4/3]">
                  <Image
                    src={image}
                    alt={`${productName} — detail view ${index + 2}`}
                    fill
                    sizes="(min-width: 1024px) 29vw, 100vw"
                    className="object-contain p-2 sm:p-3"
                  />
                  <span className="absolute left-3 top-3 z-10 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f2efe8]">
                    {String(index + 2).padStart(2, "0")} /{" "}
                    {String(images.length).padStart(2, "0")}
                  </span>
                </figure>
              ))}
            </div>
          ) : (
            <figure className="plate relative aspect-square">
              <Image
                src={mainImage}
                alt={`${productName} — detail view`}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-contain p-2 sm:p-3"
              />
            </figure>
          )}
        </div>

        <div className="relative lg:col-span-5">
          <div className="lg:absolute lg:inset-0">
            <div className="mx-auto flex h-full w-full max-w-[420px] flex-col border border-line-strong bg-panel p-2">
              <div className="flex items-center justify-between gap-3 px-1 pb-2 pt-0.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  {harvesterVideo.label}
                </span>
                <a
                  href={harvesterVideo.href}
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
                  <YouTubeEmbed
                    videoId={harvesterVideo.id}
                    title={harvesterVideo.title}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
