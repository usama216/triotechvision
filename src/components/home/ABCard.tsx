"use client";

import { useState } from "react";
import clsx from "clsx";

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
            onClick={() => setPick(k)}
            className={clsx(
              "group relative flex min-h-56 flex-col overflow-hidden rounded-2xl border p-3 text-left transition-all duration-500",
              k === "A" ? "bg-[#0c1626]" : "bg-[linear-gradient(180deg,#13304a,#0c1a2c)]",
              pick === k ? "border-teal-bright shadow-[0_0_0_4px_rgba(82,216,202,0.15)]" : "border-white/10 hover:border-white/25",
            )}
          >
            <span className={clsx("grid size-7 place-items-center rounded-md font-display text-sm font-bold", k === "B" ? "bg-teal text-ink" : "bg-white/10 text-paper")}>
              {k}
            </span>
            {k === "B" && (
              <span aria-hidden="true" className="absolute top-3 right-3 left-12 flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <i key={i} className={clsx("h-0.5 flex-1 rounded-full", i === 0 ? "bg-teal-bright" : "bg-white/20")} />
                ))}
              </span>
            )}
            {/* blurred speaker */}
            <span aria-hidden="true" className="absolute top-[28%] left-1/2 size-16 -translate-x-1/2 rounded-full bg-white/15 blur-md" />
            <span aria-hidden="true" className="absolute top-[52%] left-1/2 h-24 w-28 -translate-x-1/2 rounded-t-[50%] bg-white/10 blur-md" />
            {k === "A" ? (
              <span className="relative mt-auto text-center text-[11px] leading-snug text-paper/70">
                the one thing nobody tells you about growing online
              </span>
            ) : (
              <span className="display relative mt-auto text-center text-[clamp(1.2rem,2vw,1.6rem)] leading-[0.95] text-paper">
                <span className="text-teal-bright">Nobody</span> tells you this
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="mt-5 flex items-center justify-between text-[15px]">
        <span className="font-semibold text-paper">
          {pick === null ? "Pick A or B." : pick === "B" ? "B. Most people pick B." : "A? Most people scroll past A."}
        </span>
        <span className="meta text-dim">Be honest</span>
      </p>
    </div>
  );
}
