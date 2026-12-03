import { site } from "@/content/site";

export interface InquiryLine {
  name: string;
  model?: string;
  qty: number;
}

export interface InquiryData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  country?: string;
  message?: string;
  lines?: InquiryLine[];
  source?: string;
}

export function buildInquiryBody(data: InquiryData): string {
  const lines: string[] = [
    `Name: ${data.name}`,
    data.company ? `Company: ${data.company}` : "",
    `Email: ${data.email}`,
    data.phone ? `Phone / WhatsApp: ${data.phone}` : "",
    data.country ? `Country: ${data.country}` : "",
    data.source ? `Source: ${data.source}` : "",
    "",
  ].filter(Boolean);

  if (data.lines && data.lines.length > 0) {
    lines.push("Machines:");
    for (const line of data.lines) {
      const model =
        line.model && line.model !== line.name ? ` (${line.model})` : "";
      lines.push(`- ${line.name}${model} × ${line.qty}`);
    }
    lines.push("");
  }

  if (data.message) {
    lines.push("Message:");
    lines.push(data.message);
  }

  return lines.join("\n").trim();
}

export function mailtoFor(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappFor(body: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;
}
