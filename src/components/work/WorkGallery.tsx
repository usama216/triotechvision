"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { VideoCard } from "@/components/media/VideoCard";
import { niches, videos } from "@/content/portfolio";
import { balance } from "@/lib/masonry";

/**
 * Filterable wall of every portfolio video. Tabs sync with the URL hash (#ecommerce, #ugc …)
 * so service pages and the Contents index can deep-link to a niche.
 */
export function WorkGallery() {
  const [filter, setFilter] = useState("all");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (!niches.some((n) => n.slug === h)) return;
      setFilter(h);
      // deep link (#ecommerce …): bring the filtered gallery into view below the fixed header
      requestAnimationFrame(() => root.current?.scrollIntoView({ behavior: "instant", block: "start" }));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const pick = (slug: string) => {
    setFilter(slug);
    history.replaceState(null, "", slug === "all" ? location.pathname : `#${slug}`);
  };

  const list = filter === "all" ? videos : videos.filter((v) => v.niche === filter);
  const tabs = [{ slug: "all", name: "All work", count: videos.length }, ...niches.map((n) => ({ slug: n.slug, name: n.name, count: videos.filter((v) => v.niche === n.slug).length }))];

  return (
    <div ref={root} className="scroll-mt-28">
      <div role="tablist" aria-label="Filter by niche" className="mask-fade-x -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
        {tabs.map((t) => (
          <button
            key={t.slug}
            role="tab"
            type="button"
            aria-selected={filter === t.slug}
            onClick={() => pick(t.slug)}
            className={clsx(
              "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors",
              filter === t.slug ? "border-teal bg-teal text-ink" : "border-white/12 text-mute hover:border-white/30 hover:text-paper",
            )}
          >
            {t.name}
            <span className={clsx("font-mono text-[11px]", filter === t.slug ? "text-ink/70" : "text-dim")}>{t.count}</span>
          </button>
        ))}
      </div>
      {[2, 3, 4].map((n) => (
        <div key={`${filter}-${n}`} className={clsx("mt-10 grid gap-3", n === 2 ? "grid-cols-2 md:hidden" : n === 3 ? "hidden grid-cols-3 md:grid lg:hidden" : "hidden grid-cols-4 lg:grid")}>
          {balance(list, n).map((col, c) => (
            <ul key={c} className="flex flex-col gap-3">
              {col.map((v, i) => (
                <li key={v.id} className="rise" style={{ "--rise-delay": `${Math.min(i * n + c, 12) * 40}ms` } as React.CSSProperties}>
                  <VideoCard video={v} autoplay />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
