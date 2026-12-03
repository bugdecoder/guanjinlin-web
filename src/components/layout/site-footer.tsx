import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { categories, categoryHref } from "@/content/products";
import { site, whatsappHref } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-panel/40">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Independent exporter and representative of selected agricultural
              machinery manufacturers. Tractors, implements, harvesters and
              tillers — specified for the market and shipped export-ready.
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              Linyi, Shandong · China
            </p>
            <Link
              href="/contact/"
              className="arrow-link mt-8 inline-flex border-b border-line pb-1"
            >
              Start a quote
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="lg:col-span-3">
            <p className="label">Machines</p>
            <ul className="mt-5 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={categoryHref(category)}
                    className="text-sm text-muted transition hover:text-orange"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="label">Company</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <Link
                  href="/about/"
                  className="text-sm text-muted transition hover:text-orange"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-sm text-muted transition hover:text-orange"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-sm text-muted transition hover:text-orange"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="text-sm text-muted transition hover:text-orange"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms/"
                  className="text-sm text-muted transition hover:text-orange"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="label">Contact</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="flex items-start gap-2 text-sm text-muted transition hover:text-orange"
                >
                  <Phone size={14} className="mt-0.5 shrink-0" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2 break-all text-sm text-muted transition hover:text-orange"
                >
                  <Mail size={14} className="mt-0.5 shrink-0" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-sm text-muted transition hover:text-orange"
                >
                  <span className="mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                  </span>
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy/" className="transition hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="transition hover:text-ink">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
