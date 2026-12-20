"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { showreel } from "@/content/portfolio";

/** Hero showreel: autoplays muted while in view, with a sound toggle. Ends on the logo animation (in the cut). */
export function Showreel() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const vertical = window.matchMedia("(max-width: 640px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSrc((s) => s ?? (vertical && showreel.vertical ? showreel.vertical : showreel.src));
          if (!reduced) el.play().catch(() => {});
        } else el.pause();
      },
      { rootMargin: "200px 0px", threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative">
      {/* rotating light edge */}
      <div aria-hidden="true" className="glow-ring absolute -inset-px rounded-[calc(var(--radius-card)+1px)] opacity-70 blur-[1px]" />
      <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-black ring-1 ring-white/10">
        <video
          ref={ref}
          src={src}
          poster={showreel.poster}
          muted={muted}
          loop
          playsInline
          preload="none"
          aria-label="TrioTech Vision showreel"
          className="aspect-[9/16] w-full object-cover sm:aspect-video"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 md:p-6">
          <span className="meta inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-2 text-paper backdrop-blur-md">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-signal" /> Showreel
          </span>
          <span className="meta hidden rounded-full bg-black/50 px-3 py-2 text-paper/80 backdrop-blur-md sm:inline">
            Ads · UGC · Short-form · Podcast · YouTube
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            const el = ref.current;
            if (!el) return;
            el.muted = !muted;
            setMuted(!muted);
            el.play().catch(() => {});
          }}
          aria-pressed={!muted}
          aria-label={muted ? "Turn sound on" : "Mute"}
          className="absolute right-4 bottom-4 inline-flex h-11 items-center gap-2 rounded-full bg-paper px-4 text-[14px] font-semibold text-navy transition hover:bg-white md:right-6 md:bottom-6"
        >
          <Icon name={muted ? "mute" : "volume"} className="size-4" />
          {muted ? "Sound on" : "Mute"}
        </button>
      </div>
    </div>
  );
}
