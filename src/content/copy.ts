export const home = {
  hero: {
    eyebrow: "Independent exporter & manufacturer representative · Linyi, China",
    eyebrowMobile: "Independent exporter · Linyi, China",
    title: "Machinery that earns its keep.",
    highlight: "earns its keep",
    lede: "Guanjinlin sources and exports tractors, implements, harvesters and tillers for dealers and farms across Africa, Southeast Asia and the Middle East. Tell us the job — we will match the machine.",
    ledeMobile:
      "Export-ready tractors, implements, harvesters and tillers for farms across Africa, Southeast Asia and the Middle East.",
    primaryCta: "Browse machines",
    secondaryCta: "Request a quote",
    chips: ["25–300 HP tractors", "8+ implement types", "OEM / ODM", "Spare-parts support"],
    image: {
      src: "/images/hero/walking-tractor-range.webp",
      alt: "Guanjinlin walking tractor with matched ploughs, trailer, pump and tillers",
      caption: "Walking tractor range",
      meta: "8–22 HP",
    },
  },
  stats: {
    heading: "A range built around real farm work",
    items: [
      { display: "25–300", label: "HP tractor range" },
      { value: 20, suffix: "+", label: "Machine models" },
      { value: 8, suffix: "+", label: "Implement types" },
      { value: 6, suffix: "", label: "Product lines" },
    ],
  },
  categories: {
    eyebrow: "The range",
    heading: "One source. The whole field.",
    lede: "Walking tractors, diesel engines and corn harvesters lead the range, alongside 25–300 HP tractors and the implements to match. Choose a line to see the models and configurations.",
  },
  why: {
    eyebrow: "Why Guanjinlin",
    heading: "The specification comes before the badge.",
    lede: "We are an independent exporter and manufacturer representative. That means we can compare configurations across selected manufacturers instead of fitting your requirement to a single production line.",
    items: [
      {
        title: "Matched to the job",
        body: "Send your crop, soil, field size and budget. We shortlist the model and configuration instead of pushing one stock unit.",
      },
      {
        title: "Independent sourcing",
        body: "We compare configurations across selected manufacturers, so you get a machine that fits the work — not a badge.",
      },
      {
        title: "Export-ready support",
        body: "Quotation, packing, loading photos, documents and spare-parts planning handled in one thread.",
      },
      {
        title: "Parts before problems",
        body: "We plan wear parts and common spares with the order, so the machine keeps working after arrival.",
      },
    ],
  },
  featured: {
    eyebrow: "Popular configurations",
    heading: "Machines buyers ask for first.",
    lede: "A short list led by walking tractors, diesel engines and corn harvesters, with the tractor and tillage flagships alongside. Every machine can be configured for your market, linkage and working conditions.",
    cta: "View all machines",
  },
  process: {
    eyebrow: "How it works",
    heading: "From requirement to container.",
    lede: "A straightforward export process, with the details confirmed before production.",
    steps: [
      {
        title: "Tell us the job",
        body: "Market, crop, soil, field size, tractor HP and budget. Photos or a short video help.",
      },
      {
        title: "Get a matched quote",
        body: "Model shortlist, spec sheet, spare-parts list and delivered-price options.",
      },
      {
        title: "Build & inspect",
        body: "Production, pre-shipment checks and loading photos before the container leaves.",
      },
      {
        title: "Ship & support",
        body: "Documents, shipping coordination and spare-parts follow-up after arrival.",
      },
    ],
  },
  markets: {
    eyebrow: "Where we work",
    heading: "Specified for your terrain.",
    lede: "Different soils, crops and service conditions need different machines. We quote for the market, not just the catalog.",
    regions: [
      {
        name: "Africa",
        body: "Durable mechanical machines, simple maintenance and a practical spare-parts plan.",
        tags: ["Dryland", "Mixed farms", "Dealer stock"],
      },
      {
        name: "Southeast Asia",
        body: "Compact tractors, tillers and harvesters for paddy, orchard and mixed farms.",
        tags: ["Paddy", "Orchards", "Terraces"],
      },
      {
        name: "Middle East & Central Asia",
        body: "Higher-HP tractors and heavy-duty tillage for dryland and large fields.",
        tags: ["Large fields", "Tillage", "Contract work"],
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    heading: "Questions buyers ask.",
    lede: "If your question is not here, send it on WhatsApp — we answer in English.",
  },
  cta: {
    eyebrow: "Next step",
    heading: "Tell us what the machine needs to do.",
    lede: "Send the crop, soil, field size, tractor HP and destination port. We will come back with a matched model and a clear quote.",
    primary: "Request a quote",
    secondary: "Chat on WhatsApp",
  },
} as const;

export const walkingTractorMedia = {
  image: {
    src: "/images/walking-tractors/walking-tractor-range.webp",
    alt: "Walking tractor range with matched ploughs, seeders, trailers and tillers",
    label: "Walking tractor range",
    meta: "8–22 HP",
  },
  video: {
    id: "wYH9jzD4rXU",
    href: "https://youtube.com/shorts/wYH9jzD4rXU",
    title: "Guanjinlin walking tractor field demonstration",
    label: "Field footage",
  },
} as const;

export const faqItems = [
  {
    q: "Can you customize a machine for my market?",
    a: "Yes. We can discuss engine, tires, PTO, paint, labels and attachments for your market. Send the requirement and we will confirm what is possible before quoting.",
  },
  {
    q: "What is the minimum order?",
    a: "One unit is possible for most models. Mixed-model orders and container loading are quoted per order, so tell us the mix you need.",
  },
  {
    q: "Do you supply spare parts?",
    a: "Yes. We can include wear parts and common spares with the machine, or quote a separate parts order. Send the model and the parts you need.",
  },
  {
    q: "Which countries do you serve?",
    a: "We focus on Africa, Southeast Asia, the Middle East and Central Asia. If you are outside these regions, send your requirement — we will confirm whether we can support the order.",
  },
  {
    q: "How do I get a price?",
    a: "Use the quote form or WhatsApp. Include the model, quantity, destination port and any configuration requirements. A clear requirement gets a faster, more accurate quote.",
  },
  {
    q: "What are the payment and shipping terms?",
    a: "Terms are confirmed in the quotation. We coordinate sea freight from major Chinese ports and provide the export documents for your order.",
  },
] as const;

export const about = {
  eyebrow: "About Guanjinlin",
  title: "An independent exporter, close to the factory floor.",
  intro: [
    "Linyi Guanjinlin Machinery Equipment Co., Ltd. is an independent agricultural machinery exporter and manufacturer representative based in Linyi, Shandong — one of China's largest machinery clusters.",
    "We work with selected manufacturers to source tractors, implements, harvesters and tillers for buyers in Africa, Southeast Asia, the Middle East and Central Asia. Because we are independent, we can compare configurations across factories instead of fitting your requirement to a single production line.",
    "Our job is to make the distance manageable: a clear specification, a realistic quote, loading photos before shipment, and a spare-parts plan that keeps the machine working after arrival.",
  ],
  values: [
    {
      title: "Specification first",
      body: "The machine is chosen around the job: crop, soil, field size, power and service conditions.",
    },
    {
      title: "Straight answers",
      body: "If a model is not right for your market, we say so and propose an alternative.",
    },
    {
      title: "Photos before loading",
      body: "You see the machine and the packing before the container leaves.",
    },
    {
      title: "Parts after arrival",
      body: "Wear parts and common spares can be planned with the order, not after a breakdown.",
    },
  ],
  capabilities: {
    heading: "What we handle",
    items: [
      "Source and configure agricultural machinery",
      "Coordinate production and pre-shipment checks",
      "Prepare export documents and loading photos",
      "Support spare-parts planning and after-sales",
    ],
  },
  location: {
    heading: "Based in Linyi, Shandong",
    body: "Linyi is one of China's largest machinery clusters. Being here gives us a deep supplier base — and a reason to compare before we recommend.",
  },
} as const;

export const contact = {
  eyebrow: "Contact",
  title: "Tell us what the machine needs to do.",
  lede: "Send the crop, soil, field size, tractor HP and destination. We will come back with a matched model, spec sheet and quote.",
  form: {
    name: "Your name",
    company: "Company",
    email: "Email",
    phone: "Phone / WhatsApp",
    country: "Country",
    interest: "Machines you are interested in",
    interestPlaceholder: "Select a category (optional)",
    message: "What should the machine do?",
    messagePlaceholder:
      "Crop, soil, field size, tractor HP, quantity and destination port.",
    submit: "Send inquiry",
    submitting: "Sending…",
    note: "We reply in English, usually within one business day.",
    honeypot: "Website",
    successTitle: "Inquiry received.",
    successBody:
      "Thank you — we have your requirement. We will reply by email or WhatsApp, usually within one business day.",
    fallbackTitle: "Your inquiry is ready to send.",
    fallbackBody:
      "Open the email draft below, or send the same details on WhatsApp. Nothing is sent until you choose.",
    fallbackEmail: "Open email draft",
    fallbackWhatsApp: "Send on WhatsApp",
    errorTitle: "Something went wrong.",
    errorBody:
      "Your details are still in the form. Try again, or send the requirement by email or WhatsApp.",
    required: "Please fill in the required fields.",
    invalidEmail: "Please enter a valid email address.",
  },
  channels: {
    whatsapp: "WhatsApp",
    email: "Email",
    phone: "Phone",
    address: "Address",
    hours: "Hours",
    whatsappBody: "Fastest for photos, spec sheets and short questions.",
    emailBody: "Best for drawings, packing lists and formal inquiries.",
    phoneBody: "Call during office hours in China (GMT+8).",
  },
  dealers: {
    heading: "For dealers and importers",
    body: "Ask about OEM labels, mixed-model containers, spare-parts kits and repeat-order scheduling. Send your market and annual volume and we will propose a supply plan.",
  },
} as const;

export const legal = {
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: December 2026",
    intro:
      "This policy explains what information Guanjinlin collects when you use this website, why we collect it, and how to contact us.",
    sections: [
      {
        heading: "Who we are",
        body: "Linyi Guanjinlin Machinery Equipment Co., Ltd., Dong'anle Village, Tangtou Subdistrict, Hedong District, Linyi City, Shandong, China.",
      },
      {
        heading: "Information we collect",
        body: "When you submit an inquiry or quote request, we collect the details you enter: name, company, email, phone or WhatsApp number, country, machines of interest and your message. If you use the quote list, the selected models and quantities are stored in your browser's local storage.",
      },
      {
        heading: "How we use it",
        body: "We use your details to answer your inquiry, prepare a quotation, arrange samples or shipping, and follow up on your order. We do not sell your personal information.",
      },
      {
        heading: "Cookies and local storage",
        body: "This site does not use advertising cookies. We use browser local storage to remember your quote list. You can clear it at any time through your browser settings.",
      },
      {
        heading: "Sharing",
        body: "We may share the minimum necessary details with manufacturing, freight or inspection partners to fulfil your order. We do not share your information for unrelated marketing.",
      },
      {
        heading: "Retention",
        body: "We keep inquiry and order records for as long as needed to support the business relationship and meet legal or accounting requirements.",
      },
      {
        heading: "Your choices",
        body: "You can ask us to access, correct or delete the personal information you have sent us. Contact us at tomjisdly@foxmail.com.",
      },
      {
        heading: "Contact",
        body: "Questions about this policy can be sent to tomjisdly@foxmail.com or +86 159 5399 8398.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    updated: "Last updated: December 2026",
    intro:
      "These terms apply to the use of this website. They are a general website notice, not a substitute for a signed sales contract.",
    sections: [
      {
        heading: "Website information",
        body: "Product descriptions, images, dimensions and specifications are provided as a general guide. Actual machines, configurations and availability are confirmed in the quotation and sales contract.",
      },
      {
        heading: "Quotes and orders",
        body: "A website inquiry is not a binding order. Prices, payment terms, lead times, shipping terms, warranty and specifications are confirmed in a written quotation or contract.",
      },
      {
        heading: "Product changes",
        body: "We may change models, components, colors and specifications without notice as part of product improvement or to meet market requirements. Confirm the exact configuration before ordering.",
      },
      {
        heading: "Intellectual property",
        body: "The text, layout, graphics and images on this site are owned by or licensed to Guanjinlin and may not be copied for commercial use without permission.",
      },
      {
        heading: "Third-party links",
        body: "This site may link to third-party services such as WhatsApp or email providers. Their terms and privacy policies apply to those services.",
      },
      {
        heading: "Limitation of liability",
        body: "We aim to keep the information accurate, but we do not warrant that the website will be uninterrupted or error-free. To the extent permitted by law, we are not liable for losses arising from reliance on general website information.",
      },
      {
        heading: "Governing law",
        body: "These terms are governed by the laws of the People's Republic of China. Disputes are subject to the courts with jurisdiction over the company's registered address.",
      },
      {
        heading: "Contact",
        body: "Questions about these terms can be sent to tomjisdly@foxmail.com.",
      },
    ],
  },
} as const;
