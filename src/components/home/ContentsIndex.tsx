import Link from "next/link";
import { ReelCard } from "@/components/media/ReelCard";
import { nicheBySlug, videosFor } from "@/content/portfolio";
import { services } from "@/content/services";

/** The "CONTENTS" table from the Portfolio November cover — indexes the service pages. */
export function ContentsIndex() {
  return (
    <section aria-labelledby="contents-title" className="relative overflow-hidden bg-night py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_70%_40%,rgba(43,179,168,0.10),transparent_70%),radial-gradient(40%_60%_at_10%_80%,rgba(61,127,181,0.10),transparent_70%)]"
      />
      <div className="shell relative">
        <div className="meta flex items-center justify-between text-paper/80">
          <h2 id="contents-title">Contents</h2>
          <span className="text-mute">TrioTech Vision — What we edit</span>
        </div>

        <ol className="mt-8 border-t border-white/[0.09]">
          {services.map((s, i) => {
            const thumb = videosFor(s.niches[0]).find((v) => v.aspect === "9:16" && v.featured) ?? videosFor(s.niches[0]).find((v) => v.aspect === "9:16") ?? videosFor(s.niches[0])[0];
            return (
              <li key={s.slug} className="reveal" style={{ "--reveal-delay": `${i * 50}ms` } as React.CSSProperties}>
                <Link
                  href={`/${s.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 border-b border-white/[0.09] py-4 transition-colors hover:bg-white/[0.02] md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1fr)_9rem_2.75rem] md:py-3"
                >
                  <span className="meta text-dim tabular-nums">{s.index}</span>
                  <span className="font-display text-[clamp(1.5rem,3vw,2.15rem)] font-semibold tracking-[-0.035em] text-paper transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                    {s.name}
                  </span>
                  <span className="meta hidden text-mute md:block">{s.tags.join(" · ")}</span>
                  <span className="meta hidden text-right whitespace-nowrap text-paper/70 md:block">
                    {s.niches.reduce((n, slug) => n + videosFor(slug).length, 0)} edits
                  </span>
                  <span className="w-9 justify-self-end overflow-hidden rounded-[5px] ring-1 ring-white/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    {thumb && <ReelCard video={thumb} forceRatio="9:16" sizes="40px" />}
                  </span>
                  <span className="sr-only">{nicheBySlug(s.niches[0])?.name}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
