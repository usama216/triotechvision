import type { Metadata } from "next";
import { absoluteUrl, activeSocials, site } from "./site";
import type { Service } from "@/content/services";
import type { Video } from "@/content/portfolio";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** set to override the generated OG image */
  image?: string;
  noindex?: boolean;
};

/** Per-page metadata with canonical, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path, image, noindex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

const postalAddress = () => {
  const { locality, region, country } = site.address;
  if (!locality && !region && !country) return undefined;
  return {
    "@type": "PostalAddress",
    ...(locality ? { addressLocality: locality } : {}),
    ...(region ? { addressRegion: region } : {}),
    ...(country ? { addressCountry: country } : {}),
  };
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo-mark.svg"), width: 512, height: 512 },
        image: absoluteUrl("/opengraph-image"),
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
        ...(postalAddress() ? { address: postalAddress() } : {}),
        ...(site.foundingYear ? { foundingDate: site.foundingYear } : {}),
        areaServed: site.areaServed,
        knowsAbout: [
          "Video editing",
          "Ecommerce video ad editing",
          "Meta and TikTok ad editing",
          "UGC video editing",
          "Short-form video editing",
          "Podcast editing",
          "YouTube video editing",
          "AI video editing",
          "Motion graphics",
          "Real estate video editing",
        ],
        sameAs: activeSocials().map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/${service.slug}`)}#service`,
    name: service.headline,
    serviceType: service.headline,
    description: service.seoDescription,
    provider: { "@id": ORG_ID },
    areaServed: site.areaServed,
    url: absoluteUrl(`/${service.slug}`),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} deliverables`,
      itemListElement: service.deliverables.map((d) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: d },
      })),
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** Only reels with real media AND an upload date are eligible for VideoObject rich results. */
export function videoSchemas(reels: Video[]) {
  return reels
    .filter((r) => (r.src || r.vimeo || r.youtube) && r.poster && r.uploadDate)
    .map((r) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: r.title,
      description: r.description ?? `${r.title} — edited by ${site.name}.`,
      thumbnailUrl: [absoluteUrl(r.poster!)],
      uploadDate: r.uploadDate,
      ...(r.duration ? { duration: toIsoDuration(r.duration) } : {}),
      ...(r.src ? { contentUrl: absoluteUrl(r.src) } : {}),
      ...(r.youtube ? { embedUrl: `https://www.youtube.com/embed/${r.youtube}` } : {}),
      ...(r.vimeo ? { embedUrl: `https://player.vimeo.com/video/${r.vimeo}` } : {}),
      publisher: { "@id": ORG_ID },
    }));
}

function toIsoDuration(clock: string) {
  const [m, s] = clock.split(":").map(Number);
  return `PT${m ? `${m}M` : ""}${s ?? 0}S`;
}
