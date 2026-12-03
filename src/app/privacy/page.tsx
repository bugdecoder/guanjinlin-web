import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { legal } from "@/content/copy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Guanjinlin collects, uses and protects the information you send through this website.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return <LegalPage doc={legal.privacy} />;
}
