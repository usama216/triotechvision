"use client";

import { useState } from "react";
import clsx from "clsx";
import { ReelCard } from "@/components/media/ReelCard";
import { VideoCard } from "@/components/media/VideoCard";
import type { Chapter } from "@/content/portfolio";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The Behance reel frame: title + format tag, centred player with a hairline border,
 * neighbouring videos left/right, and a huge hollow "01 / 08" counter.
 */
export function ReelViewer({ chapter }: { chapter: Chapter }) {
  const [active, setActive] = useState(0);
  const items = chapter.videos;
  const video = items[active];
  const before = items.slice(0, active).slice(-3);
  const after = items.slice(active + 1, active + 4);
  const go = (i: number) => setActive((i + items.length) % items.length);
  const vertical = video.aspect !== "16:9";

  const thumb = (i: number) => (
    <li key={items[i].id} className={clsx("hidden sm:block", items[i].aspect !== "16:9" ? "w-[clamp(56px,7vw,96px)]" : "w-[clamp(110px,13vw,170px)]")}>
      <button type="button" onClick={() => go(i)} aria-label={`Show ${items[i].title}`} className="block w-full overflow-hidden rounded-lg opacity-70 ring-1 ring-white/10 transition hover:opacity-100">
        <ReelCard video={items[i]} sizes="170px" />
      </button>
    </li>
  );

  return (
    <div className="relative overflow-hidden py-10 md:py-14" style={{ backgroundColor: `color-mix(in oklab, ${chapter.tint} 82%, black)` }}>
      <div className="shell relative">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-bold tracking-[-0.03em] text-cream">{chapter.short}</span>
            <span className="meta rounded-md border border-teal/60 px-2 py-1 text-teal-bright">{video.aspect}</span>
          </div>
          <p aria-live="polite" className="text-right leading-none">
            <span className="outline-num font-display text-[clamp(3rem,7vw,5.6rem)] font-light tracking-[-0.04em] text-cream">{pad(active + 1)}</span>
            <span className="font-display text-[clamp(1.1rem,2vw,1.6rem)] font-bold text-teal-bright"> / {pad(items.length)}</span>
            <span className="sr-only"> — {video.title}</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-6">
          <ul className="flex justify-end gap-2 md:gap-3">
            {before.map((v) => thumb(items.indexOf(v)))}
          </ul>
          <div className={vertical ? "w-[min(68vw,330px)]" : "w-[min(88vw,640px)]"}>
            <VideoCard key={video.id} video={video} showMeta={false} autoplay className="ring-cream/40" />
            <p className="mt-4 text-center text-[14px] text-paper/80">{video.title}</p>
          </div>
          <ul className="flex gap-2 md:gap-3">
            {after.map((v) => thumb(items.indexOf(v)))}
          </ul>
        </div>

        {items.length > 1 && (
          <div className="mt-8 flex items-center gap-4">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous video" className="grid size-10 place-items-center rounded-full border border-white/15 text-paper transition hover:border-white/40">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="flex flex-1 gap-1.5" role="group" aria-label={`${chapter.name} videos`}>
              {items.map((v, i) => (
                <button key={v.id} type="button" aria-current={i === active ? "true" : undefined} aria-label={v.title} onClick={() => go(i)} className="group h-6 flex-1">
                  <span className={clsx("block h-[3px] rounded-full transition-colors", i === active ? "bg-teal-bright" : i < active ? "bg-paper/50" : "bg-white/15 group-hover:bg-white/30")} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next video" className="grid size-10 place-items-center rounded-full border border-white/15 text-paper transition hover:border-white/40">
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 3 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
