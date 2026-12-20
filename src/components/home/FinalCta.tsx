import { FanDeck } from "@/components/media/FanDeck";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { fanVideos } from "@/content/portfolio";
import { bookCallHref, site, whatsappHref } from "@/lib/site";

/** Closing band — the free-sample offer, then the Behance "Thank you" fan. */
export function FinalCta() {
  const wa = whatsappHref();
  const call = bookCallHref();
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-black pt-24 md:pt-32">
      <div aria-hidden="true" className="particles pointer-events-none absolute inset-0 opacity-40" />
      <div className="shell relative">
        <div className="meta flex items-center justify-between text-mute">
          <span>Free sample</span>
          <span>No commitment</span>
        </div>
        <h2 id="cta-title" className="reveal mx-auto mt-12 max-w-5xl text-center text-[clamp(2.8rem,8.4vw,7.5rem)] leading-[0.92]">
          <span className="editorial block text-paper/90">See the quality first,</span>
          <span className="display block text-paper">
            then <span className="text-teal-bright">decide.</span>
          </span>
        </h2>
        <p className="reveal mx-auto mt-7 max-w-xl text-center text-[17px] leading-relaxed text-mute">{site.offer.body}</p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact" data-track="cta_free_sample">
            {site.offer.title}
          </Button>
          <Button href={call} variant="ghost" data-track="book_call" {...(call.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
            Book a Call
          </Button>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              data-track="whatsapp_click"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#25d366]/40 px-5 text-[15px] font-semibold text-[#25d366] transition-colors hover:bg-[#25d366]/10"
            >
              <Icon name="whatsapp" /> WhatsApp
            </a>
          )}
        </div>
        <FanDeck videos={[...fanVideos].reverse()} className="mt-14" />
      </div>
      <div className="relative z-20 border-t border-white/[0.07] bg-black py-6">
        <p className="shell meta flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-mute">
          <span>24–48h turnaround</span>
          <span>·</span>
          <span>Avg. response 0–4h</span>
          <span>·</span>
          <span className="text-paper/80">{site.tagline}</span>
        </p>
      </div>
    </section>
  );
}
