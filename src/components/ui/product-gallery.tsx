"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const list = images.length > 0 ? images : ["/images/placeholder.svg"];
  const current = list[Math.min(active, list.length - 1)];

  return (
    <div>
      <div className="plate group">
        <Image
          src={current}
          alt={alt}
          fill
          preload
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-contain p-2 transition duration-700 group-hover:scale-[1.035] sm:p-3"
        />
        <span className="absolute bottom-3 right-3 z-10 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#f2efe8]">
          Made to order
        </span>
      </div>

      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {list.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`relative aspect-[4/3] overflow-hidden border bg-panel transition ${
                index === active
                  ? "border-orange"
                  : "border-line hover:border-line-strong"
              }`}
              aria-label={`View image ${index + 1} of ${alt}`}
              aria-current={index === active}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="120px"
                className="object-contain p-1.5"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
