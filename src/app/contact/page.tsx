import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { FaqList } from "@/components/ui/faq-list";
import { ContactForm } from "@/components/sections/contact-form";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { contact, faqItems } from "@/content/copy";
import { site, whatsappHref } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Send your machinery requirement to Guanjinlin: crop, soil, field size, tractor HP, quantity and destination port. English-speaking sales, reply within one business day.",
  path: "/contact/",
});

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address,
)}`;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        lede={contact.lede}
      />

      <section className="section-tight">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 border border-line bg-panel p-5 transition hover:border-orange hover:bg-panel-raised"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-line text-orange">
                  <MessageCircle size={18} />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink transition group-hover:text-orange">
                    {contact.channels.whatsapp}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {site.phoneDisplay}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-faint">
                    {contact.channels.whatsappBody}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="ml-auto shrink-0 text-faint transition group-hover:text-orange"
                />
              </a>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-start gap-4 border border-line bg-panel p-5 transition hover:border-orange hover:bg-panel-raised"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-line text-orange">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-ink transition group-hover:text-orange">
                    {contact.channels.email}
                  </span>
                  <span className="mt-1 block break-all text-sm text-muted">
                    {site.email}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-faint">
                    {contact.channels.emailBody}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="ml-auto shrink-0 text-faint transition group-hover:text-orange"
                />
              </a>

              <a
                href={`tel:${site.phoneHref}`}
                className="group flex items-start gap-4 border border-line bg-panel p-5 transition hover:border-orange hover:bg-panel-raised"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-line text-orange">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink transition group-hover:text-orange">
                    {contact.channels.phone}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {site.phoneDisplay}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-faint">
                    {contact.channels.phoneBody}
                  </span>
                </span>
              </a>

              <div className="border border-line bg-panel p-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-line text-orange">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {contact.channels.address}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {site.address}
                    </p>
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arrow-link mt-3 text-xs"
                    >
                      Open in Google Maps
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-xs text-faint">
                  <Clock size={13} />
                  {site.hours}
                </div>
              </div>
            </div>

            <div className="mt-4 border border-orange/25 bg-orange-soft p-5">
              <p className="text-sm font-medium text-ink">
                {contact.dealers.heading}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {contact.dealers.body}
              </p>
              <Link href="/products/" className="arrow-link mt-4 text-xs">
                See the full range
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section border-t border-line bg-panel/20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Questions</p>
            <h2 className="h2 mt-4 text-ink">
              Before you send the inquiry.
            </h2>
            <p className="lede mt-4">
              The more detail you include, the faster we can confirm a model,
              price and shipping option.
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqList items={faqItems} />
          </div>
        </div>
      </section>

      <FaqJsonLd items={faqItems} />
    </>
  );
}
