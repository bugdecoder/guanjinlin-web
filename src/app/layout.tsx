import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RfqProvider } from "@/components/layout/rfq-provider";
import { RfqDrawer } from "@/components/layout/rfq-drawer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { MotionObserver } from "@/components/layout/motion-observer";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Guanjinlin Machinery — Agricultural Machinery Exporter",
    template: "%s | Guanjinlin",
  },
  description: site.description,
  applicationName: "Guanjinlin Machinery",
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: "Guanjinlin Machinery",
    title: "Guanjinlin Machinery — Agricultural Machinery Exporter",
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Guanjinlin Machinery — tractors, implements and harvesters for export",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guanjinlin Machinery — Agricultural Machinery Exporter",
    description: site.description,
    images: ["/og.png"],
  },
  category: "agricultural machinery",
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <RfqProvider>
          <SiteHeader />
          <main id="main" className="pt-[76px]">
            {children}
          </main>
          <SiteFooter />
          <RfqDrawer />
          <WhatsAppButton />
        </RfqProvider>
        <MotionObserver />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
