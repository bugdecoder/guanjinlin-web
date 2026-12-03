export const site = {
  name: "Guanjinlin",
  legalName: "Linyi Guanjinlin Machinery Equipment Co., Ltd.",
  shortName: "GUANJINLIN",
  tagline: "Agricultural machinery, export-ready.",
  description:
    "Guanjinlin is an independent exporter and manufacturer representative supplying 25–300 HP tractors, farm implements, corn harvesters and tillers to dealers and farms across Africa, Southeast Asia and the Middle East.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://guanjinlinmachinery.com",
  email: "tomjisdly@foxmail.com",
  phoneDisplay: "+86 159 5399 8398",
  phoneHref: "+8615953998398",
  whatsapp: "8615953998398",
  whatsappMessage:
    "Hello Guanjinlin, I'm interested in your agricultural machinery. Could you send me a quote?",
  address:
    "Dong'anle Village, Tangtou Subdistrict, Hedong District, Linyi City, Shandong, China",
  addressZh: "山东省临沂市河东区汤头街道东安乐村",
  hours: "Mon–Sat · 08:30–18:00 (GMT+8)",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  nav: [
    { label: "Home", href: "/" },
    { label: "Machines", href: "/products/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;
