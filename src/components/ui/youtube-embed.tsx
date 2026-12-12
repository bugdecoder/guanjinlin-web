"use client";

/*
 * YouTubeEmbed — privacy-enhanced YouTube player for product footage.
 *
 * Autoplays muted and loops like a product reel. If the visitor prefers reduced
 * motion, the player loads without autoplay so they can press play themselves.
 */
import { useEffect, useState } from "react";

export interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

export function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAutoplay(!query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: "1",
    loop: "1",
    playlist: videoId,
    playsinline: "1",
    rel: "0",
    iv_load_policy: "3",
  });

  return (
    <iframe
      className="absolute inset-0 z-[1] h-full w-full border-0"
      src={`https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
