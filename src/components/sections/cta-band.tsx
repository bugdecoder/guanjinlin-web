import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { home } from "@/content/copy";
import { whatsappHref } from "@/content/site";

export function CtaBand() {
  return (
    <section className="section">
      <div className="shell">
        <div
          className="relative overflow-hidden border border-line bg-panel px-6 py-12 sm:px-10 lg:px-16 lg:py-16"
          data-reveal
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18),transparent_65%)]"
            aria-hidden="true"
          />
          <div className="hero-grid opacity-40" aria-hidden="true" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow">{home.cta.eyebrow}</span>
              <h2 className="h2 mt-5 max-w-2xl text-ink">
                {home.cta.heading}
              </h2>
              <p className="lede mt-5">{home.cta.lede}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:max-w-sm lg:col-span-4 lg:max-w-none">
              <Link href="/contact/" className="btn btn-primary w-full">
                {home.cta.primary}
                <ArrowRight size={16} />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary w-full"
              >
                <MessageCircle size={16} />
                {home.cta.secondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
