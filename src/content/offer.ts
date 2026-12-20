import type { IconName } from "@/components/ui/Icon";

/** Section 2 of the brief — the full service menu, shown as highlighted bullet cards. */
export type OfferItem = { name: string; benefit: string; icon: IconName; href: string };
export type OfferGroup = { title: string; kicker: string; items: OfferItem[] };

const work = (niche: string) => `/work#${niche}`;

export const offer: OfferGroup[] = [
  {
    title: "Ads & ecommerce",
    kicker: "Conversion-focused",
    items: [
      { name: "Meta & Facebook Ads", benefit: "Scroll-stopping ad creatives built to convert.", icon: "megaphone", href: work("ecommerce") },
      { name: "TikTok Ads & TikTok Shop videos", benefit: "Native-feeling ads that sell inside the feed.", icon: "bolt", href: work("ecommerce") },
      { name: "UGC Ads & Testimonial Videos", benefit: "Raw creator footage turned into ads that sell.", icon: "user", href: work("ugc") },
      { name: "Ecommerce / DTC Product Videos & Promos", benefit: "Products shown so people want them now.", icon: "cart", href: work("ecommerce") },
      { name: "Video Commercials & AI-generated ads", benefit: "Polished spots without a full production crew.", icon: "film", href: work("ai") },
      { name: "Local business ads", benefit: "Dental, medical, real estate and academies.", icon: "pin", href: work("local") },
    ],
  },
  {
    title: "Short-form",
    kicker: "High-retention",
    items: [
      { name: "Instagram Reels, TikToks, YouTube Shorts", benefit: "Thumb-stopping hooks in the first second.", icon: "phone", href: work("talking-head") },
      { name: "Podcast clips", benefit: "Long episodes cut into viral short clips.", icon: "mic", href: work("podcast") },
      { name: "Talking-head & founder/coach reels", benefit: "Your message, paced to hold attention.", icon: "user", href: work("talking-head") },
      { name: "Street interview edits", benefit: "Fast cuts, punchy captions, real reactions.", icon: "chat", href: work("street") },
      { name: "Animated captions & subtitles", benefit: "Built for sound-off viewing.", icon: "captions", href: work("talking-head") },
    ],
  },
  {
    title: "Long-form",
    kicker: "Watch-time",
    items: [
      { name: "YouTube video editing & vlogs", benefit: "Story and pacing that hold to the end.", icon: "play", href: work("travel") },
      { name: "Full podcast episodes (multi-cam)", benefit: "Clean switching, clean audio, ready to publish.", icon: "mic", href: work("podcast") },
      { name: "Cash Cow / Faceless YouTube", benefit: "Top 10s, comparisons, crisis and story channels.", icon: "layers", href: work("faceless") },
      { name: "Documentaries & storytelling", benefit: "Mega projects, history and sports, told well.", icon: "globe", href: work("documentary") },
      { name: "Travel videos & vlogs", benefit: "Trips edited into stories people finish.", icon: "plane", href: work("travel") },
      { name: "Tutorials, explainers & VSLs", benefit: "Screen-recorded and animated, clear at a glance.", icon: "screen", href: work("explainers") },
    ],
  },
  {
    title: "AI & motion",
    kicker: "Next-gen",
    items: [
      { name: "AI avatar videos (HeyGen), AI clones & AI content", benefit: "New videos without booking a shoot.", icon: "sparkle", href: work("ai") },
      { name: "Motion graphics & infographics", benefit: "Data and ideas that move.", icon: "chart", href: work("motion") },
      { name: "2D animation", benefit: "Characters and scenes drawn to your brief.", icon: "shapes", href: work("motion") },
      { name: "Intros, outros & logo animations", benefit: "A branded open and close for every video.", icon: "logo", href: work("motion") },
    ],
  },
];

export const alsoOffer = [
  "Music videos",
  "Trailers",
  "Event highlights",
  "Real estate promo videos",
  "Color grading",
  "Sound design & audio cleanup",
  "4K–8K editing",
];
