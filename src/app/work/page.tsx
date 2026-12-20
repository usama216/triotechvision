import Link from "next/link";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { FinalCta } from "@/components/home/FinalCta";
import { Showreel } from "@/components/home/Showreel";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReelCard } from "@/components/media/ReelCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionRule } from "@/components/ui/SectionRule";
import { ChapterOpener } from "@/components/work/ChapterOpener";
import { ReelViewer } from "@/components/work/ReelViewer";
import { WorkGallery } from "@/components/work/WorkGallery";
import { beforeAfter, chapters, totalVideos, videos } from "@/content/portfolio";
import { pageMetadata, videoSchemas } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio — Video Editing Work",
  description:
    "Our video editing portfolio: ecommerce and Meta ads, UGC, AI video, podcasts, talking-head, street interviews, real estate, motion graphics, documentaries and more.",
  path: "/work",
});

export default function WorkPage() {
  const schemas = videoSchemas(videos);
  return (
    <>
      {schemas.length > 0 && <JsonLd data={schemas} />}
      <PageHeader
        crumbs={[{ name: "Work", path: "/work" }]}
        meta={`${chapters.length} niches — ${totalVideos} videos — ${beforeAfter.length} before/after`}
        title={
          <>
            <span className="editorial font-light">Selected</span> work
          </>
        }
        intro="Every niche we edit, in one place. Hover any video to preview it, click to watch with sound."
      />

      <section aria-labelledby="gallery-title" className="bg-ink pb-24 md:pb-32">
        <div className="shell">
          <SectionRule label="All videos" index="01" />
          <h2 id="gallery-title" className="sr-only">
            All portfolio videos
          </h2>
          <div className="mt-10">
            <WorkGallery />
          </div>
        </div>
      </section>

      <Showreel />

      <BeforeAfter index="02" />

      {/* the Behance "CONTENTS" table, indexing chapters on this page */}
      <section aria-labelledby="work-contents" className="bg-night py-16 md:py-20">
        <div className="shell">
          <div className="meta flex items-center justify-between text-paper/80">
            <h2 id="work-contents">Contents</h2>
            <span className="text-mute">TrioTech Vision — Portfolio</span>
          </div>
          <ol className="mt-8 border-t border-white/[0.09]">
            {chapters.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`#chapter-${c.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 border-b border-white/[0.09] py-3 transition-colors hover:bg-white/[0.02] md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)_7rem_2.75rem]"
                >
                  <span className="meta text-dim">{c.index}</span>
                  <span className="font-display text-[clamp(1.5rem,3vw,2.15rem)] font-semibold tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-2">
                    {c.name}
                  </span>
                  <span className="meta hidden text-mute md:block">{c.tags.join(" · ")}</span>
                  <span className="meta hidden text-right text-paper/70 md:block">{c.videos.length} videos</span>
                  {c.videos[0] && (
                    <span className="w-9 justify-self-end overflow-hidden rounded-[5px] ring-1 ring-white/10">
                      <ReelCard video={c.videos[0]} forceRatio="9:16" sizes="40px" />
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {chapters
        .filter((c) => c.videos.length > 0)
        .map((c) => (
          <section key={c.slug} id={`chapter-${c.slug}`} aria-label={`Chapter ${c.index}: ${c.name}`} className="scroll-mt-16">
            <ChapterOpener chapter={c} />
            <ReelViewer chapter={c} />
          </section>
        ))}

      <FinalCta />
    </>
  );
}
