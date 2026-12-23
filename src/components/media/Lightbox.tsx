"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";

export type LightboxItem = {
  title: string;
  src?: string;
  poster?: string;
  aspect: "9:16" | "16:9" | "1:1" | "4:5";
  vimeo?: string;
  youtube?: string;
  label?: string;
};

const Ctx = createContext<(item: LightboxItem) => void>(() => {});
export const useLightbox = () => useContext(Ctx);

/** One shared native <dialog> for every video on the site: sound on, controls, Esc/backdrop to close. */
export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [item, setItem] = useState<LightboxItem | null>(null);

  const open = useCallback((next: LightboxItem) => {
    setItem(next);
    if (typeof window !== "undefined" && "gtag" in window) {
      (window as unknown as { gtag: (...a: unknown[]) => void }).gtag("event", "video_open", { video_title: next.title });
    }
  }, []);

  useEffect(() => {
    if (item && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [item]);

  const close = () => dialog.current?.close();

  const embed = item?.youtube
    ? `https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&playsinline=1&rel=0`
    : item?.vimeo
      ? `https://player.vimeo.com/video/${item.vimeo}?autoplay=1&dnt=1`
      : null;

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        onClose={() => setItem(null)}
        onClick={(e) => e.target === dialog.current && close()}
        aria-label={item?.title ?? "Video"}
        className="m-auto max-h-[92dvh] max-w-[min(96vw,1200px)] overflow-visible bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {item && (
          <div className="flex flex-col items-center gap-4">
            <div
              className={clsx(
                "relative overflow-hidden rounded-2xl bg-black ring-1 ring-white/15",
                item.aspect === "9:16" && "aspect-[9/16] h-[min(80dvh,860px)]",
                item.aspect === "16:9" && "aspect-video w-[min(92vw,1180px)]",
                item.aspect === "1:1" && "aspect-square h-[min(80dvh,760px)]",
                item.aspect === "4:5" && "aspect-[4/5] h-[min(80dvh,820px)]",
              )}
            >
              {embed ? (
                <iframe src={embed} title={item.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="size-full border-0" />
              ) : (
                <video key={item.src} src={item.src} poster={item.poster} controls autoPlay playsInline className="size-full object-contain" />
              )}
            </div>
            <div className="flex w-full items-center justify-between gap-6 px-1">
              <p className="text-[15px] font-semibold text-paper">
                {item.title}
                {item.label && <span className="meta ml-3 text-teal-bright">{item.label}</span>}
              </p>
              <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full bg-white/10 text-paper hover:bg-white/20" aria-label="Close video">
                <Icon name="close" className="size-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}
