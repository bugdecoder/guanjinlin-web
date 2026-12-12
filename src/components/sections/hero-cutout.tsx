"use client";

/*
 * HeroCutout — homepage range cutout with a cursor-reactive hover treatment:
 * a slow parallax tilt, a soft spotlight that follows the pointer, and a lift
 * with a warm colour lift. All motion is driven by CSS variables so pointer
 * movement never re-renders React.
 */
import Image from "next/image";
import { useRef, type PointerEvent } from "react";

export interface HeroCutoutProps {
  src: string;
  alt: string;
  caption: string;
  meta: string;
}

export function HeroCutout({ src, alt, caption, meta }: HeroCutoutProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    stage.style.setProperty("--mx", (x - 0.5).toFixed(3));
    stage.style.setProperty("--my", (y - 0.5).toFixed(3));
    stage.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    stage.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  }

  function resetPointer() {
    const stage = stageRef.current;
    if (!stage) return;

    stage.style.setProperty("--mx", "0");
    stage.style.setProperty("--my", "0");
    stage.style.setProperty("--gx", "50%");
    stage.style.setProperty("--gy", "50%");
  }

  return (
    <div
      ref={stageRef}
      className="hero-cutout-stage relative mx-auto w-full max-w-[480px] lg:mx-0 lg:-ml-[5%] lg:w-[110%] lg:max-w-none"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >
      <div className="hero-cutout-glow" aria-hidden="true" />
      <Image
        src={src}
        alt={alt}
        width={1400}
        height={1400}
        preload
        sizes="(min-width: 1024px) 40vw, (min-width: 640px) 440px, 100vw"
        className="hero-cutout-image relative z-[1] h-auto w-full"
      />
      <div className="mt-6 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em]">
        <span className="flex items-center gap-2 text-faint">
          <span className="hero-cutout-dot h-1 w-1 rounded-full bg-orange" />
          {caption}
        </span>
        <span className="hero-cutout-meta text-muted">{meta}</span>
      </div>
    </div>
  );
}
