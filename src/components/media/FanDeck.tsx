"use client";

import clsx from "clsx";
import type { Video } from "@/content/portfolio";
import { useLightbox } from "./Lightbox";
import { LoopVideo } from "./LoopVideo";

/**
 * The fanned arc of vertical reels from the "Portfolio November" cover — every card is a
 * live, muted loop (loaded only when near the viewport). Click any card to watch with sound.
 */
export function FanDeck({ videos, className }: { videos: Video[]; className?: string }) {
  const open = useLightbox();
  const mid = (videos.length - 1) / 2;

  return (
    <div className={clsx("group/fan relative mx-auto flex h-[clamp(330px,47vw,590px)] items-end justify-center", className)}>
      {videos.map((video, i) => {
        const o = i - mid;
        const dist = Math.abs(o);
        return (
          <button
            key={video.id}
            type="button"
            onClick={() => open(video)}
            aria-label={`Play ${video.title}`}
            style={{ "--o": o, "--lift": `${dist * dist * 2.2}%`, zIndex: 10 - Math.round(dist) } as React.CSSProperties}
            className={clsx(
              "absolute bottom-[clamp(60px,8.5vw,124px)] w-[clamp(104px,14.5vw,204px)] origin-bottom transition-transform duration-[900ms] ease-[var(--ease-out-expo)]",
              "[transform:translateX(calc(var(--o)*78%))_translateY(var(--lift))_rotate(calc(var(--o)*6.5deg))]",
              "group-hover/fan:[transform:translateX(calc(var(--o)*92%))_translateY(calc(var(--lift)*1.25))_rotate(calc(var(--o)*8deg))]",
              "hover:!z-20 focus-visible:!z-20",
              dist > 2 && "max-sm:hidden",
            )}
          >
            <span
              className={clsx(
                "block aspect-[9/16] overflow-hidden rounded-[14px] bg-panel shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition-transform duration-500 hover:scale-[1.04]",
                dist === 0 && "ring-teal/50",
              )}
            >
              <LoopVideo src={video.preview ?? video.src} poster={video.poster} mode="inview" />
            </span>
          </button>
        );
      })}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] bottom-0 h-24 rounded-[50%] bg-teal/20 blur-3xl" />
    </div>
  );
}
