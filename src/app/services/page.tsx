import Link from "next/link";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { ServiceMenu } from "@/components/home/ServiceMenu";
import { PageHeader } from "@/components/layout/PageHeader";
import { LoopVideo } from "@/components/media/LoopVideo";
import { faqs } from "@/content/faq";
import { nicheBySlug, videosFor } from "@/content/portfolio";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Video Editing Services — Ads, UGC, Short-Form, Podcasts & YouTube",
  description:
    "Video editing services for brands and businesses: ecommerce Meta & TikTok ads, UGC, short-form, podcast, YouTube, AI video, motion graphics and real estate editing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        meta={`${services.length} services · custom quote`}
        title="Video editing services"
        accent="for ads, social & long-form."
        intro="Pick a service to see the work, what's included and how we deliver. Not sure which fits? Send us one clip and we'll edit a free 15-second sample."
      />

      <section aria-label="All services" className="bg-ink pb-24 md:pb-32">
        <ul className="shell grid gap-4 md:grid-cols-2">
          {services.map((s, i) => {
            const niche = nicheBySlug(s.niches[0]);
            const clip = s.niches.flatMap((n) => videosFor(n)).find((v) => v.aspect === "9:16");
            return (
              <li key={s.slug} className="reveal" style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}>
                <Link
                  href={`/${s.slug}`}
                  className="group relative grid h-full grid-cols-[1fr_auto] gap-6 overflow-hidden rounded-[var(--radius-card)] border border-white/[0.07] p-7 transition-colors duration-500 hover:border-white/20 md:p-9"
                  style={{ background: `linear-gradient(160deg, ${niche?.tint ?? "#0e1726"}, #070b12 70%)` }}
                >
                  <div className="flex flex-col">
                    <span className="meta text-teal-bright">
                      {s.index}
                      {i === 0 && <span className="ml-3 rounded-full bg-teal/15 px-2 py-0.5 text-teal-bright">Most requested</span>}
                    </span>
                    <h2 className="display mt-10 text-[clamp(1.9rem,3.2vw,2.8rem)]">{s.headline}</h2>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-mute">{s.seoDescription}</p>
                    <span className="meta mt-auto pt-8 text-paper/70 transition-colors group-hover:text-teal-bright">
                      See the work →
                    </span>
                  </div>
                  {clip && (
                    <div className="relative aspect-[9/16] w-24 self-start overflow-hidden rounded-xl ring-1 ring-white/10 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-rotate-3 md:w-32">
                      <LoopVideo src={clip.preview ?? clip.src} poster={clip.poster} mode="inview" className="absolute inset-0" />
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ServiceMenu />
      <Faq items={faqs} index="02" />
      <FinalCta />
    </>
  );
}
