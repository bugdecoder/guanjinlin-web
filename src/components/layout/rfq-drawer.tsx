"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { contact } from "@/content/copy";
import { products, productHref } from "@/content/products";
import { site } from "@/content/site";
import { buildInquiryBody, mailtoFor, whatsappFor } from "@/lib/inquiry";
import { useRfq } from "@/components/layout/rfq-provider";

type Status = "idle" | "submitting" | "sent" | "fallback" | "error";

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  note: "",
};

export function RfqDrawer() {
  const { open, setOpen, items, count, setQty, remove, clear } = useRfq();
  const panelRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    panel?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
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
      previousFocus?.focus();
    };
  }, [open, setOpen]);

  const update = (key: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const lines = items
    .map((item) => {
      const product = products.find((entry) => entry.slug === item.slug);
      return product
        ? { name: product.name, model: product.model, qty: item.qty }
        : null;
    })
    .filter((line): line is { name: string; model: string; qty: number } =>
      Boolean(line),
    );

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const formElement = event.currentTarget;
    const honeypot = (
      formElement.elements.namedItem("website") as HTMLInputElement | null
    )?.value;
    if (honeypot) {
      setStatus("sent");
      return;
    }

    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.country.trim()) {
      setError(contact.form.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(contact.form.invalidEmail);
      return;
    }

    const body = buildInquiryBody({
      name: form.name,
      email: form.email,
      company: form.company,
      phone: form.phone,
      country: form.country,
      message: form.note,
      lines,
      source: "RFQ list",
    });

    if (site.formEndpoint) {
      setStatus("submitting");
      try {
        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            type: "RFQ",
            name: form.name,
            company: form.company,
            email: form.email,
            phone: form.phone,
            country: form.country,
            message: body,
            items,
          }),
        });
        if (!response.ok) throw new Error("Request failed");
        setStatus("sent");
        setForm(initialForm);
        clear();
      } catch {
        setError(contact.form.errorBody);
        setStatus("error");
      }
      return;
    }

    setMailto(mailtoFor("Machinery quote request — Guanjinlin", body));
    setWhatsapp(whatsappFor(body));
    setStatus("fallback");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        aria-label="Close quote list"
        className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-[2px]"
        onClick={() => setOpen(false)}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your quote list"
        tabIndex={-1}
        className="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col border-l border-line bg-bg shadow-2xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="label">Quote list</p>
            <h2 className="mt-1 text-lg font-medium text-ink">
              {count} {count === 1 ? "machine" : "machines"} selected
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center border border-line text-muted transition hover:border-orange hover:text-orange"
            aria-label="Close quote list"
          >
            <X size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center gap-5 py-16">
              <div className="grid h-12 w-12 place-items-center border border-line text-faint">
                <Plus size={20} />
              </div>
              <div>
                <p className="text-base font-medium text-ink">
                  Your quote list is empty.
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  Add machines from the product pages, then send one inquiry with
                  the full list.
                </p>
              </div>
              <Link
                href="/products/"
                onClick={() => setOpen(false)}
                className="btn btn-secondary btn-small"
              >
                Browse machines
                <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div>
              {items.map((item) => {
                const product = products.find(
                  (entry) => entry.slug === item.slug,
                );
                if (!product) return null;
                return (
                  <div
                    key={item.slug}
                    className="flex gap-3 border-b border-line py-4"
                  >
                    <Link
                      href={productHref(product)}
                      onClick={() => setOpen(false)}
                      className="relative h-16 w-20 shrink-0 overflow-hidden border border-line bg-panel"
                      aria-label={`View ${product.name}`}
                    >
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={productHref(product)}
                        onClick={() => setOpen(false)}
                        className="line-clamp-2 text-sm font-medium text-ink transition hover:text-orange"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-faint">
                        {product.model}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center border border-line">
                          <button
                            type="button"
                            onClick={() => setQty(product.slug, item.qty - 1)}
                            className="grid h-8 w-8 place-items-center text-muted transition hover:text-orange"
                            aria-label={`Decrease quantity for ${product.name}`}
                          >
                            <Minus size={12} />
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={999}
                            value={item.qty}
                            onChange={(event) =>
                              setQty(product.slug, Number(event.target.value))
                            }
                            className="h-8 w-10 border-x border-line bg-transparent text-center font-mono text-xs text-ink outline-none"
                            aria-label={`Quantity for ${product.name}`}
                          />
                          <button
                            type="button"
                            onClick={() => setQty(product.slug, item.qty + 1)}
                            className="grid h-8 w-8 place-items-center text-muted transition hover:text-orange"
                            aria-label={`Increase quantity for ${product.name}`}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(product.slug)}
                          className="text-faint transition hover:text-orange"
                          aria-label={`Remove ${product.name} from quote list`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line bg-panel/60 px-5 py-5">
            {status === "sent" ? (
              <div className="space-y-4" role="status">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-orange/40 text-orange">
                    <Check size={16} />
                  </span>
                  <div>
                    <p className="font-medium text-ink">
                      {contact.form.successTitle}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {contact.form.successBody}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setOpen(false);
                  }}
                  className="btn btn-secondary btn-small w-full"
                >
                  Close
                </button>
              </div>
            ) : status === "fallback" ? (
              <div className="space-y-4" role="status">
                <div>
                  <p className="font-medium text-ink">
                    {contact.form.fallbackTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {contact.form.fallbackBody}
                  </p>
                </div>
                <div className="grid gap-2">
                  <a
                    href={mailto}
                    className="btn btn-primary btn-small w-full"
                  >
                    <Mail size={15} />
                    {contact.form.fallbackEmail}
                  </a>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-small w-full"
                  >
                    <MessageCircle size={15} />
                    {contact.form.fallbackWhatsApp}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-xs text-faint underline-offset-4 transition hover:text-ink hover:underline"
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-3">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="field-label" htmlFor="rfq-name">
                      {contact.form.name}
                    </label>
                    <input
                      id="rfq-name"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="rfq-email">
                      {contact.form.email}
                    </label>
                    <input
                      id="rfq-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="rfq-company">
                      {contact.form.company}
                    </label>
                    <input
                      id="rfq-company"
                      name="company"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(event) => update("company", event.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="rfq-country">
                      {contact.form.country}
                    </label>
                    <input
                      id="rfq-country"
                      name="country"
                      required
                      autoComplete="country-name"
                      value={form.country}
                      onChange={(event) => update("country", event.target.value)}
                      className="field"
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label" htmlFor="rfq-phone">
                    {contact.form.phone}
                  </label>
                  <input
                    id="rfq-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    className="field"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="rfq-note">
                    Destination, quantity or configuration notes
                  </label>
                  <textarea
                    id="rfq-note"
                    name="note"
                    value={form.note}
                    onChange={(event) => update("note", event.target.value)}
                    className="field min-h-[76px]"
                    placeholder="Destination port, quantity, tractor HP or special requirements."
                  />
                </div>
                {error && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 border border-orange/30 bg-orange-soft px-3 py-2 text-xs leading-relaxed text-orange"
                  >
                    <AlertCircle size={14} className="mt-0.5 shrink-0" />
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending…" : "Send quote request"}
                  <ArrowRight size={15} />
                </button>
                <p className="text-center text-[11px] leading-relaxed text-faint">
                  No payment is taken here. We confirm price, lead time and
                  shipping by email.
                </p>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
