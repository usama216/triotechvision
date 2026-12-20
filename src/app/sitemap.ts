import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/${s.slug}`, s.slug === "ecommerce-ad-editing" ? 0.95 : 0.85)),
    page("/work", 0.8, "weekly"),
    page("/about", 0.6),
    page("/contact", 0.7),
  ];
}
