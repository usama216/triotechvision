# TrioTech Vision — website

Marketing site for **TrioTech Vision**, a video editing agency. Built with Next.js 16 (App Router, fully static), React 19, Tailwind CSS 4 and TypeScript.

The design follows the client's Behance references:
- *Portfolio November*: the fanned reel cover, the "Contents" index, chapter openers and the `01 / 08` reel viewer.
- *Ulta AI*: the bento grid, the word marquee and the brand-spec card.
- A DOP portfolio: the editor-timeline section and the `PROJECT ——— 08` rules.

Colours and type come from the agency's own social posts.

## Run

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint && npm run typecheck
```

## Where things live

| What | File |
|---|---|
| Business details (email, WhatsApp, Calendly, socials), stats, certifications | `src/lib/site.ts` |
| **Portfolio**: every video, niche and before/after pair | `src/content/portfolio.json` |
| Service landing pages (`/ecommerce-ad-editing` …): copy, SEO, FAQs, which niches and reviews appear | `src/content/services.ts` |
| "What we offer" menu | `src/content/offer.ts` |
| Testimonials (verbatim, never edit) | `src/content/testimonials.ts` |
| Site-wide FAQ and process | `src/content/faq.ts` |
| Tools & skills | `src/content/tools.ts` |
| Design tokens: colours, fonts, motion | `src/app/globals.css` (`@theme`) |
| Logo mark (placeholder until the master SVG arrives) | `src/components/ui/Logo.tsx`, `src/components/ui/AnimatedLogo.tsx`, `public/brand/logo-mark.svg`, `src/app/icon.svg` |

## Adding or replacing a video

1. Export an H.264 MP4, max 1080p, no audio needed for previews (≈2–6 MB is ideal), plus a JPG poster of the first frame.
2. Host it:
   - Put it in `public/media/work/`, or upload it to Bunny Stream, Cloudinary or Vimeo. Don't serve videos from Google Drive.
   - If you use a CDN, add its domain to `images.remotePatterns` in `next.config.ts`.
3. In `src/content/portfolio.json`, edit the entry under `videos` that has the same `id`, or add a new one:

```json
{ "id": "ecom-3", "niche": "ecommerce", "title": "Skincare launch ad", "aspect": "9:16", "duration": "0:32",
  "src": "/media/work/ecom-3.mp4", "preview": "/media/work/ecom-3-preview.mp4", "poster": "/media/work/ecom-3.jpg" }
```

`src` is the full video with sound (opens in the lightbox). `preview` is a short silent loop (about 8 seconds, 480p, under 1 MB) used for hover, autoplay and the 3D hero. Make one with:

```bash
ffmpeg -i ecom-3.mp4 -t 8 -an -vf "scale=480:-2" -c:v libx264 -crf 29 -movflags +faststart ecom-3-preview.mp4
```

Notes:
- `niche` must be one of the `niches[].slug` values.
- `aspect` is `9:16`, `16:9` or `1:1`.
- `"featured": true` puts the video on the home page "Featured work" grid, one per niche.
- A video that has `poster` + `uploadDate` gets `VideoObject` structured data, so it can appear in Google video results. Leave `uploadDate` off the dummy videos.
- Before/after entries under `beforeAfter` use either `combined` (one designed video that already shows raw and edit together, plus a `preview`) or separate `raw` + `edited` clips of the same length (shown with a drag slider).
- The 3D hero orbit uses the featured videos automatically (`orbitVideos` in `portfolio.ts`).

Videos load only when they come near the viewport and play muted on hover or when in view. A click opens the lightbox with sound. Page speed stays good however many videos you add.

## Adding a testimonial

Add an object to `src/content/testimonials.ts` with the next `id`, the text **exactly as written**, and the project name. Set `highlight: true` only for the top three. To show it on a service page, add its `id` to that service's `testimonials` array in `services.ts`.

## Contact form and tracking

- The form at `/contact` is a server action (`src/app/contact/actions.ts`):
  - Spam is filtered with a honeypot field and a minimum fill time.
  - Each lead is emailed via **Resend** (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`). If Resend isn't set, it is posted to `CONTACT_WEBHOOK_URL`.
  - After sending, the visitor is redirected to `/thank-you` (noindex).
- Conversions:

  | Action | Meta Pixel | Meta CAPI | GA4 |
  |---|---|---|---|
  | Form submit | `Lead` on `/thank-you` | `Lead` from the server, deduplicated with the Pixel through `eventID` | `generate_lead` |
  | Book a Call click | `Schedule` | — | `book_call` |
  | WhatsApp click | `Contact` | — | `whatsapp_click` |

- To track any other link, add `data-track="book_call"`, `"whatsapp_click"` or `"cta_free_sample"` to it. The click handler lives in `src/components/seo/Analytics.tsx`.
- Env: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_TOKEN`, `META_GRAPH_VERSION`. To check events, use `META_TEST_EVENT_CODE` and the Test events tab in Meta Events Manager.

## SEO built in

- Every page is static HTML, and every page has its own title and description, a canonical URL, and Open Graph and Twitter cards.
- Share images (OG images) are generated for the site and for each service page.
- Each service has its own keyword-focused page at a root URL (for example `/ecommerce-ad-editing`), and all of them are interlinked.
- `sitemap.xml`, `robots.txt` and a web app manifest are generated automatically.
- Structured data (JSON-LD):
  - `Organization` and `ProfessionalService`, plus `WebSite`, on every page
  - `Service` on each service page
  - `BreadcrumbList` on inner pages
  - `FAQPage` wherever an FAQ appears
  - `VideoObject` for videos that have real media and an upload date
- There is deliberately no `Review`/`AggregateRating` markup. Google ignores self-hosted reviews on a business's own site, and adding them risks a manual action.
- One H1 per page and semantic page landmarks.
- Fonts are self-hosted through `next/font`. Above-the-fold text appears without waiting for JavaScript. Scroll reveals use a single `IntersectionObserver`, and no content is hidden from crawlers.

## Before launch

- [x] Official logo (client master PNG from Drive) in `public/brand/` + favicon/app icons in `src/app/`. A vector SVG from the designer would still be sharper for print
- [x] Email: contact@triotechvision.com
- [ ] `src/lib/site.ts`: WhatsApp number, Calendly URL, Instagram/Facebook/LinkedIn URLs
- [ ] Certification badge images (`certifications[].badge`) and official tool icons (`tools.ts`)
- [x] Real portfolio and before/after videos (from the client's Drive links) are in
- [ ] Showreel: the section was removed with its dummy video. When the client sends a real one, restore `src/components/home/Showreel.tsx` from git history (commit ff272c8) and add a `showreel` entry to `portfolio.json`
- [ ] Move `public/media` to a video CDN (Bunny Stream, Cloudinary or Vimeo) before launch: it is ~360 MB and should not live in git
- [ ] `.env`: all keys in `.env.example`
- [ ] Deploy (Vercel recommended), connect the domain, submit `/sitemap.xml` in Google Search Console
- [ ] Test the Pixel and CAPI with Meta Test Events, and GA4 with DebugView, **before Jan 1, 2027**
- [ ] Run Lighthouse (target 90+) and the Rich Results Test on `/` and `/ecommerce-ad-editing`
