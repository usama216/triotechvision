"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { SectionRule } from "@/components/ui/SectionRule";
import { beforeAfter } from "@/content/portfolio";

/**
 * Raw vs Edited, on one frame: both clips play in sync and a draggable divider reveals one
 * over the other. Quick toggles jump straight to "Raw" or "Edited".
 */
export function BeforeAfter({ index = "04", compact = false }: { index?: string; compact?: boolean }) {
  const [sel, setSel] = useState(0);
  const [pos, setPos] = useState(50); // % of the edited clip visible from the left
  const raw = useRef<HTMLVideoElement>(null);
  const edit = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const item = beforeAfter[sel];

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "150px 0px", threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // keep both clips running together
  useEffect(() => {
    const a = raw.current;
    const b = edit.current;
    if (!a || !b) return;
    if (!visible) {
      a.pause();
      b.pause();
      return;
    }
    a.currentTime = 0;
    b.currentTime = 0;
    Promise.all([a.play(), b.play()]).catch(() => {});
    const t = setInterval(() => {
      if (Math.abs(a.currentTime - b.currentTime) > 0.15) a.currentTime = b.currentTime;
    }, 1000);
    return () => clearInterval(t);
  }, [visible, sel]);

  const vertical = item.aspect === "9:16";

  const content = (
    <div className={clsx("grid items-center gap-10", !compact && "lg:grid-cols-12")}>
      <div className={clsx(!compact && "lg:col-span-5")}>
        <ul className="grid gap-2" aria-label="Choose a before and after example">
          {beforeAfter.map((b, i) => (
            <li key={b.id}>
              <button
                type="button"
                aria-pressed={i === sel}
                onClick={() => {
                  setSel(i);
                  setPos(50);
                }}
                className={clsx(
                  "flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors",
                  i === sel ? "border-teal/60 bg-teal/10" : "border-white/10 hover:border-white/25",
                )}
              >
                <span>
                  <span className="block text-[16px] font-semibold text-paper">{b.title}</span>
                  <span className="mt-1 block text-[14px] text-mute">{b.label}</span>
                </span>
                <span className="meta shrink-0 text-dim">{b.aspect}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={clsx("flex flex-col items-center", !compact && "lg:col-span-7")}>
        <div
          ref={frame}
          className={clsx(
            "relative overflow-hidden rounded-[var(--radius-card)] bg-black ring-1 ring-white/10 select-none",
            vertical ? "aspect-[9/16] w-[min(80vw,360px)]" : "aspect-video w-full",
          )}
        >
          <video ref={raw} key={`r-${item.id}`} src={visible ? item.raw : undefined} poster={item.rawPoster} muted loop playsInline preload="none" aria-hidden="true" className="absolute inset-0 size-full object-cover" />
          <video
            ref={edit}
            key={`e-${item.id}`}
            src={visible ? item.edited : undefined}
            poster={item.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />
          {/* divider */}
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-paper shadow-[0_0_20px_rgba(82,216,202,0.8)]" style={{ left: `${pos}%` }}>
            <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-navy shadow-xl">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6-6 6 6 6m6-12 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
          <span className="meta absolute top-4 left-4 rounded-full bg-black/60 px-3 py-2 text-teal-bright backdrop-blur">Edited</span>
          <span className="meta absolute top-4 right-4 rounded-full bg-black/60 px-3 py-2 text-paper/80 backdrop-blur">Raw</span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Drag to compare raw and edited"
            className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          />
        </div>
        <div className="glass mt-5 flex rounded-full p-1" role="group" aria-label="Show raw or edited">
          {(
            [
              ["Raw", 0],
              ["Compare", 50],
              ["Edited", 100],
            ] as const
          ).map(([label, v]) => (
            <button
              key={label}
              type="button"
              aria-pressed={pos === v}
              onClick={() => setPos(v)}
              className={clsx("rounded-full px-5 py-2 text-[13px] font-semibold transition-colors", pos === v ? "bg-paper text-navy" : "text-mute hover:text-paper")}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-[14px] text-mute">{item.label}</p>
      </div>
    </div>
  );

  if (compact) return content;

  return (
    <section id="before-after" aria-labelledby="ba-title" className="relative overflow-hidden bg-[#060a11] py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 size-[620px] rounded-full bg-teal/[0.1] blur-[120px]" />
      <div className="shell relative">
        <SectionRule label="Before / After" index={index} />
        <h2 id="ba-title" className="display reveal mt-12 max-w-4xl text-[clamp(2.6rem,6vw,5.2rem)]">
          Same footage.
          <span className="block text-teal-bright">Drag to see the edit.</span>
        </h2>
        <div className="mt-14">{content}</div>
      </div>
    </section>
  );
}
