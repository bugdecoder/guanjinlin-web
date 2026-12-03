"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ClipboardList,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { useRfq } from "@/components/layout/rfq-provider";
import { categories, categoryHref } from "@/content/products";
import { site, whatsappHref } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const { count, setOpen } = useRfq();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = mobileMenuRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () => {
      const items = Array.from(
        menu?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ??
          [],
      );
      return [menuButtonRef.current, ...items].filter(
        (element): element is HTMLElement => Boolean(element),
      );
    };

    menu?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!productsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProductsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [productsOpen]);

  useEffect(() => {
    if (!productsOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [productsOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="site-header"
      data-scrolled={scrolled || menuOpen ? "true" : "false"}
    >
      <div className="shell flex h-[76px] items-center justify-between gap-4">
        <Logo
          onClick={() => {
            setMenuOpen(false);
            setProductsOpen(false);
          }}
        />

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className="nav-link"
            data-active={isActive("/") ? "true" : "false"}
            aria-current={isActive("/") ? "page" : undefined}
          >
            Home
          </Link>
          <div
            ref={productsRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className="nav-link"
              data-active={isActive("/products") ? "true" : "false"}
              aria-expanded={productsOpen}
              aria-controls="machines-menu"
              onClick={() => setProductsOpen((current) => !current)}
            >
              Machines
              <ChevronDown
                size={13}
                className={`transition-transform duration-300 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {productsOpen && (
              <div
                id="machines-menu"
                className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
              >
                <div className="w-[440px] border border-line bg-panel p-3 shadow-2xl">
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={categoryHref(category)}
                        className="group flex flex-col gap-1 border border-transparent px-3 py-2.5 transition hover:border-line hover:bg-panel-raised"
                        onClick={() => setProductsOpen(false)}
                      >
                        <span className="text-sm text-ink transition group-hover:text-orange">
                          {category.name}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-faint">
                          {category.range}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/products/"
                    className="mt-2 flex items-center justify-between border-t border-line px-3 pt-3 text-xs text-muted transition hover:text-orange"
                    onClick={() => setProductsOpen(false)}
                  >
                    View all machines
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link
            href="/about/"
            className="nav-link"
            data-active={isActive("/about") ? "true" : "false"}
            aria-current={isActive("/about") ? "page" : undefined}
          >
            About
          </Link>
          <Link
            href="/contact/"
            className="nav-link"
            data-active={isActive("/contact") ? "true" : "false"}
            aria-current={isActive("/contact") ? "page" : undefined}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 w-10 place-items-center border border-line text-muted transition hover:border-orange hover:text-orange sm:grid"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={17} />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative hidden h-10 items-center gap-2 border border-line px-3 text-xs text-muted transition hover:border-orange hover:text-orange sm:flex"
            aria-label={`Open quote list, ${count} ${count === 1 ? "machine" : "machines"} selected`}
          >
            <ClipboardList size={16} />
            <span className="font-mono text-[11px]">RFQ</span>
            {count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center bg-orange px-1 font-mono text-[10px] text-[#180b03]">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
          <Link
            href="/contact/"
            className="btn btn-primary btn-small hidden md:inline-flex"
          >
            Get a quote
            <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative grid h-10 w-10 place-items-center border border-line text-muted transition hover:border-orange hover:text-orange sm:hidden"
            aria-label={`Open quote list, ${count} ${count === 1 ? "machine" : "machines"} selected`}
          >
            <ClipboardList size={17} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center bg-orange px-1 font-mono text-[9px] text-[#180b03]">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="grid h-10 w-10 place-items-center border border-line text-muted transition hover:border-orange hover:text-orange lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="mobile-menu fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto border-t border-line bg-bg lg:hidden"
        >
          <div className="shell flex min-h-full flex-col py-7">
            <nav className="flex flex-col divide-y divide-line" aria-label="Mobile navigation">
              {site.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-lg text-ink"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  <ArrowUpRight size={17} className="text-faint" />
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <p className="label">Machines</p>
              <div className="mt-3 grid gap-1">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={categoryHref(category)}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border border-line px-4 py-3 transition hover:border-orange"
                  >
                    <span className="text-sm text-ink">{category.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-faint">
                      {category.range}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-auto space-y-3 pt-10">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted"
              >
                <MessageCircle size={15} className="text-orange" />
                WhatsApp {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block text-sm text-muted"
              >
                {site.email}
              </a>
              <Link
                href="/contact/"
                onClick={() => setMenuOpen(false)}
                className="btn btn-primary w-full"
              >
                Get a quote
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
