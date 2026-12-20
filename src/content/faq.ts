import { site } from "@/lib/site";

export const faqs = [
  {
    q: "How fast is your turnaround?",
    a: "Most projects are delivered in 24–48 hours, and short-form edits usually within 24 hours. Larger or long-form projects get a delivery date agreed up front.",
  },
  {
    q: "How many revisions are included?",
    a: "We revise until the edit matches your brief. Feedback is collected with timestamps, so changes are quick and precise — and once you explain how you want something done, we apply it to every future video.",
  },
  {
    q: "How do I send footage and how will I get the files?",
    a: "Share your raw footage through Google Drive, Dropbox or WeTransfer. Finished videos are delivered as high-quality MP4s (up to 4K–8K) via a shared link, sized for every platform you need.",
  },
  {
    q: "Which footage should I send?",
    a: "All raw clips, any B-roll, your logo and brand fonts, music preferences and one reference video you like. For podcasts, send each camera angle and the separate audio tracks if you have them.",
  },
  {
    q: "What time zone do you work in?",
    a: `Our team is based in Pakistan (GMT+5) and works in your time zone. Average response time is 0–4 hours, and we communicate in ${site.languages.join(", ")}.`,
  },
  {
    q: "How much does video editing cost?",
    a: "Every project gets a custom quote based on complexity — length, motion graphics, number of variants and monthly volume. Start with a free 15-second sample and we'll quote from there.",
  },
  {
    q: "Can you handle high volume or a monthly retainer?",
    a: "Yes. We work 30+ hours a week, scale to any volume and are open to long-term and retainer work for brands and agencies.",
  },
  {
    q: "Do you make AI videos?",
    a: "Yes. We create AI avatar videos with HeyGen, AI clones and AI-generated ads, and edit them with captions, B-roll and motion graphics so they look finished.",
  },
];

/** Process from the brief */
export const process = [
  { index: "01", title: "Send footage", body: "Share your raw clips and a short brief. No footage? Start with an AI or motion video." },
  { index: "02", title: "Hook & structure", body: "We find the strongest opening and plan the story before a single cut." },
  { index: "03", title: "Edit, motion & sound", body: "Pacing, captions, motion graphics, colour and sound design." },
  { index: "04", title: "Delivered in 24–48h", body: "Ad-ready exports for every platform, usually before the deadline." },
  { index: "05", title: "Revisions", body: "Timestamped feedback, applied exactly — and remembered for next time." },
];
