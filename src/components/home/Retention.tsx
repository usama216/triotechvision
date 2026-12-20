"use client";

import { useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { SectionRule } from "@/components/ui/SectionRule";

/**
 * Interactive version of the agency's "They left your first 3 seconds" post.
 * Curves are illustrative (labelled as such) — not client data.
 */
const curves = {
  raw: {
    line: "M0 22 C 26 22, 44 28, 58 120 C 70 170, 110 182, 200 188 S 420 196, 600 200",
    note: "0:03 · this is where they left",
  },
  edit: {
    line: "M0 22 C 50 24, 90 40, 150 62 S 300 96, 400 108 S 540 120, 600 124",
    note: "0:03 · hook rebuilt — they stayed",
  },
};

export function Retention() {
  const [mode, setMode] = useState<"raw" | "edit">("raw");
  const c = curves[mode];

  return (
    <section aria-labelledby="retention-title" className="relative overflow-hidden bg-[#060a11] py-24 md:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 size-[620px] rounded-full bg-teal/[0.12] blur-[120px]"
      />
      <div className="shell relative">
        <SectionRule label="Retention" index="04" />

        <div className="mt-12 grid items-end gap-12 lg:grid-cols-12">
          <h2 id="retention-title" className="display reveal text-[clamp(2.8rem,6.4vw,5.6rem)] lg:col-span-7">
            They didn&rsquo;t leave your video.
            <span className="block text-teal-bright">They left your first 3&nbsp;seconds.</span>
          </h2>
          <div className="reveal lg:col-span-5 lg:pb-3">
            <p className="text-[22px] leading-snug font-semibold tracking-[-0.02em] text-paper">
              We rebuild your first 3 seconds first.
            </p>
            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-mute">
              Most edits start at the beginning and work forward. Ours start at the drop-off. The opener gets
              rebuilt until it earns the next sentence — then the rest of the video gets cut to keep earning.
            </p>
          </div>
        </div>

        <figure className="reveal glass mt-14 rounded-[var(--radius-card)] p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <figcaption className="meta text-mute">Audience retention · illustrative</figcaption>
            <div role="group" aria-label="Compare edits" className="glass flex rounded-full p-1">
              {(
                [
                  ["raw", "Raw cut"],
                  ["edit", "TrioTech edit"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={mode === key}
                  onClick={() => setMode(key)}
                  className={clsx(
                    "rounded-full px-4 py-2 text-[13px] font-semibold transition-colors",
                    mode === key ? "bg-paper text-navy" : "text-mute hover:text-paper",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="meta hidden text-dim sm:block">0:00 — 0:30</span>
          </div>

          <div className="relative mt-6">
            <svg viewBox="0 0 600 220" className="h-auto w-full overflow-visible" role="img" aria-label={`Retention curve, ${mode === "raw" ? "raw cut drops sharply at three seconds" : "edited version holds most viewers"}`}>
              <defs>
                <linearGradient id="ret-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2bb3a8" stopOpacity="0.28" />
                  <stop offset="1" stopColor="#2bb3a8" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[55, 110, 165].map((y) => (
                <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />
              ))}
              <path
                d={`${c.line} L600 220 L0 220 Z`}
                fill="url(#ret-fill)"
                style={{ transition: "d 900ms cubic-bezier(0.16,1,0.3,1)" }}
              />
              <path
                d={c.line}
                fill="none"
                stroke={mode === "raw" ? "#eef2f6" : "#52d8ca"}
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ transition: "d 900ms cubic-bezier(0.16,1,0.3,1), stroke 400ms" }}
              />
              <line x1="60" x2="60" y1="0" y2="220" stroke="#52d8ca" strokeDasharray="3 4" strokeOpacity="0.7" />
              <circle cx="60" cy={mode === "raw" ? 128 : 50} r="6" fill="#06090f" stroke="#52d8ca" strokeWidth="2" style={{ transition: "cy 900ms cubic-bezier(0.16,1,0.3,1)" }} />
            </svg>
            <span className="absolute top-[8%] left-[14%] rounded-md border border-white/15 bg-ink/80 px-2.5 py-1.5 font-mono text-[11px] text-paper/90 backdrop-blur">
              {c.note}
            </span>
            <div className="relative mt-3 h-4 font-mono text-[10.5px] text-dim">
              {[
                ["0:00", 0],
                ["0:03", 10],
                ["0:10", 33.3],
                ["0:20", 66.6],
                ["0:30", 100],
              ].map(([t, x]) => (
                <span
                  key={t}
                  className={clsx("absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full", t === "0:03" && "text-teal-bright")}
                  style={{ left: `${x}%` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </figure>

        <div className="reveal mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="text-[16px] text-mute">
            Send us one short clip and we&rsquo;ll edit a{" "}
            <span className="font-semibold text-teal-bright">free 15-second sample.</span> See the quality first, then decide.
          </p>
          <Button href="/contact" data-track="cta_free_sample">Get a Free 15-Second Sample</Button>
        </div>
      </div>
    </section>
  );
}
