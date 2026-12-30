/** Section 2 of the brief — the full service menu, shown as highlighted bullet cards. */
export type OfferItem = { name: string; benefit: string };
/** `href` is the only link per group; `reels` are portfolio ids already loaded by the hero orbit, reused here. */
export type OfferGroup = { title: string; kicker: string; href: string; reels: string[]; items: OfferItem[] };

const work = (niche: string) => `/work#${niche}`;

export const offer: OfferGroup[] = [
  {
    title: "Ads & ecommerce",
    kicker: "Conversion-focused",
    href: work("ecommerce"),
    reels: ["ugc-skin-product", "ecom-protein-bar", "local-dental"],
    items: [
      { name: "Meta & Facebook Ads", benefit: "Scroll-stopping ad creatives built to convert." },
      { name: "TikTok Ads & TikTok Shop videos", benefit: "Native-feeling ads that sell inside the feed." },
      { name: "UGC Ads & Testimonial Videos", benefit: "Raw creator footage turned into ads that sell." },
      { name: "Ecommerce / DTC Product Videos & Promos", benefit: "Products shown so people want them now." },
      { name: "Video Commercials & AI-generated ads", benefit: "Polished spots without a full production crew." },
      { name: "Local business ads", benefit: "Dental, medical, real estate and academies." },
    ],
  },
  {
    title: "Short-form",
    kicker: "High-retention",
    href: work("talking-head"),
    reels: ["street-cmo-cfo", "podcast-jean-kang", "re-reel"],
    items: [
      { name: "Instagram Reels, TikToks, YouTube Shorts", benefit: "Thumb-stopping hooks in the first second." },
      { name: "Podcast clips", benefit: "Long episodes cut into viral short clips." },
      { name: "Talking-head & founder/coach reels", benefit: "Your message, paced to hold attention." },
      { name: "Street interview edits", benefit: "Fast cuts, punchy captions, real reactions." },
      { name: "Animated captions & subtitles", benefit: "Built for sound-off viewing." },
    ],
  },
  {
    title: "Long-form",
    kicker: "Watch-time",
    href: work("faceless"),
    reels: ["th-awake-abroad", "doc-mega-projects", "faceless-crisis-story"],
    items: [
      { name: "YouTube video editing & vlogs", benefit: "Story and pacing that hold to the end." },
      { name: "Full podcast episodes (multi-cam)", benefit: "Clean switching, clean audio, ready to publish." },
      { name: "Cash Cow / Faceless YouTube", benefit: "Top 10s, comparisons, crisis and story channels." },
      { name: "Documentaries & storytelling", benefit: "Mega projects, history and sports, told well." },
      { name: "Travel videos & vlogs", benefit: "Trips edited into stories people finish." },
      { name: "Tutorials, explainers & VSLs", benefit: "Screen-recorded and animated, clear at a glance." },
    ],
  },
  {
    title: "AI & motion",
    kicker: "Next-gen",
    href: work("ai"),
    reels: ["motion-measure-marketing", "ai-heygen-reel", "motion-prosmile"],
    items: [
      { name: "AI avatar videos (HeyGen), AI clones & AI content", benefit: "New videos without booking a shoot." },
      { name: "Motion graphics & infographics", benefit: "Data and ideas that move." },
      { name: "2D animation", benefit: "Characters and scenes drawn to your brief." },
      { name: "Intros, outros & logo animations", benefit: "A branded open and close for every video." },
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
