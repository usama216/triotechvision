"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

/**
 * Muted, looping, inline video that costs nothing until it's near the viewport.
 *  - "inview": plays while visible (hero fan)
 *  - "hover":  plays on hover with a mouse; on touch screens plays while mostly in view
 * Honours prefers-reduced-motion (stays on the poster unless hovered).
 */
export function LoopVideo({
  src,
  poster,
  mode = "inview",
  className,
  hoverTarget,
}: {
  src?: string;
  poster?: string;
  mode?: "inview" | "hover";
  className?: string;
  /** element whose hover should trigger play (defaults to the video's parent) */
  hoverTarget?: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  /** should be playing right now (in view, or hovered) — applied once the src is attached */
  const want = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const autoInView = !reduced && (mode === "inview" || !finePointer);

    const play = () => {
      want.current = true;
      if (el.getAttribute("src")) el.play().catch(() => {});
    };
    const pause = () => {
      want.current = false;
      el.pause();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        if (!autoInView) return;
        if (entry.intersectionRatio >= (mode === "inview" ? 0.25 : 0.6)) play();
        else pause();
      },
      { rootMargin: "250px 0px", threshold: [0, 0.25, 0.6] },
    );
    io.observe(el);

    const target = hoverTarget?.current ?? el.parentElement;
    const onEnter = () => {
      setNear(true);
      requestAnimationFrame(play);
    };
    const onLeave = () => {
      pause();
      el.currentTime = 0;
    };
    if (mode === "hover" && finePointer && target) {
      target.addEventListener("pointerenter", onEnter);
      target.addEventListener("pointerleave", onLeave);
      target.addEventListener("focusin", onEnter);
      target.addEventListener("focusout", onLeave);
    }
    return () => {
      io.disconnect();
      if (target) {
        target.removeEventListener("pointerenter", onEnter);
        target.removeEventListener("pointerleave", onLeave);
        target.removeEventListener("focusin", onEnter);
        target.removeEventListener("focusout", onLeave);
      }
    };
  }, [src, mode, hoverTarget]);

  // the src is attached on the render after it first comes near; start it if it was meant to be playing
  useEffect(() => {
    if (near && want.current) ref.current?.play().catch(() => {});
  }, [near]);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={clsx("pointer-events-none size-full object-cover", className)}
    />
  );
}
