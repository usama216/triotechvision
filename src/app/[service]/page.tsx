import Link from "next/link";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { PageHeader } from "@/components/layout/PageHeader";
import { VideoCard } from "@/components/media/VideoCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { SectionRule } from "@/components/ui/SectionRule";
import { ChapterOpener } from "@/components/work/ChapterOpener";
import { chapters, nicheBySlug, videosFor } from "@/content/portfolio";
import { getService, services } from "@/content/services";
import { pageMetadata, serviceSchema, videoSchemas } from "@/lib/seo";
import { bookCallHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[service]">) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.seoTitle, description: service.seoDescription, path: `/${service.slug}` });
}

/** pages where the raw-vs-edited comparison is relevant */
const showBeforeAfter = new Set(["podcast-editing", "real-estate-video-editing", "youtube-video-editing"]);

export default async function ServicePage({ params }: PageProps<"/[service]">) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const work = service.niches.flatMap((n) => videosFor(n));
  const lead = chapters.find((c) => c.slug === service.niches[0]);
  const others = services.filter((s) => s.slug !== service.slug);
  const schemas = videoSchemas(work);
  const call = bookCallHref();

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      {schemas.length > 0 && <JsonLd data={schemas} />}
      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/${service.slug}` },
        ]}
        meta={`Service ${service.index} — ${service.formats.join(" · ")}`}
        title={service.headline}
        accent={service.accent}
        intro={<p>{service.intro}</p>}
      >
        <div className="rise mt-10 flex flex-wrap gap-3" style={{ "--rise-delay": "200ms" } as React.CSSProperties}>
          <Button href="/contact" data-track="cta_free_sample">
            Get a Free 15-Second Sample
          </Button>
          <Button
            href={call}
            variant="ghost"
            data-track="book_call"
            {...(call.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
          >
            Book a Call
          </Button>
        </div>
        <p className="rise meta mt-6 text-dim" style={{ "--rise-delay": "280ms" } as React.CSSProperties}>
          ★★★★★ 5.0 · Top Rated on Upwork · 100% Job Success · 24–48h turnaround
        </p>
      </PageHeader>

      {/* portfolio first — the client wants maximum video on every page */}
      <section aria-labelledby="work-title" className="bg-ink pb-24 md:pb-32">
        <div className="shell">
          <SectionRule label="The work" index={String(work.length).padStart(2, "0")} />
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-title" className="display text-[clamp(2.2rem,4.4vw,3.8rem)]">
              {service.name} we&rsquo;ve edited.
              <span className="editorial block text-[0.7em] text-teal-bright">Hover to preview · click to watch with sound.</span>
            </h2>
            <ul className="flex flex-wrap gap-2">
              {service.niches.map((n) => (
                <li key={n}>
                  <Link
                    href={`/work#${n}`}
                    className="inline-flex h-9 items-center rounded-full border border-white/12 px-4 text-[13px] text-mute hover:border-white/30 hover:text-paper"
                  >
                    {nicheBySlug(n)?.name ?? n}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-12 grid grid-cols-2 items-start gap-3 md:grid-cols-3 lg:grid-cols-4">
            {work.map((v, i) => (
              <li key={v.id} className="reveal" style={{ "--reveal-delay": `${(i % 4) * 60}ms` } as React.CSSProperties}>
                <VideoCard video={v} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {lead && lead.videos.length > 0 && <ChapterOpener chapter={lead} />}

      <section id="deliverables" aria-labelledby="deliverables-title" className="bg-night py-24 md:py-32">
        <div className="shell">
          <SectionRule label="What's included" index={service.index} />
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <h2 id="deliverables-title" className="display text-[clamp(2.4rem,4.6vw,4rem)] lg:col-span-5">
              Every {service.name.toLowerCase()} edit
              <span className="block text-teal-bright">includes.</span>
            </h2>
            <ol className="border-t border-white/[0.09] lg:col-span-7">
              {service.deliverables.map((d, i) => (
                <li key={d} className="reveal flex items-baseline gap-6 border-b border-white/[0.09] py-5">
                  <span className="meta text-dim tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[clamp(1.1rem,1.8vw,1.4rem)] font-semibold tracking-[-0.02em] text-paper">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="outcomes-title" className="bg-ink py-24 md:py-32">
        <div className="shell">
          <h2 id="outcomes-title" className="sr-only">
            What you get
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {service.outcomes.map((o, i) => (
              <li
                key={o.label}
                className="reveal glass rounded-[var(--radius-card)] p-7 md:p-9"
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="meta text-teal-bright">{o.label}</span>
                <p className="mt-6 text-[19px] leading-snug font-semibold tracking-[-0.02em] text-paper">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showBeforeAfter.has(service.slug) && <BeforeAfter index="02" compact />}

      {service.testimonials.length > 0 && <Testimonials ids={service.testimonials} index="03" />}

      <Process index="04" />

      {service.faqs.length > 0 && (
        <Faq
          items={service.faqs}
          index="05"
          title={
            <>
              {service.name}
              <span className="block text-teal-bright">questions.</span>
            </>
          }
        />
      )}

      <nav aria-label="Other services" className="border-t border-white/[0.06] bg-ink py-16">
        <div className="shell">
          <p className="meta text-dim">More services</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/${s.slug}`}
                  className="inline-flex h-11 items-center rounded-full border border-white/12 px-5 text-[14px] font-semibold text-mute transition-colors hover:border-white/30 hover:text-paper"
                >
                  {s.headline}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <FinalCta />
    </>
  );
}
