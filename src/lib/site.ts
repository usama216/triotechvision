/**
 * Single source of truth for agency facts. Every value here is shown on the site and/or
 * sent to Google as structured data. Items marked PLACEHOLDER are still to be provided.
 */
export const site = {
  name: "TrioTech Vision",
  legalName: "TrioTech Vision",
  shortName: "TrioTech",
  tagline: "Turning Vision Into Impact",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://triotechvision.com").replace(/\/$/, ""), // PLACEHOLDER: domain
  locale: "en_US",
  positioning:
    "Meta & TikTok ad video editing, UGC & short-form ads for DTC brands, plus every other video a brand needs.",
  description:
    "TrioTech Vision is a Top Rated video editing agency for Meta & TikTok ads, UGC, short-form, podcasts and YouTube. 24–48 hour turnaround, 300+ projects, 10M+ views.",
  disciplines: ["Ads", "UGC", "Short-form", "Podcast", "YouTube"],

  email: "hello@triotechvision.com", // PLACEHOLDER
  whatsapp: "", // PLACEHOLDER: digits only with country code, e.g. 923001234567
  calendly: "", // PLACEHOLDER: https://calendly.com/…
  address: { locality: "", region: "", country: "PK" },
  timezone: "Pakistan (GMT+5) — we work in your time zone",
  languages: ["English", "Urdu", "Punjabi"],
  areaServed: ["Worldwide"],
  foundingYear: "2019",

  socials: {
    instagram: "", // PLACEHOLDER
    facebook: "", // PLACEHOLDER
    linkedin: "", // PLACEHOLDER
  } as Record<string, string>,

  offer: {
    title: "Get a Free 15-Second Sample",
    body: "Send us one short clip and we'll edit a free 15-second sample. See the quality first, then decide.",
  },
};

/** Trust stats — shown as animated counters. Only facts supplied by the agency. */
export const stats = [
  { value: 300, suffix: "+", label: "Video projects", note: "for brands, agencies and creators" },
  { value: 10, suffix: "M+", label: "Views generated", note: "on YouTube" },
  { value: 700, suffix: "K+", label: "TikTok followers", note: "channel grown from 0" },
  { value: 100, suffix: "%", label: "Job Success", note: "Top Rated on Upwork" },
  { value: 56, suffix: "", label: "Jobs completed", note: "on Upwork" },
  { value: 5.0, suffix: "★", label: "Average rating", note: "on most reviews", decimals: 1 },
  { value: 7, suffix: "+", label: "Years editing", note: "post-production since 2019" },
] as const;

export const endorsements = [
  "Reliable",
  "Committed to Quality",
  "Clear Communicator",
  "Collaborative",
  "Detail Oriented",
  "Accountable for Outcomes",
  "Solution Oriented",
  "Professional",
];

export const workingDetails = [
  { k: "24–48h", v: "Turnaround — short-form usually within 24 hours" },
  { k: "0–4h", v: "Average response time" },
  { k: "4K–8K", v: "Editing resolution" },
  { k: "30+ hrs/wk", v: "Capacity — scales to any volume, retainers welcome" },
];

export const certifications = [
  { title: "Adobe Certified Professional — Premiere Pro", issuer: "Adobe", badge: "" }, // PLACEHOLDER badge/link
  { title: "TikTok Certified Creative & Short-Form Video Specialist", issuer: "TikTok", badge: "" }, // PLACEHOLDER badge/link
  { title: "Make Impactful Social Videos with your Students", issuer: "Adobe Education · June 2025", badge: "" },
  { title: "Generative AI in the Classroom", issuer: "Adobe Education · May 2025", badge: "" },
];

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const activeSocials = () =>
  Object.entries(site.socials)
    .filter(([, href]) => Boolean(href))
    .map(([network, href]) => ({ network, href }));

export const whatsappHref = (text = "Hi TrioTech Vision, I'd like a free 15-second sample.") =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : "";

/** "Book a Call" goes to Calendly when set, otherwise to the contact page */
export const bookCallHref = () => site.calendly || "/contact#book";
