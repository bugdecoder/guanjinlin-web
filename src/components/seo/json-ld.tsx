import { site } from "@/content/site";
import { getCategory } from "@/content/products";
import type { Product } from "@/lib/types";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Guanjinlin Machinery",
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/logo/guanjinlin-mark-512.png`,
        email: site.email,
        telephone: site.phoneHref,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Dong'anle Village, Tangtou Subdistrict, Hedong District",
          addressLocality: "Linyi",
          addressRegion: "Shandong",
          addressCountry: "CN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneHref,
          email: site.email,
          contactType: "sales",
          availableLanguage: ["English", "Chinese"],
        },
      }}
    />
  );
}

export function ProductJsonLd({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const images = (
    product.gallery?.length ? product.gallery : [product.image]
  ).map((image) => `${site.url}${image}`);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        sku: product.model,
        mpn: product.model,
        description: product.description,
        image: images,
        category: category?.name ?? "Agricultural machinery",
        brand: {
          "@type": "Brand",
          name: "Guanjinlin",
        },
        url: `${site.url}/products/${product.category}/${product.slug}/`,
        additionalProperty: product.specs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${site.url}${item.path}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({
  items,
}: {
  items: readonly { q: string; a: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }}
    />
  );
}
