import { FanDeck } from "@/components/media/FanDeck";
import { AnimatedLogo } from "@/components/ui/AnimatedLogo";
import { Button } from "@/components/ui/Button";
import { fanVideos } from "@/content/portfolio";
import { bookCallHref } from "@/lib/site";

export function Hero() {
  const year = new Date().getFullYear();
  const call = bookCallHref();

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ink pt-28 md:pt-32">
      <div aria-hidden="true" className="particles pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-30%] left-1/2 h-[90vh] w-[110vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(43,179,168,0.18),transparent)]"
      />

      <div className="shell relative">
        <div className="meta flex items-center justify-between text-mute">
          <span>Meta &amp; TikTok ad editing</span>
          <span className="hidden sm:inline">Vol. 01 — {year}</span>
        </div>

        <AnimatedLogo className="mx-auto mt-10 w-12 md:w-14" />

        <h1 id="hero-title" className="mx-auto mt-8 max-w-[1100px] text-center">
          <span className="meta rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-paper/80">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-teal-bright" />
            Video editing agency for ads, UGC &amp; short-form
          </span>{" "}
          <span className="editorial rise block text-[clamp(2.1rem,5.8vw,5rem)] leading-[1] text-paper/90">
            Edits that stop the scroll
          </span>{" "}
          <span className="display rise mt-2 block text-[clamp(3rem,9.6vw,8.4rem)] text-paper" style={{ "--rise-delay": "90ms" } as React.CSSProperties}>
            and <span className="text-teal-bright">sell</span> the product.
          </span>
        </h1>

        <p className="rise mx-auto mt-7 max-w-[38rem] text-center text-[17px] leading-relaxed text-mute md:text-lg" style={{ "--rise-delay": "160ms" } as React.CSSProperties}>
          <strong className="font-semibold text-paper">Scroll-stopping</strong> Meta &amp; TikTok ads,{" "}
          <strong className="font-semibold text-paper">UGC that sells</strong> and short-form for DTC brands — plus every other video your brand
          needs. <strong className="font-semibold text-teal-bright">24-hour turnaround</strong> on short-form.
        </p>

        <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3" style={{ "--rise-delay": "220ms" } as React.CSSProperties}>
          <Button href="/contact" data-track="cta_free_sample">
            Get a Free 15-Second Sample
          </Button>
          <Button href={call} variant="ghost" data-track="book_call" {...(call.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
            Book a Call
          </Button>
        </div>

        <p className="rise meta mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-mute" style={{ "--rise-delay": "260ms" } as React.CSSProperties}>
          <span className="text-[#ffcf3f]">★★★★★</span>
          <span className="text-paper">5.0</span>
          <span>·</span>
          <span className="text-paper">Top Rated</span>
          <span>·</span>
          <span className="text-paper">100% Job Success</span>
          <span>·</span>
          <span>300+ projects</span>
        </p>

        <FanDeck videos={fanVideos} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}
