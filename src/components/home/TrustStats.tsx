"use client";

import { useEffect, useRef, useState } from "react";
import { LoopVideo } from "@/components/media/LoopVideo";
import { media } from "@/lib/media";
import { BrandMark } from "@/components/ui/BrandMark";
import { stats } from "@/lib/site";

type Stat = (typeof stats)[number];
const stat = (label: Stat["label"]) => stats.find((s) => s.label === label)!;

/* Preview clips the hero orbit already downloads, repeated here so the section adds no new videos. */
const clip = (id: string) => ({ src: media(`/media/work/${id}-preview.mp4`), poster: media(`/media/work/${id}.jpg`) });
function Reel({ id, className = "" }: { id: string; className?: string }) {
  const c = clip(id);
  return <LoopVideo src={c.src} poster={c.poster} mode="inview" className={`absolute inset-0 ${className}`} />;
}
const MOSAIC = ["ecom-protein-bar", "ugc-skin-product", "local-dental", "re-reel", "ai-heygen-reel", "podcast-jean-kang"];
const FILMSTRIP = ["th-awake-abroad", "doc-mega-projects", "faceless-crisis-story", "th-awake-abroad", "doc-mega-projects"];

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value); // SSR / no-JS shows the real number

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          setN(value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
      <span className="text-teal-bright">{suffix}</span>
    </span>
  );
}

function Num({ s, className = "" }: { s: Stat; className?: string }) {
  return (
    <span className={`display block text-paper ${className}`}>
      <Counter value={s.value} suffix={s.suffix} decimals={"decimals" in s ? s.decimals : 0} />
    </span>
  );
}

const card = "reveal relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02]";

/** Proof bento: every number is agency-supplied; reels are real portfolio previews. */
export function TrustStats() {
  const projects = stat("Video projects");
  const views = stat("Views generated");
  const tiktok = stat("TikTok followers");
  const jss = stat("Job Success");
  const jobs = stat("Jobs completed");
  const rating = stat("Average rating");
  const years = stat("Years editing");

  return (
    <section aria-labelledby="trust-title" className="relative z-20 border-t border-white/[0.07] bg-ink py-16 lg:py-24">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="lg:shrink-0">
            <h2 id="trust-title" className="display text-[clamp(2.2rem,4.6vw,3.8rem)] text-paper">
              Numbers we can <span className="editorial text-teal-bright">back up.</span>
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2 lg:max-w-[440px] lg:justify-end">
            <li className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-[14px] font-semibold text-ink">★ Top Rated</li>
            <li className="rounded-full border border-white/[0.12] px-4 py-2 text-[14px] font-semibold text-paper">100% Job Success</li>
            <li className="rounded-full border border-white/[0.12] px-4 py-2 text-[14px] font-semibold text-mute">Delivered before deadline</li>
            <li className="rounded-full border border-white/[0.12] px-4 py-2 text-[14px] font-semibold text-mute">24-hour turnaround on short-form</li>
          </ul>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {/* A — 300+ projects over a mosaic of real reels */}
          <article className={`${card} min-h-[380px] sm:col-span-2 lg:col-span-5 lg:row-span-2 lg:min-h-[520px]`}>
            <div aria-hidden className="absolute -inset-6 grid rotate-[-6deg] grid-cols-3 gap-2 opacity-75">
              {MOSAIC.map((id, i) => (
                <div key={id} className={`relative aspect-[9/16] overflow-hidden rounded-2xl ${i % 3 === 1 ? "translate-y-10" : ""}`}>
                  <Reel id={id} />
                </div>
              ))}
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
            <div className="relative flex h-full flex-col justify-end p-6 lg:p-8">
              <Num s={projects} className="text-[clamp(4rem,9vw,7.5rem)] leading-none" />
              <p className="mt-3 text-[17px] font-semibold text-paper">{projects.label}</p>
            </div>
          </article>

          {/* B — YouTube views */}
          <article className={`${card} flex flex-col lg:col-span-4`} style={{ "--reveal-delay": "80ms" } as React.CSSProperties}>
            <div className="relative aspect-[16/8] overflow-hidden">
              <Reel id="faceless-crisis-story" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <span aria-hidden className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-2xl bg-[#ff0033] shadow-[0_10px_40px_-6px_rgba(255,0,51,.7)]">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-6 fill-white"><path d="M8 5.5v13l10.5-6.5z" /></svg>
              </span>
            </div>
            <div className="flex items-end justify-between gap-4 p-6 pt-2">
              <div>
                <Num s={views} className="text-[clamp(2.8rem,4.4vw,3.8rem)] leading-none" />
                <p className="mt-2 text-[15px] font-semibold text-paper">{views.label} on YouTube</p>
              </div>
              <span className="inline-flex items-center">
                <BrandMark name="youtube" className="h-6 w-auto" color="#ff0033" />
              </span>
            </div>
          </article>

          {/* C — TikTok growth, tall phone-style tile */}
          <article className={`${card} min-h-[420px] lg:col-span-3 lg:row-span-2`} style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
            <Reel id="street-cmo-cfo" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/0" />
            <span className="absolute top-5 left-5 grid size-11 place-items-center rounded-2xl bg-black/70 ring-1 ring-white/15 backdrop-blur">
              <BrandMark name="tiktok" className="h-5 w-auto" color="#ffffff" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <Num s={tiktok} className="text-[clamp(3rem,4.6vw,4rem)] leading-none" />
              <p className="mt-2 text-[15px] font-semibold text-paper">TikTok followers, grown from 0</p>
            </div>
          </article>

          {/* D — Upwork record */}
          <article
            className={`${card} border-[#14a800]/30 bg-gradient-to-br from-[#14a800]/[0.14] to-transparent p-6 lg:col-span-4`}
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[#14a800]">
                <BrandMark name="upwork" className="h-5 w-auto" color="#ffffff" />
              </span>
              <span className="text-[17px] font-bold tracking-[-0.02em] text-paper">Upwork</span>
              <span className="rounded-full bg-[#14a800] px-2.5 py-1 text-[12px] font-bold text-white">★ Top Rated</span>
            </div>
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {[jss, jobs, rating].map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1.5 text-[12px] leading-snug text-mute">{s.label}</dt>
                  <dd><Num s={s} className="text-[clamp(1.9rem,2.8vw,2.5rem)] leading-none" /></dd>
                </div>
              ))}
            </dl>
          </article>

          {/* E — years editing, filmstrip timeline */}
          <article className={`${card} sm:col-span-2 lg:col-span-12`} style={{ "--reveal-delay": "320ms" } as React.CSSProperties}>
            <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:gap-10 lg:p-8">
              <div className="shrink-0">
                <Num s={years} className="text-[clamp(3rem,5vw,4.4rem)] leading-none" />
                <p className="mt-2 text-[15px] font-semibold text-paper">{years.label}</p>
                <p className="mt-1 text-[15px] text-mute">Since 2019</p>
              </div>
              <div className="min-w-0 flex-1">
                <div aria-hidden className="mask-fade-x flex gap-2 overflow-hidden">
                  {FILMSTRIP.map((id, i) => (
                    <div key={`${id}-${i}`} className="relative aspect-video w-[150px] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 lg:w-auto lg:min-w-0 lg:flex-1">
                      <Reel id={id} className="opacity-85" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

    </section>
  );
}
