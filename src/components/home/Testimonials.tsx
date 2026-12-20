import clsx from "clsx";
import { testimonials, type Testimonial } from "@/content/testimonials";

function Stars() {
  return (
    <span className="text-[#f5a623]" aria-hidden="true">
      ★★★★★
    </span>
  );
}

function Card({ t, big }: { t: Testimonial; big?: boolean }) {
  return (
    <figure
      className={clsx(
        "reveal flex h-full flex-col rounded-[var(--radius-card)] border border-navy/10 bg-white shadow-[0_30px_60px_-45px_rgba(14,23,38,0.4)]",
        big ? "p-7 md:p-9" : "p-6",
      )}
    >
      <div className="flex items-center gap-2 text-[13px] font-semibold text-navy">
        <Stars />
        <span>5.0</span>
        <span className="text-navy/40">·</span>
        <span className="text-navy/60">Verified client</span>
      </div>
      <blockquote className={clsx("mt-5 flex-1 text-navy", big ? "text-[clamp(1.15rem,1.7vw,1.45rem)] leading-snug font-semibold tracking-[-0.02em]" : "text-[16px] leading-relaxed")}>
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="meta mt-6 border-t border-navy/10 pt-4 leading-snug text-teal-deep">{t.project}</figcaption>
    </figure>
  );
}

/**
 * Verbatim client reviews on a light section. Top three are larger.
 * Note: no Review/AggregateRating schema — Google treats reviews a business publishes about
 * itself as self-serving and ineligible for star rich results.
 */
export function Testimonials({ ids, index = "07", light = true }: { ids?: number[]; index?: string; light?: boolean }) {
  const list = ids ? testimonials.filter((t) => ids.includes(t.id)) : testimonials;
  const top = ids ? list : list.filter((t) => t.highlight);
  const rest = ids ? [] : list.filter((t) => !t.highlight);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className={clsx("relative overflow-hidden py-24 md:py-36", light ? "bg-sand text-navy" : "bg-ink")}>
      <div className="shell relative">
        <div className="meta flex items-center gap-4 text-teal-deep">
          <span>Reviews</span>
          <span aria-hidden="true" className="h-px flex-1 bg-current opacity-30" />
          <span>{index}</span>
        </div>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
          <h2 id="reviews-title" className={clsx("display text-[clamp(2.6rem,6vw,5.2rem)]", !light && "text-paper")}>
            Don&rsquo;t take our word.
            <span className="block text-teal-deep">Take theirs.</span>
          </h2>
          <p className="flex items-center gap-3 text-[15px] font-semibold">
            <span className="text-[22px] text-[#f5a623]">★★★★★</span>
            <span className={light ? "text-navy" : "text-paper"}>5.0 · Top Rated · 100% Job Success</span>
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {top.map((t) => (
            <Card key={t.id} t={t} big />
          ))}
        </div>
        {rest.length > 0 && (
          <div className="mt-4 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {rest.map((t) => (
              <div key={t.id} className="mb-4 break-inside-avoid">
                <Card t={t} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
