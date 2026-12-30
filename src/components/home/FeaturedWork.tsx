import clsx from "clsx";
import { VideoCard } from "@/components/media/VideoCard";
import { Button } from "@/components/ui/Button";
import { SectionRule } from "@/components/ui/SectionRule";
import { featured } from "@/content/portfolio";
import { balance } from "@/lib/masonry";

/* the 5:47 VSL is a static screen recording, so it only lives in the full portfolio */
const list = featured.filter((v) => v.id !== "explainer-vsl");

/** One video from (almost) every niche, playing muted in view; click for sound. Masonry so 9:16 and 16:9 mix naturally. */
export function FeaturedWork() {
  return (
    <section id="featured" aria-labelledby="featured-title" className="relative bg-ink py-24 md:py-36">
      <div className="shell">
        <SectionRule label="Featured work" index="01" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
          <h2 id="featured-title" className="text-[clamp(2.8rem,7vw,6rem)] leading-[0.92]">
            <span className="editorial block text-paper/90">One from every</span>
            <span className="display block">
              niche. <span className="text-teal-bright">Tap for sound.</span>
            </span>
          </h2>
          <div className="flex flex-col items-start gap-4">
            <Button href="/work" variant="ghost">
              Full portfolio
            </Button>
          </div>
        </div>

        {[2, 4].map((n) => (
          <div key={n} className={clsx("mt-14 grid gap-3 md:gap-4", n === 2 ? "grid-cols-2 lg:hidden" : "hidden grid-cols-4 lg:grid")}>
            {balance(list, n).map((col, c) => (
              <ul key={c} className="flex flex-col gap-3 md:gap-4">
                {col.map((v, i) => (
                  <li key={v.id} className="reveal" style={{ "--reveal-delay": `${((c + i) % 4) * 70}ms` } as React.CSSProperties}>
                    <VideoCard video={v} autoplay />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

