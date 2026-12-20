/**
 * One SEO landing page per main niche, served at the site root (e.g. /ecommerce-ad-editing).
 * `niches` decides which portfolio videos appear on the page; `testimonials` picks reviews by id.
 */
export type Service = {
  slug: string;
  index: string;
  name: string;
  /** H1 — keyword-led */
  headline: string;
  /** accent second line of the H1 */
  accent: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  intro: string;
  deliverables: string[];
  outcomes: { label: string; body: string }[];
  formats: string[];
  niches: string[];
  testimonials: number[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "ecommerce-ad-editing",
    index: "01",
    name: "Ecommerce Ads",
    headline: "Meta & TikTok ad editing",
    accent: "for ecommerce & DTC brands.",
    tags: ["Meta ads", "TikTok ads", "TikTok Shop", "Product videos"],
    seoTitle: "Ecommerce & DTC Ad Video Editing for Meta & TikTok",
    seoDescription:
      "Scroll-stopping Meta and TikTok ad editing for ecommerce and DTC brands. Conversion-focused hooks, product promos and TikTok Shop videos, delivered in 24–48 hours.",
    intro:
      "Your ad has one second to stop the thumb and a few more to sell. We edit conversion-focused Meta and TikTok creatives for DTC brands — thumb-stopping hooks, a clear product promise, captions built for sound-off viewing, and hook variants so you can test what wins.",
    deliverables: [
      "Meta & Facebook ad creatives, cut for every placement",
      "TikTok ads and TikTok Shop product videos",
      "Product videos, promos and video commercials",
      "Hook variants (3+) per concept for testing",
      "Animated captions, text callouts and offer cards",
      "AI-generated ads and local business ads (dental, medical, real estate, academies)",
    ],
    outcomes: [
      { label: "Ad-ready", body: "Exports sized for Feed, Stories and Reels, named for your ad account." },
      { label: "Testing", body: "Multiple hooks per concept so the data picks the winner, not guesswork." },
      { label: "Speed", body: "24–48 hour turnaround keeps fresh creative flowing when ads fatigue." },
    ],
    formats: ["9:16", "4:5", "1:1", "16:9"],
    niches: ["ecommerce", "ugc", "local"],
    testimonials: [2, 4, 5],
    faqs: [
      {
        q: "Do you edit ads for both Meta and TikTok?",
        a: "Yes. We deliver Meta (Facebook and Instagram) and TikTok ads, including TikTok Shop videos, with versions sized for each placement.",
      },
      {
        q: "Can you make hook variants of one ad?",
        a: "Yes. We cut several hook variants from the same footage so you can test openings without reshooting.",
      },
      {
        q: "What does a product ad edit cost?",
        a: "Every project is quoted by complexity — length, number of variants, motion graphics and volume. Start with a free 15-second sample and we'll send a custom quote.",
      },
    ],
  },
  {
    slug: "ugc-video-editing",
    index: "02",
    name: "UGC Ads",
    headline: "UGC video editing",
    accent: "that turns creator footage into sales.",
    tags: ["UGC ads", "Testimonials", "Creator content", "Variants"],
    seoTitle: "UGC Video Editing for Ads & Testimonials",
    seoDescription:
      "UGC that sells: raw creator footage edited into native-feeling Meta and TikTok ads and testimonial videos, with hook variants, captions and a 24-hour turnaround.",
    intro:
      "UGC works when it feels like a post, not an ad. We keep the creator's voice honest and sharpen the structure — hook, problem, product, proof, call to action — then cut variants so your best angle gets found fast.",
    deliverables: [
      "UGC ads edited from raw creator footage",
      "Testimonial and review videos",
      "Hook variants and multiple ad angles",
      "Product inserts, B-roll and callouts",
      "Sound-off captions and on-screen text",
      "Platform safe zones respected for UI overlays",
    ],
    outcomes: [
      { label: "UGC that sells", body: "Native-feeling edits with a clear path from hook to purchase." },
      { label: "Volume", body: "Batches of UGC edits for agencies and brands running constant tests." },
      { label: "Consistency", body: "Your brief followed exactly — explain it once, we apply it every time." },
    ],
    formats: ["9:16", "4:5", "1:1"],
    niches: ["ugc", "ecommerce"],
    testimonials: [6, 2],
    faqs: [
      {
        q: "Do you source UGC creators?",
        a: "We focus on the edit. Send the raw creator footage and your brief, and we turn it into finished ads and testimonial videos.",
      },
      {
        q: "Can you handle UGC volume for an agency?",
        a: "Yes. We work 30+ hours a week, scale to any volume and are open to long-term and retainer work.",
      },
    ],
  },
  {
    slug: "short-form-video-editing",
    index: "03",
    name: "Short-Form",
    headline: "Short-form video editing",
    accent: "for Reels, TikTok & Shorts.",
    tags: ["Reels", "TikTok", "Shorts", "Captions"],
    seoTitle: "Short-Form Video Editing: Reels, TikTok & Shorts",
    seoDescription:
      "High-retention short-form editing for Instagram Reels, TikTok and YouTube Shorts: talking-head and founder reels, street interviews and animated captions.",
    intro:
      "Short-form is won in the first three seconds. We build thumb-stopping hooks, cut every wasted frame and add animated captions — for talking-head reels, founder and coach content, street interviews and podcast clips.",
    deliverables: [
      "Instagram Reels, TikToks and YouTube Shorts",
      "Talking-head, founder and coach reels",
      "Street interview edits",
      "Podcast clips cut from long episodes",
      "Animated captions and subtitles",
      "Trending formats, sound design and loops",
    ],
    outcomes: [
      { label: "High-retention", body: "Pacing built around where viewers drop, not around the script." },
      { label: "Cadence", body: "Short-form usually delivered within 24 hours, so your calendar stays full." },
      { label: "Recognisable", body: "A caption and motion style that makes your content yours." },
    ],
    formats: ["9:16"],
    niches: ["talking-head", "street", "podcast"],
    testimonials: [3, 11, 9],
    faqs: [
      {
        q: "How fast do you deliver short-form videos?",
        a: "Short-form edits are usually delivered within 24 hours. Larger batches are scheduled up front.",
      },
      {
        q: "Can you add animated captions in my brand style?",
        a: "Yes. We set your caption style once — font, colours, emphasis words — and apply it to every video.",
      },
    ],
  },
  {
    slug: "podcast-editing",
    index: "04",
    name: "Podcast",
    headline: "Podcast video editing",
    accent: "full episodes and viral clips.",
    tags: ["Multi-cam", "Full episodes", "Clips", "Audio"],
    seoTitle: "Podcast Video Editing: Full Episodes & Clips",
    seoDescription:
      "Podcast editing for YouTube and social: multi-cam full episodes, audio cleanup and long episodes cut into viral short clips with animated captions.",
    intro:
      "A long episode is a month of content. We edit the full multi-cam episode for YouTube, clean the audio, then cut the strongest moments into short clips with captions that make people stop and listen.",
    deliverables: [
      "Full multi-cam podcast episodes",
      "Long episodes cut into viral short clips",
      "Audio cleanup and sound design",
      "Animated captions and speaker titles",
      "Intros, outros and branded templates",
      "Exports for YouTube, Spotify, Reels and TikTok",
    ],
    outcomes: [
      { label: "Reach", body: "Every episode becomes clips that point new listeners back to the show." },
      { label: "Quality", body: "Clean audio, smooth multi-cam switching, consistent branding." },
      { label: "Workflow", body: "Upload after recording — edits come back ready to publish." },
    ],
    formats: ["16:9", "9:16", "1:1"],
    niches: ["podcast"],
    testimonials: [12, 7],
    faqs: [
      {
        q: "Do you edit full multi-cam episodes?",
        a: "Yes. We switch cameras, clean audio, add titles and deliver the full episode for YouTube, plus clips for short-form.",
      },
      {
        q: "What footage should I send for a podcast?",
        a: "Each camera angle and the separate audio tracks if you have them, shared via Google Drive, Dropbox or WeTransfer.",
      },
    ],
  },
  {
    slug: "youtube-video-editing",
    index: "05",
    name: "YouTube",
    headline: "YouTube video editing",
    accent: "long-form, faceless & documentary.",
    tags: ["Vlogs", "Faceless", "Documentary", "Travel"],
    seoTitle: "YouTube Video Editing: Vlogs, Faceless & Documentary",
    seoDescription:
      "YouTube editing that holds attention: vlogs, cash cow and faceless channels, documentaries and travel videos. Our team's edits have generated 10M+ views.",
    intro:
      "Long-form lives or dies in the middle of the video. Our team has edited long- and short-form for a major YouTube street-interview channel with videos reaching millions of views — we structure the story, pace the dips and keep the viewer to the end.",
    deliverables: [
      "YouTube video editing and vlogs",
      "Cash cow / faceless channels — top 10s, comparisons, crisis and story",
      "Documentaries and storytelling — mega projects, history, sports",
      "Travel videos and vlogs",
      "Tutorials, explainers and VSLs",
      "Colour grading, sound design and 4K–8K editing",
    ],
    outcomes: [
      { label: "Watch time", body: "Story structure and pacing that keep viewers past the midpoint." },
      { label: "Proven", body: "10M+ views generated on YouTube by our team's edits." },
      { label: "Scale", body: "Consistent uploads for channels publishing every week." },
    ],
    formats: ["16:9", "9:16"],
    niches: ["faceless", "documentary", "travel"],
    testimonials: [1, 8],
    faqs: [
      {
        q: "Do you edit faceless / cash cow YouTube videos?",
        a: "Yes — top 10s, lifestyle comparisons, crisis and story channels, with stock footage, voiceover sync, motion text and sound design.",
      },
      {
        q: "Can you edit in 4K or 8K?",
        a: "Yes. We edit from 4K up to 8K footage.",
      },
    ],
  },
  {
    slug: "ai-video-editing",
    index: "06",
    name: "AI Video",
    headline: "AI video editing",
    accent: "avatars, clones & AI-generated ads.",
    tags: ["HeyGen", "AI avatars", "AI clones", "AI ads"],
    seoTitle: "AI Video Editing: HeyGen Avatars & AI Ads",
    seoDescription:
      "AI avatar videos with HeyGen, AI clones and AI-generated ads, edited with real pacing, captions and motion so they don't look like AI templates.",
    intro:
      "AI can generate the footage; the edit still decides if anyone watches. We produce HeyGen avatar videos, AI clones and AI-generated ads, then finish them with pacing, captions, B-roll and motion graphics.",
    deliverables: [
      "AI avatar videos (HeyGen)",
      "AI clones for founders and presenters",
      "AI-generated ads and product scenes",
      "Script-to-video for explainers and reels",
      "Captions, B-roll and motion graphics on AI footage",
      "Versions for every platform and language",
    ],
    outcomes: [
      { label: "Speed", body: "New videos without booking a shoot." },
      { label: "Polish", body: "Edited like real content, not dropped straight out of a generator." },
      { label: "Certified", body: "Our team holds Adobe Education training in Generative AI." },
    ],
    formats: ["9:16", "16:9", "1:1"],
    niches: ["ai"],
    testimonials: [1],
    faqs: [
      {
        q: "Do you make AI avatar videos?",
        a: "Yes. We create AI avatar and clone videos with HeyGen and edit them with captions, B-roll and motion graphics.",
      },
      {
        q: "Do I need to provide footage for AI videos?",
        a: "Usually only a script and brand assets. For an AI clone, the platform needs a short recording of the presenter.",
      },
    ],
  },
  {
    slug: "motion-graphics",
    index: "07",
    name: "Motion Graphics",
    headline: "Motion graphics & animation",
    accent: "explainers, infographics & logos.",
    tags: ["Infographics", "2D animation", "Explainers", "Logo animation"],
    seoTitle: "Motion Graphics, 2D Animation & Explainer Videos",
    seoDescription:
      "Motion graphics and 2D animation for brands: infographics, animated explainers, VSLs, intros, outros and logo animations, built in After Effects.",
    intro:
      "Some ideas need to be shown, not filmed. We animate infographics, explainers and VSLs, design intros, outros and logo animations, and add motion to ads and reels so the message lands at a glance.",
    deliverables: [
      "Motion graphics and infographics",
      "2D animation and animated explainers",
      "Tutorials, explainers and VSLs (screen-recorded and animated)",
      "Intros, outros and logo animations",
      "Kinetic typography and animated captions",
      "Motion packs for ads and reels",
    ],
    outcomes: [
      { label: "Clarity", body: "Complex offers explained in seconds." },
      { label: "Brand", body: "Motion that matches your colours and type." },
      { label: "Reusable", body: "Templates for intros, lower thirds and end screens." },
    ],
    formats: ["16:9", "9:16", "1:1"],
    niches: ["motion", "explainers"],
    testimonials: [1, 7],
    faqs: [
      {
        q: "Which tools do you use for motion graphics?",
        a: "Adobe After Effects for motion and animation, with Premiere Pro, Photoshop, Illustrator and Figma in the pipeline.",
      },
    ],
  },
  {
    slug: "real-estate-video-editing",
    index: "08",
    name: "Real Estate",
    headline: "Real estate video editing",
    accent: "listings, developments & promos.",
    tags: ["Listings", "Developments", "Reels", "Colour"],
    seoTitle: "Real Estate Video Editing: Listing Reels & Promos",
    seoDescription:
      "Real estate video editing for agents and developers: listing reels, new development promos and property ads with colour grading, music and motion text.",
    intro:
      "Property sells on feeling. We turn walkthrough footage into listing reels and development promos — colour graded, cut to music, with clean motion text for price, location and features.",
    deliverables: [
      "Listing reels for Instagram and TikTok",
      "New development and project promos",
      "Real estate ads for Meta",
      "Colour grading and sky replacement",
      "Motion text for price, location and features",
      "Music, sound design and 4K–8K delivery",
    ],
    outcomes: [
      { label: "Premium", body: "Footage graded to make every room look its best." },
      { label: "Leads", body: "Ad-ready cuts for your listing campaigns." },
      { label: "Fast", body: "Listings edited in 24–48 hours, while they're still fresh." },
    ],
    formats: ["9:16", "16:9", "4:5"],
    niches: ["real-estate"],
    testimonials: [13],
    faqs: [
      {
        q: "Do you edit real estate listing videos?",
        a: "Yes — listing reels, walkthroughs, development promos and Meta ads for agents, brokers and developers.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
