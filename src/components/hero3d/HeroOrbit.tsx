"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { FanDeck } from "@/components/media/FanDeck";
import { useLightbox } from "@/components/media/Lightbox";
import type { Video } from "@/content/portfolio";

/**
 * 3D hero: the SSR'd FanDeck shows first (fast LCP, works without WebGL), then the three.js
 * "Reel Orbit" loads in idle time and cross-fades in. Reduced-motion, Save-Data and
 * WebGL-less devices keep the FanDeck.
 */
export function HeroOrbit({ fan, orbit, className }: { fan: Video[]; orbit: Video[]; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const open = useLightbox();
  const [ready, setReady] = useState(false);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = (() => {
      try {
        return !!document.createElement("canvas").getContext("webgl2");
      } catch {
        return false;
      }
    })();
    if (!gl || nav.connection?.saveData || reduced) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;
    const start = () =>
      import("./orbitScene").then(({ mountOrbit }) => {
        if (cancelled) return;
        dispose = mountOrbit(el, {
          items: orbit.map((v) => ({ id: v.id, src: v.preview ?? v.src, poster: v.poster, aspect: v.aspect })),
          onOpen: (id) => {
            const v = orbit.find((x) => x.id === id);
            if (v) openRef.current(v);
          },
          onReady: () => setReady(true),
          reducedMotion: reduced,
          compact: window.innerWidth < 768,
        });
      });
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
    const handle = idle(() => void start(), { timeout: 2500 });

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && typeof handle === "number") window.cancelIdleCallback(handle);
      dispose?.();
    };
  }, [orbit]);

  return (
    <div className={clsx("relative h-[clamp(380px,80vw,560px)] lg:h-[min(78vh,680px)]", className)}>
      <div className={clsx("absolute inset-0 transition-opacity duration-700", ready && "pointer-events-none opacity-0")} aria-hidden={ready || undefined}>
        {!ready && <FanDeck videos={fan} className="h-full lg:origin-bottom lg:scale-[0.62]" />}
      </div>
      <div
        ref={host}
        className={clsx(
          "absolute inset-x-[-4vw] top-0 bottom-0 transition-opacity lg:inset-x-[-3vw] duration-[1.2s] [mask-image:radial-gradient(ellipse_at_center,#000_58%,transparent_78%)]",
          ready ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      {ready && (
        <>
          <p className="meta pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-dim max-md:hidden">Drag to spin · click a reel to watch</p>
          <ul className="sr-only">
            {orbit.map((v) => (
              <li key={v.id}>
                <button type="button" onClick={() => open(v)}>
                  Play {v.title}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
