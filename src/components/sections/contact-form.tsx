"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
} from "lucide-react";
import { contact } from "@/content/copy";
import { categories } from "@/content/products";
import { site } from "@/content/site";
import { buildInquiryBody, mailtoFor, whatsappFor } from "@/lib/inquiry";

type Status = "idle" | "submitting" | "sent" | "fallback" | "error";

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  interest: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const update = (key: keyof typeof initial, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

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

    const message = [
      form.interest ? `Interested in: ${form.interest}` : "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n\n");

    const body = buildInquiryBody({
      name: form.name,
      email: form.email,
      company: form.company,
      phone: form.phone,
      country: form.country,
      message,
      source: "Contact form",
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
            type: "Contact",
            ...form,
            interest: form.interest,
            message: body,
          }),
        });
        if (!response.ok) throw new Error("Request failed");
        setStatus("sent");
        setForm(initial);
      } catch {
        setError(contact.form.errorBody);
        setStatus("error");
      }
      return;
    }

    setMailto(mailtoFor("Machinery inquiry — Guanjinlin", body));
    setWhatsapp(whatsappFor(body));
    setStatus("fallback");
  };

  if (status === "sent") {
    return (
      <div className="panel p-8" role="status">
        <span className="grid h-10 w-10 place-items-center border border-orange/40 text-orange">
          <Check size={19} />
        </span>
        <h3 className="mt-5 text-xl font-medium text-ink">
          {contact.form.successTitle}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          {contact.form.successBody}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-secondary btn-small mt-6"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div className="panel p-8" role="status">
        <h3 className="text-xl font-medium text-ink">
          {contact.form.fallbackTitle}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          {contact.form.fallbackBody}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={mailto} className="btn btn-primary">
            <Mail size={16} />
            {contact.form.fallbackEmail}
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <MessageCircle size={16} />
            {contact.form.fallbackWhatsApp}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-xs text-faint underline-offset-4 transition hover:text-ink hover:underline"
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="panel p-6 sm:p-8" noValidate>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="contact-name">
            {contact.form.name} *
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-email">
            {contact.form.email} *
          </label>
          <input
            id="contact-email"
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
          <label className="field-label" htmlFor="contact-company">
            {contact.form.company}
          </label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-country">
            {contact.form.country} *
          </label>
          <input
            id="contact-country"
            name="country"
            required
            autoComplete="country-name"
            value={form.country}
            onChange={(event) => update("country", event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-phone">
            {contact.form.phone}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            className="field"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="contact-interest">
            {contact.form.interest}
          </label>
          <select
            id="contact-interest"
            name="interest"
            value={form.interest}
            onChange={(event) => update("interest", event.target.value)}
            className="field"
          >
            <option value="">{contact.form.interestPlaceholder}</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
            <option value="Not sure">Not sure — help me choose</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="field-label" htmlFor="contact-message">
          {contact.form.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          className="field min-h-[140px]"
          placeholder={contact.form.messagePlaceholder}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 border border-orange/30 bg-orange-soft px-3 py-2.5 text-xs leading-relaxed text-orange"
        >
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[260px] text-[11px] leading-relaxed text-faint">
          {contact.form.note} By submitting, you agree to our{" "}
          <a href="/privacy/" className="text-muted underline underline-offset-2">
            privacy policy
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary shrink-0 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting"
            ? contact.form.submitting
            : contact.form.submit}
          <ArrowRight size={15} />
        </button>
      </div>
    </form>
  );
}
