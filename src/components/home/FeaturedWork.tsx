import { VideoCard } from "@/components/media/VideoCard";
import { Button } from "@/components/ui/Button";
import { SectionRule } from "@/components/ui/SectionRule";
import { featured, niches, totalVideos } from "@/content/portfolio";

/** One video from every niche — hover to play, click for sound. Masonry so 9:16 and 16:9 mix naturally. */
export function FeaturedWork() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="relative bg-ink py-24 md:py-36">
      <div className="shell">
        <SectionRule label="Featured work" index="01" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
          <h2 id="featured-title" className="text-[clamp(2.8rem,7vw,6rem)] leading-[0.92]">
            <span className="editorial block text-paper/90">One from every</span>
            <span className="display block">
              niche. <span className="text-teal-bright">Hover to play.</span>
            </span>
          </h2>
          <div className="flex flex-col items-start gap-4">
            <p className="meta text-mute">
              {niches.length} niches · {totalVideos} edits
            </p>
            <Button href="/work" variant="ghost">
              Full portfolio
            </Button>
          </div>
        </div>

        <ul className="mt-14 columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
          {featured.map((v, i) => (
            <li key={v.id} className="reveal mb-3 break-inside-avoid md:mb-4" style={{ "--reveal-delay": `${(i % 4) * 70}ms` } as React.CSSProperties}>
              <VideoCard video={v} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
