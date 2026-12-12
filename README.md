# Guanjinlin Machinery — English export website

Static, English-only website for **Linyi Guanjinlin Machinery Equipment Co., Ltd.**, an independent agricultural machinery exporter in Linyi, Shandong.

The site presents 25–300 HP four-wheel tractors, eight farm implement types, single-row corn harvesters and headers, walking tractors, micro tillers and single-cylinder diesel engines. Visitors can filter the range, build a multi-machine RFQ list and send an inquiry by form, email or WhatsApp.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (CSS-first tokens in `src/app/globals.css`)
- Static export (`output: "export"`, `trailingSlash: true`)
- Geist / Geist Mono
- lucide-react icons
- No animation library — CSS, IntersectionObserver and Canvas only
- Cloudflare Pages hosting; custom domain `guanjinlinmachinery.com`

## Local development

Node 24 and npm 11 are recommended (`.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build      # static export to out/
npm run preview    # serves out/ locally
```

If `next build` stops with the security advisory message, run the same command again. The recommendation is to upgrade Next.js (see “Security” below).

## Where to edit content

| Content | File |
| --- | --- |
| Company name, phone, WhatsApp, email, address, domain | `src/content/site.ts` |
| Product categories, models, specs, images | `src/content/products.ts` |
| Page copy, FAQ, legal pages | `src/content/copy.ts` |
| Design tokens, type, motion, components | `src/app/globals.css` |
| Header, mobile menu, RFQ drawer, footer | `src/components/layout/` |
| Home sections | `src/components/sections/` |
| Product cards, filters, gallery, spec table | `src/components/ui/` |
| Product images and category images | `public/images/` |
| Logo lockup and brand assets | `public/logo/` + `src/components/layout/logo.tsx` |
| Social share image | `public/og.svg` → `public/og.png` |

Contact details currently use:

- Phone / WhatsApp: `+86 159 5399 8398`
- Email: `tomjisdly@foxmail.com`
- Address: Dong'anle Village, Tangtou Subdistrict, Hedong District, Linyi City, Shandong, China

When `sales@guanjinlinmachinery.com` is ready, update `src/content/site.ts` and the legal copy in `src/content/copy.ts`. The mailto/WhatsApp fallbacks and footer update automatically.

## RFQ list and forms

- The RFQ list is stored in browser `localStorage` (`guanjinlin-rfq-v1`). Visitors can add machines from cards or product pages, adjust quantities and send one inquiry.
- If `NEXT_PUBLIC_FORM_ENDPOINT` is set, the contact and RFQ forms `POST` JSON to that endpoint.
- If it is empty, the forms produce a prefilled email draft and a WhatsApp message. Nothing is sent until the visitor chooses.
- Both forms contain a hidden honeypot field.

Formspree example:

1. Create a form at Formspree.
2. Set `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx` in `.env.local` or Cloudflare Pages environment variables.
3. Rebuild/redeploy.

## Deployment — Cloudflare Pages

1. Push the repository to GitHub (the 2.7 GB source PSB is ignored by `.gitignore`).
2. In Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Project settings:
   - Framework preset: Next.js (Static HTML Export) or None
   - Build command: `npm run build`
   - Build output directory: `out`
   - Node version: 24 (set `NODE_VERSION=24` if needed)
4. Environment variables:
   - `NEXT_PUBLIC_SITE_URL=https://guanjinlinmachinery.com`
   - `NEXT_PUBLIC_FORM_ENDPOINT` (optional)
5. Add the custom domain `guanjinlinmachinery.com` and let Cloudflare issue the SSL certificate.
6. `public/_headers` adds security headers and long-lived caching for images and `/_next/static/*`.

The static export writes `404.html`; Cloudflare Pages serves it for unknown paths.

## Domain and email recommendations

- Primary: `guanjinlinmachinery.com` (planned).
- Protect: `guanjinlin.com`, `guanjinlin.cn`, `guanjinlin.com.cn`.
- Optional short English brand: `gjlmachinery.com`.
- Use `sales@guanjinlinmachinery.com` / `info@guanjinlinmachinery.com` forwarding to the existing Foxmail inbox for a more credible B2B presence.

## Brand and logo

The primary lockup is the live component in `src/components/layout/logo.tsx` (Geist wordmark + the chamfered **G / arrow** symbol). Vector files for print, light backgrounds and one-colour use live in `public/logo/`, with clear-space and minimum-size rules in `public/logo/README.md`. The favicon is `src/app/icon.svg`.

Brand colours: Machinery Orange `#F97316`, Ink `#080808`, Ivory `#F2EFE8`, Muted `#8A857C`.

## Image and content notes

- Product images were exported from `docs/产品图册.psb` (2.7 GB Photoshop document) using `psd-tools`; the PSB is not committed to git. The walking tractor, diesel engine and corn harvester photos were supplied separately and cut out with macOS Vision. New master PNGs are git-ignored and not committed; only the WebP derivatives in `public/images/` are committed.
- Some photos retain small machine decals. Product pages include a note that decals, paint and branding can be customized for OEM orders.
- Specs are transcribed from the product catalog. Confirm the final configuration, model availability and prices before publishing or quoting.
- Do not add customer logos, testimonials, certifications or export-country counts without verified evidence.
- The site does not claim that Guanjinlin owns a factory. About copy describes an independent exporter working with selected manufacturers.

## Known placeholders / pre-launch checklist

- [ ] Register `guanjinlinmachinery.com` and connect Cloudflare Pages.
- [ ] Create `sales@guanjinlinmachinery.com` and update `site.ts` + legal copy.
- [ ] Confirm phone/WhatsApp number and full address.
- [ ] Confirm the product range, specs, model names and photos are current and licensed for use.
- [ ] Add `NEXT_PUBLIC_FORM_ENDPOINT` or confirm the mailto/WhatsApp fallback is acceptable.
- [ ] Review privacy policy and terms with the client/legal adviser.
- [ ] Replace or retouch any remaining machine decals if desired.
- [ ] Run the Next.js security upgrade (below) before public launch.
- [ ] Test the RFQ flow and contact form on a phone.

## Security

`next@16.4.2` is affected by a known security advisory at the time of building. The build prints an upgrade recommendation after a first attempt; a retry completes. Before public launch, run:

```bash
npx next upgrade --agent=security
```

or upgrade to the latest patched Next 16.x release and re-run `typecheck`, `lint` and `build`.
