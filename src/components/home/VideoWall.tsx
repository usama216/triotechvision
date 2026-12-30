"use client";

import clsx from "clsx";
import { useLightbox } from "@/components/media/Lightbox";
import { LoopVideo } from "@/components/media/LoopVideo";
import { nicheBySlug, videos } from "@/content/portfolio";

/**
 * Two counter-scrolling rows of every portfolio piece, each tile playing its muted preview
 * while on screen (off-screen tiles stay unloaded/paused). Pauses on hover; click for sound.
 */
export function VideoWall() {
  const open = useLightbox();
  const half = Math.ceil(videos.length / 2);
  const rows = [videos.slice(0, half), videos.slice(half)];

  return (
    <section aria-label="Portfolio wall" className="relative overflow-hidden border-y border-white/[0.06] bg-black py-10">
      {rows.map((row, r) => (
        <div key={r} className="group/row mask-fade-x overflow-hidden py-2">
          <ul
            className={clsx(
              "flex w-max items-center gap-3 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none",
              r === 0 ? "animate-marquee [animation-duration:70s]" : "animate-marquee [animation-direction:reverse] [animation-duration:80s]",
            )}
          >
            {[...row, ...row].map((v, i) => (
              <li key={`${v.id}-${i}`} aria-hidden={i >= row.length || undefined}>
                <button
                  type="button"
                  tabIndex={i >= row.length ? -1 : 0}
                  onClick={() => open({ ...v, label: nicheBySlug(v.niche)?.short })}
                  aria-label={`Play ${v.title}`}
                  className={clsx(
                    "group relative block overflow-hidden rounded-xl ring-1 ring-white/10 transition duration-500 hover:ring-teal/60",
                    "h-[clamp(180px,22vw,260px)] " + ({ "9:16": "aspect-[9/16]", "4:5": "aspect-[4/5]", "1:1": "aspect-square", "16:9": "aspect-video" } as const)[v.aspect],
                  )}
                >
                  <LoopVideo src={v.preview ?? v.src} poster={v.poster} mode="inview" className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-left text-[13px] font-semibold text-paper opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {v.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
