import clsx from "clsx";
import { LoopVideo } from "@/components/media/LoopVideo";
import { ReelCard } from "@/components/media/ReelCard";
import type { Chapter } from "@/content/portfolio";

/** "Chapter 01 — 2 videos" opener with a huge cream title and a live featured reel. */
export function ChapterOpener({
  chapter,
  headingLevel = "h2",
  className,
}: {
  chapter: Chapter;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const H = headingLevel;
  const featured = chapter.videos[0];
  const n = chapter.videos.length;
  const vertical = featured.aspect !== "16:9";

  return (
    <div className={clsx("relative isolate overflow-hidden", className)} style={{ backgroundColor: chapter.tint }}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 scale-125 opacity-35 blur-[70px] saturate-150">
        <div className="absolute top-1/4 right-[12%] h-2/3 w-1/3">
          <ReelCard video={featured} className="size-full" sizes="200px" forceRatio="9:16" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

      <div className="shell grid min-h-[min(72vh,600px)] items-center gap-10 py-20 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="text-[15px] font-semibold text-paper">
            Chapter {chapter.index} <span className="font-normal text-paper/60">— {n} {n === 1 ? "video" : "videos"}</span>
          </p>
          <H className="display reveal mt-20 text-[clamp(3.2rem,8vw,7.5rem)] text-cream md:mt-28">{chapter.name}</H>
          <p className="meta mt-6 text-paper/65">{chapter.tags.join(" · ")}</p>
        </div>
        <div className="reveal md:col-span-6 md:justify-self-end">
          <div
            className={clsx(
              "overflow-hidden rounded-[14px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/10",
              vertical ? "aspect-[9/16] w-[min(62vw,290px)]" : "aspect-video w-[min(86vw,520px)]",
            )}
          >
            <LoopVideo src={featured.preview ?? featured.src} poster={featured.poster} mode="inview" />
          </div>
        </div>
      </div>
    </div>
  );
}
