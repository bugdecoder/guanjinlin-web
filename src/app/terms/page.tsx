import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { legal } from "@/content/copy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Terms that apply to the use of the Guanjinlin Machinery website and the information published on it.",
  path: "/terms/",
});

export default function TermsPage() {
  return <LegalPage doc={legal.terms} />;
}
