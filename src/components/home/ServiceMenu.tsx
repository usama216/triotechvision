import Link from "next/link";
import { LoopVideo } from "@/components/media/LoopVideo";
import { alsoOffer, offer, type OfferGroup } from "@/content/offer";
import { videos } from "@/content/portfolio";

const byId = new Map(videos.map((v) => [v.id, v]));

/* Tile placement around the centre reel. Percent translates are relative to each tile's own size. */
const TALL = [
  { box: "h-[70%] aspect-[9/16]", t: "translate(calc(-50% - 82%), -44%) rotate(-7deg)", z: "z-0" },
  { box: "h-[86%] aspect-[9/16]", t: "translate(-50%, -50%)", z: "z-10" },
  { box: "h-[70%] aspect-[9/16]", t: "translate(calc(-50% + 82%), -44%) rotate(7deg)", z: "z-0" },
];
const WIDE = [
  { box: "w-[46%] aspect-video", t: "translate(calc(-50% - 62%), -40%) rotate(-6deg)", z: "z-0" },
  { box: "w-[62%] aspect-video", t: "translate(-50%, -50%)", z: "z-10" },
  { box: "w-[46%] aspect-video", t: "translate(calc(-50% + 62%), -40%) rotate(6deg)", z: "z-0" },
];

/** Three looping reels per group. Reuses the previews the hero orbit already downloaded. */
function ReelStage({ group }: { group: OfferGroup }) {
  const reels = group.reels.map((id) => byId.get(id)).filter((v) => v !== undefined);
  const wide = reels[1]?.aspect === "16:9";
  const layout = wide ? WIDE : TALL;

  return (
    <div
      aria-hidden="true"
      className="relative h-[260px] overflow-hidden rounded-[22px] bg-[radial-gradient(90%_80%_at_50%_100%,#11524f_0%,#0b1826_55%,#070b12_100%)] sm:h-[300px]"
    >
      <div className="particles absolute inset-0 opacity-40" />
      {reels.map((v, i) => (
        <div
          key={`${v.id}-${i}`}
          className={`absolute top-1/2 left-1/2 overflow-hidden rounded-2xl ring-1 ring-white/15 ${layout[i].box} ${layout[i].z} ${
            i === 1 ? "shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]" : "opacity-80 brightness-75"
          }`}
          style={{ transform: layout[i].t }}
        >
          <LoopVideo src={v.preview ?? v.src} poster={v.poster} mode="inview" className="absolute inset-0" />
        </div>
      ))}
      <span className="meta absolute top-4 left-4 z-20 rounded-full bg-black/45 px-3 py-1.5 text-teal-bright backdrop-blur">{group.kicker}</span>
      <span className="meta absolute top-4 right-4 z-20 hidden rounded-full sm:inline bg-black/45 px-3 py-1.5 text-paper/80 backdrop-blur">
        {String(group.items.length).padStart(2, "0")} services
      </span>
    </div>
  );
}

/** Every service the agency sells: one link per group, the services themselves are a plain list. */
export function ServiceMenu() {
  return (
    <section id="services" aria-labelledby="menu-title" className="relative overflow-hidden bg-paper py-24 text-navy md:py-36">
      <div aria-hidden="true" className="particles pointer-events-none absolute inset-0 opacity-70 [filter:invert(0.7)]" />
      <div className="shell relative">
        <div className="meta flex items-center gap-4 text-teal-deep">
          <span>Services</span>
          <span aria-hidden="true" className="h-px flex-1 bg-current opacity-30" />
          <span>02</span>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="menu-title" className="display text-[clamp(2.6rem,6vw,5.2rem)] lg:col-span-8">
            Every video your brand needs.
            <span className="block text-teal-deep">One team, end to end.</span>
          </h2>
          <p className="text-[17px] leading-relaxed text-navy/70 lg:col-span-4">
            <strong className="text-navy">Conversion-focused</strong> ads, <strong className="text-navy">high-retention</strong> short-form,
            long-form that holds to the end, and AI and motion when there&rsquo;s no footage at all.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {offer.map((group, gi) => (
            <article
              key={group.title}
              aria-labelledby={`svc-${gi}`}
              className="reveal flex flex-col rounded-[var(--radius-card)] border border-navy/10 bg-white p-3 shadow-[0_30px_60px_-40px_rgba(14,23,38,0.35)]"
              style={{ "--reveal-delay": `${(gi % 2) * 80}ms` } as React.CSSProperties}
            >
              <ReelStage group={group} />

              <div className="flex flex-1 flex-col px-3 pt-6 pb-3 md:px-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 id={`svc-${gi}`} className="display text-[clamp(1.8rem,2.8vw,2.4rem)]">
                    {group.title}
                  </h3>
                  <Link
                    href={group.href}
                    className="group inline-flex h-10 items-center gap-2 rounded-full bg-navy pr-1.5 pl-4 text-[14px] font-semibold text-paper transition-colors duration-300 hover:bg-teal-deep"
                  >
                    See work<span className="sr-only">: {group.title}</span>
                    <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>

                <ol className="mt-5 grid border-t border-navy/[0.08]">
                  {group.items.map((item, i) => (
                    <li key={item.name} className="flex gap-4 border-b border-navy/[0.08] py-3.5 last:border-b-0">
                      <span className="meta mt-1 w-6 shrink-0 text-teal-deep">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block text-[16px] leading-snug font-bold tracking-[-0.015em] text-navy">{item.name}</span>
                        <span className="mt-0.5 block text-[14px] leading-snug text-navy/60">{item.benefit}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-4 flex flex-wrap items-center gap-2 rounded-[var(--radius-card)] border border-navy/10 bg-white p-6 md:p-8">
          <span className="meta mr-3 text-teal-deep">Also</span>
          {alsoOffer.map((x) => (
            <span key={x} className="rounded-full border border-navy/15 px-4 py-2 text-[14px] font-semibold text-navy">
              {x}
            </span>
          ))}
        </div>

        <p className="display reveal mt-16 text-center text-[clamp(1.8rem,3.6vw,3rem)]">
          &ldquo;Whatever video you need, <span className="text-teal-deep">one team handles it end to end.</span>&rdquo;
        </p>
      </div>
    </section>
  );
}
