# Herculaneum Construction: website

Next.js 16 (App Router, TypeScript) · Tailwind CSS v4 · Motion · Lenis smooth scroll.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

## Where things live

| What | File |
| --- | --- |
| Company facts, stats, contact details, process steps, credentials | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| Projects (text) | `src/content/projects.ts` |
| Leadership team | `src/content/team.ts` |
| Project photos | `src/assets/projects/<slug>/NN.jpg` (`01.jpg` = cover) |

### Adding or changing project photos
1. Drop JPGs (≤1600px long edge, ~quality 65; don't upscale) into `src/assets/projects/<slug>/`.
2. Run `pnpm gen:images` to regenerate `src/content/project-images.ts`.
3. For a new project, add an entry with the same `slug` in `src/content/projects.ts`.

### Company profile PDF
Served from `public/downloads/herculaneum-company-profile-2026.pdf` (compressed copy of the 2026 profile).
Replace the file to update it, and adjust `site.profilePdf` in `src/content/site.ts` if the name or size changes.

### Social share images
Generated at build time by `src/app/opengraph-image.tsx` (site-wide) and
`src/app/projects/[slug]/opengraph-image.tsx` (one per project, using its `01.jpg`). Shared renderer: `src/lib/og.tsx`.

## SEO (Uganda)
- Page titles/descriptions: `pageMeta()` in `src/lib/meta.ts`; service SEO copy in `src/content/services.ts`.
- Structured data (GeneralContractor/LocalBusiness, WebSite, Service, FAQPage, BreadcrumbList): `src/lib/schema.tsx`.
- Local settings (Kampala geo tags, areas served, keywords) and FAQs: `seo` / `faqs` in `src/content/site.ts`.
- Bump `site.contentUpdated` when content changes (sitemap `lastmod`).
- Guides (`/guides/<slug>`, Article + FAQ schema): `src/content/guides.ts`. Add one or two a month; set `services` so
  they link to and from the matching service pages. Don't publish prices until the client confirms them.
- Diaspora landing page: `src/app/build-from-abroad/page.tsx`.
- Google Business Profile / social URLs: `profiles` in `src/content/site.ts` (feeds schema `sameAs`).
- Analytics: set `NEXT_PUBLIC_GA_ID` to turn on GA4. WhatsApp, phone and email clicks are sent as `contact_click`
  (mark it as a key event in GA4) and profile downloads as `file_download` (`src/components/analytics.tsx`).

Production env vars:
```
NEXT_PUBLIC_SITE_URL=https://herculaneum.co.ug   # canonical URLs, sitemap, share images
GOOGLE_SITE_VERIFICATION=...                     # Search Console HTML-tag token
BING_SITE_VERIFICATION=...                       # Bing Webmaster Tools meta-tag token
NEXT_PUBLIC_GA_ID=G-XXXXXXX                      # optional, Google Analytics 4
```

## Contact form
Uses a server action (`src/app/contact/actions.ts`) that sends through [Resend](https://resend.com).
Set these env vars in production:

```
RESEND_API_KEY=...
CONTACT_TO=info@herculaneum.co.ug
CONTACT_FROM="Herculaneum Website <web@herculaneum.co.ug>"
```
Without `RESEND_API_KEY` the form shows a friendly "please email/call us" message instead.

## Outstanding content (search the code for `TODO(client)`)
- Real domain (`site.url`) and company email address
- Client names, contract values, durations and confirmed years/locations per project
- Official spelling of the Balikuddembe church name; spelling of "Linday"
- Team headshots (cards currently show initials)
- Confirm the WhatsApp number and which material lines are supplied
