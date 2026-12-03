import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function clampDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max + 1);
  const sentenceEnd = Math.max(
    slice.lastIndexOf(". "),
    slice.lastIndexOf("! "),
    slice.lastIndexOf("? "),
  );
  if (sentenceEnd >= 70) return clean.slice(0, sentenceEnd + 1).trim();
  const space = clean.lastIndexOf(" ", max);
  return `${clean.slice(0, space > 0 ? space : max).trim()}…`;
}

export function pageMetadata({
  title,
  description,
  path,
  image = "/og.png",
  type = "website",
}: PageMetaInput): Metadata {
  const url = `${site.url}${path}`;
  const metaDescription = clampDescription(description);
  return {
    title,
    description: metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: metaDescription,
      url,
      siteName: `${site.name} Machinery`,
      locale: "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metaDescription,
      images: [image],
    },
  };
}

export function absoluteUrl(path: string): string {
  return `${site.url}${path}`;
}
