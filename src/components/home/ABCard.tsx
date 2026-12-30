"use client";

import { useState } from "react";
import clsx from "clsx";
import { LoopVideo } from "@/components/media/LoopVideo";
import { media } from "@/lib/media";

/* Same real portfolio clip on both sides: A is a still frame, B is the cut playing. */
const CLIP = { src: media("/media/work/ecom-protein-bar-preview.mp4"), poster: media("/media/work/ecom-protein-bar.jpg") };

/** "Same clip. Which one keeps you watching? Comment A or B." — playable version of the post. */
export function ABCard() {
  const [pick, setPick] = useState<"A" | "B" | null>(null);

  return (
    <div className="flex h-full flex-col">
      <h3 className="display text-[clamp(1.8rem,2.8vw,2.5rem)]">
        Same clip.
        <span className="block text-teal-bright">Which one keeps you watching?</span>
      </h3>
      <div className="mt-6 grid flex-1 grid-cols-2 gap-3">
        {(["A", "B"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={pick === k}
            aria-label={k === "A" ? "Option A: a still frame" : "Option B: the edited clip playing"}
            onClick={() => setPick(k)}
            className={clsx(
              "group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border bg-black p-3 text-left transition-all duration-500",
              pick === k ? "border-teal-bright shadow-[0_0_0_4px_rgba(82,216,202,0.15)]" : "border-white/10 hover:border-white/25",
            )}
          >
            {k === "A" ? (
              // eslint-disable-next-line @next/next/no-img-element -- decorative still, same file the B side already loads as its poster
              <img src={CLIP.poster} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full object-cover opacity-60 grayscale" />
            ) : (
              <LoopVideo src={CLIP.src} poster={CLIP.poster} mode="inview" className="absolute inset-0" />
            )}
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/40" />
            <span className={clsx("relative grid size-7 place-items-center rounded-md font-display text-sm font-bold", k === "B" ? "bg-teal text-ink" : "bg-black/60 text-paper")}>
              {k}
            </span>
            {k === "B" && (
              <span aria-hidden="true" className="absolute top-3 right-3 left-12 flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <i key={i} className={clsx("h-0.5 flex-1 rounded-full", i === 0 ? "bg-teal-bright" : "bg-white/30")} />
                ))}
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="mt-5 text-[15px] font-semibold text-paper">
        {pick === null ? "Pick A or B." : pick === "B" ? "B. Pace, captions and motion keep people watching." : "A is a still frame. Motion is what stops the scroll."}
      </p>
    </div>
  );
}
