"use client";

import { useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { ReelViewer } from "@/components/work/ReelViewer";
import { chapters } from "@/content/portfolio";

/** Niche-by-niche reel viewer (Behance chapter frame) with a chapter switcher. */
export function SelectedWork({ index = "05" }: { index?: string }) {
  const [idx, setIdx] = useState(0);
  const chapter = chapters[idx];

  return (
    <section id="work" aria-labelledby="work-title" className="relative">
      <div className="relative overflow-hidden bg-ink pt-24 pb-12 md:pt-36">
        <div className="shell">
          <div className="meta flex items-center justify-between text-mute">
            <span>Chapters · {index}</span>
            <span>
              Chapter {chapter.index} / {String(chapters.length).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <h2 id="work-title" className="text-[clamp(3rem,8vw,7rem)] leading-[0.92]">
              <span className="editorial block text-paper/90">Edited</span>
              <span className="display block text-paper">
                to be <span className="text-teal-bright">watched.</span>
              </span>
            </h2>
            <Button href="/work" variant="ghost">
              All work
            </Button>
          </div>

          <div role="group" aria-label="Choose a niche" className="mt-12 flex flex-wrap gap-2">
            {chapters.map((c, i) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={i === idx}
                onClick={() => setIdx(i)}
                className={clsx(
                  "flex h-10 items-center gap-2.5 rounded-full border px-4 text-[13.5px] font-semibold transition-colors",
                  i === idx ? "border-transparent bg-paper text-navy" : "border-white/12 text-mute hover:border-white/30 hover:text-paper",
                )}
              >
                <span className="font-mono text-[10px] opacity-60">{c.index}</span>
                {c.short}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ReelViewer key={chapter.slug} chapter={chapter} />
    </section>
  );
}
