import type { Metadata } from "next";
import { CategoryGrid } from "@/components/sections/category-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Hero } from "@/components/sections/hero";
import { Markets } from "@/components/sections/markets";
import { Process } from "@/components/sections/process";
import { StatsBar } from "@/components/sections/stats-bar";
import { WhyUs } from "@/components/sections/why-us";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { faqItems } from "@/content/copy";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

const homeTitle =
  "Tractors, Implements & Harvesters for Export | Guanjinlin";
const homeDescription =
  "Independent exporter of 25–300 HP tractors, implements, corn harvesters and tillers for dealers and farms in Africa, Southeast Asia and the Middle East.";

export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: homeDescription,
    path: "/",
  }),
  title: { absolute: homeTitle },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <CategoryGrid />
      <FeaturedProducts />
      <WhyUs />
      <Process />
      <Markets />
      <FaqSection />
      <CtaBand />
      <FaqJsonLd items={faqItems} />
    </>
  );
}
