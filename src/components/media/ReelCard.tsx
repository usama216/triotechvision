import Image from "next/image";
import clsx from "clsx";
import { LogoMark } from "@/components/ui/Logo";
import { nicheBySlug, type Video } from "@/content/portfolio";

const ratio = { "9:16": "aspect-[9/16]", "16:9": "aspect-video", "1:1": "aspect-square", "4:5": "aspect-[4/5]" } as const;

/**
 * Static poster card (no JS). Used for thumbnails and blurred backdrops.
 * Falls back to a branded typographic card when a video has no poster yet.
 */
export function ReelCard({
  video,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 220px, 40vw",
  forceRatio,
}: {
  video: Video;
  className?: string;
  priority?: boolean;
  sizes?: string;
  forceRatio?: keyof typeof ratio;
}) {
  const niche = nicheBySlug(video.niche);
  const r = ratio[forceRatio ?? video.aspect];

  if (video.poster) {
    return (
      <div className={clsx("relative overflow-hidden bg-panel", r, className)}>
        <Image
          src={video.poster}
          alt={`${video.title} — ${niche?.name ?? "video"} edited by TrioTech Vision`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div role="img" aria-label={video.title} className={clsx("@container relative isolate flex flex-col overflow-hidden bg-[#070c14] text-paper", r, className)}>
      <div className="absolute -top-1/4 left-1/2 -z-10 aspect-square w-[130%] -translate-x-1/2 rounded-full bg-teal/25 blur-[40px]" />
      <LogoMark className="m-[7cqw] w-[9cqw]" />
      <p className="display mt-auto px-[7cqw] pb-[9cqw] text-[11cqw] leading-[0.92]">
        <span className="block">{niche?.short}</span>
        <span className="block text-teal-bright">{video.title}</span>
      </p>
    </div>
  );
}
