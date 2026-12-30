import { HeroOrbit } from "@/components/hero3d/HeroOrbit";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { fanVideos, orbitVideos } from "@/content/portfolio";
import { bookCallHref } from "@/lib/site";

/**
 * Split hero: the pitch on the left, the 3D "Reel Orbit" (real portfolio videos circling the
 * glass logo) on the right. The H1 is plain HTML so it paints first (LCP); the 3D scene
 * loads in idle time and falls back to the fanned reel deck.
 */
export function Hero() {
  const call = bookCallHref();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink pt-24 pb-10 md:pt-28 lg:pb-16">
      <div aria-hidden="true" className="particles pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-20%] right-[-15%] h-[100vh] w-[80vw] rounded-[50%] bg-[radial-gradient(closest-side,rgba(43,179,168,0.2),transparent)]"
      />

      <div className="shell relative">
        <div className="grid items-center gap-y-6 pt-4 lg:grid-cols-12 lg:gap-x-6 lg:pt-6">
          <div className="text-center lg:col-span-6 lg:text-left xl:col-span-6">
            <h1 id="hero-title">
              <span className="editorial rise block text-[clamp(2rem,4.4vw,3.9rem)] leading-[1] text-paper/90">Edits that stop the scroll</span>{" "}
              <span className="display rise mt-2 block text-[clamp(2.9rem,7vw,6.4rem)] text-paper" style={{ "--rise-delay": "90ms" } as React.CSSProperties}>
                and <span className="text-teal-bright">sell</span> the product.
              </span>
            </h1>

            <p
              className="rise mx-auto mt-7 max-w-[36rem] text-[17px] leading-relaxed text-mute md:text-lg lg:mx-0"
              style={{ "--rise-delay": "160ms" } as React.CSSProperties}
            >
              A video editing agency for <strong className="font-semibold text-paper">scroll-stopping</strong> Meta &amp; TikTok ads,{" "}
              <strong className="font-semibold text-paper">UGC that sells</strong> and short-form for DTC brands, plus every other video your brand
              needs. <strong className="font-semibold text-teal-bright">24-hour turnaround</strong> on short-form.
            </p>

            <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={{ "--rise-delay": "220ms" } as React.CSSProperties}>
              <Button href="/contact" data-track="cta_free_sample">
                Get a Free 15-Second Sample
              </Button>
              <Button href={call} variant="ghost" data-track="book_call" {...(call.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                Book a Call
              </Button>
            </div>

            <HeroTrust />
          </div>

          <HeroOrbit fan={fanVideos} orbit={orbitVideos} className="lg:col-span-6 xl:col-span-6" />
        </div>
      </div>
    </section>
  );
}

/** Upwork proof with the real platform mark. Facts from the brief only, no marketplace link. */
function HeroTrust() {
  return (
    <div className="rise mx-auto mt-9 max-w-[36rem] lg:mx-0" style={{ "--rise-delay": "260ms" } as React.CSSProperties}>
      <div className="relative overflow-hidden rounded-[22px] border border-[#14a800]/35 bg-gradient-to-br from-[#14a800]/[0.14] via-white/[0.03] to-transparent p-4 text-left shadow-[0_20px_60px_-30px_rgba(20,168,0,0.55)] sm:p-5">
        <div aria-hidden="true" className="pointer-events-none absolute -top-16 -left-10 size-40 rounded-full bg-[#14a800]/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-[#14a800] shadow-[0_8px_24px_-8px_rgba(20,168,0,0.8)]">
              <BrandMark name="upwork" className="h-6 w-auto" color="#ffffff" />
            </span>
            <span>
              <span className="flex items-center gap-2">
                <span className="font-display text-[20px] font-bold tracking-[-0.03em] text-paper">Upwork</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#14a800] px-2 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
                  <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden="true"><path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6Z" /></svg>
                  Top Rated
                </span>
              </span>
              <span className="mt-0.5 block text-[13px] text-mute">Rated by verified clients</span>
            </span>
          </div>
          <dl className="flex items-center gap-5 sm:gap-6">
            <div>
              <dt className="sr-only">Job Success</dt>
              <dd className="font-display text-[24px] leading-none font-bold tracking-[-0.03em] text-paper">100%</dd>
              <dd className="mt-1 text-[11px] tracking-wide text-mute uppercase">Job Success</dd>
            </div>
            <div>
              <dt className="sr-only">Rating</dt>
              <dd className="font-display text-[24px] leading-none font-bold tracking-[-0.03em] text-paper">5.0</dd>
              <dd className="mt-1 text-[11px] leading-none text-[#ffcf3f]" aria-label="5 out of 5 stars">★★★★★</dd>
            </div>
            <div>
              <dt className="sr-only">Jobs completed</dt>
              <dd className="font-display text-[24px] leading-none font-bold tracking-[-0.03em] text-paper">56</dd>
              <dd className="mt-1 text-[11px] tracking-wide text-mute uppercase">Jobs done</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
