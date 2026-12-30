"use client";

import { useRef } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";
import { nicheBySlug, type Video } from "@/content/portfolio";
import { useLightbox } from "./Lightbox";
import { LoopVideo } from "./LoopVideo";

const ratio = { "9:16": "aspect-[9/16]", "16:9": "aspect-video", "1:1": "aspect-square", "4:5": "aspect-[4/5]" } as const;

/** Portfolio card: plays on hover (or in view with `autoplay`). Click opens the lightbox with sound. */
export function VideoCard({
  video,
  className,
  showMeta = true,
  size = "md",
  autoplay = false,
}: {
  video: Video;
  className?: string;
  showMeta?: boolean;
  size?: "sm" | "md" | "lg";
  /** play muted while in view instead of on hover */
  autoplay?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const open = useLightbox();
  const niche = nicheBySlug(video.niche);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => open({ ...video, label: niche?.short })}
      aria-label={`Play ${video.title}${niche ? ` — ${niche.name}` : ""}`}
      className={clsx(
        "group relative block w-full overflow-hidden rounded-[18px] bg-panel text-left ring-1 ring-white/10 transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(43,179,168,0.45)] hover:ring-teal/50",
        ratio[video.aspect],
        className,
      )}
    >
      <LoopVideo src={video.preview ?? video.src} poster={video.poster} mode={autoplay ? "inview" : "hover"} hoverTarget={ref} className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />

      {/* gradient + meta */}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-90 transition-opacity group-hover:opacity-60" />
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-black/50 text-paper opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100"
      >
        <Icon name="volume" className="size-4" />
      </span>
      {video.duration && (
        <span aria-hidden="true" className="absolute top-3 left-3 rounded-md bg-black/55 px-1.5 py-0.5 font-mono text-[10.5px] text-paper/85 tabular-nums backdrop-blur-md">
          {video.duration}
        </span>
      )}
      {showMeta && (
        <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
          {niche && <span className="meta block text-teal-bright">{niche.short}</span>}
          <span className={clsx("mt-1.5 block font-semibold tracking-[-0.02em] text-paper", size === "lg" ? "text-[19px]" : size === "sm" ? "text-[13px]" : "text-[15px]")}>
            {video.title}
          </span>
        </span>
      )}
    </button>
  );
}
