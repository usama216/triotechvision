import data from "./portfolio.json";

/**
 * Portfolio = src/content/portfolio.json (one JSON entry per video).
 * This file only adds types and helpers — edit the JSON to add or swap videos.
 */
export type Aspect = "9:16" | "16:9" | "1:1";

export type Video = {
  id: string;
  niche: string;
  title: string;
  aspect: Aspect;
  src?: string;
  poster?: string;
  vimeo?: string;
  youtube?: string;
  source?: string;
  featured?: boolean;
  /** set on real videos so they qualify for Google video results */
  uploadDate?: string;
  duration?: string;
  description?: string;
};

export type Niche = {
  slug: string;
  name: string;
  short: string;
  service: string;
  tint: string;
  tags: string[];
};

export type BeforeAfter = {
  id: string;
  title: string;
  label: string;
  aspect: Aspect;
  raw: string;
  edited: string;
  poster: string;
  rawPoster: string;
  source?: string;
};

export const niches = data.niches as Niche[];
export const videos = data.videos as Video[];
export const beforeAfter = data.beforeAfter as BeforeAfter[];
export const showreel = data.showreel;

export const nicheBySlug = (slug: string) => niches.find((n) => n.slug === slug);
export const videosFor = (slug: string) => videos.filter((v) => v.niche === slug);
export const featured = niches
  .map((n) => videos.find((v) => v.niche === n.slug && v.featured) ?? videosFor(n.slug)[0])
  .filter(Boolean) as Video[];

/** chapters = niches with their videos, in the Behance "Chapter 01 — n reels" structure */
export const chapters = niches.map((n, i) => ({
  ...n,
  index: String(i + 1).padStart(2, "0"),
  videos: videosFor(n.slug),
}));
export type Chapter = (typeof chapters)[number];

/** seven vertical reels for the fanned hero deck */
export const fanVideos = ["street", "ai", "ugc", "ecommerce", "local", "podcast", "real-estate"]
  .map((slug) => videos.find((v) => v.niche === slug && v.aspect === "9:16"))
  .filter(Boolean) as Video[];

export const totalVideos = videos.length;
