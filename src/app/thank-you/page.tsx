import { Button } from "@/components/ui/Button";
import { VideoCard } from "@/components/media/VideoCard";
import { featured } from "@/content/portfolio";
import { pageMetadata } from "@/lib/seo";
import { ConversionPing } from "./ConversionPing";

export const metadata = pageMetadata({
  title: "Thank You — Your Sample Request Is In",
  description: "We received your request and will reply within 0–4 hours on average.",
  path: "/thank-you",
  noindex: true,
});

/** Conversion page: fires Lead (Pixel, deduped with CAPI) + generate_lead (GA4). */
export default function ThankYouPage() {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-28">
      <ConversionPing />
      <div aria-hidden="true" className="particles absolute inset-0 opacity-40" />
      <div className="shell relative">
        <p className="meta text-teal-bright">Request received</p>
        <h1 className="display mt-8 max-w-4xl text-[clamp(3rem,8vw,7rem)]">
          Thank you.
          <span className="block text-teal-bright">Your sample is next.</span>
        </h1>
        <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-mute">
          We&rsquo;ll review your footage and reply within 0–4 hours on average. While you wait, here&rsquo;s some of our recent work.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/work">See the full portfolio</Button>
          <Button href="/" variant="ghost">
            Back to home
          </Button>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {featured.filter((v) => v.aspect === "9:16").slice(0, 4).map((v) => (
            <li key={v.id}>
              <VideoCard video={v} size="sm" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
