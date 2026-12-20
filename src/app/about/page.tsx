import { Testimonials } from "@/components/home/Testimonials";
import { TrustStats } from "@/components/home/TrustStats";
import { Tools } from "@/components/home/Tools";
import { FinalCta } from "@/components/home/FinalCta";
import { Marquee } from "@/components/home/Marquee";
import { Process } from "@/components/home/Process";
import { PageHeader } from "@/components/layout/PageHeader";
import { LogoMark } from "@/components/ui/Logo";
import { SectionRule } from "@/components/ui/SectionRule";
import { pageMetadata } from "@/lib/seo";
import { certifications, site, workingDetails } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Our Video Editing Agency",
  description:
    "TrioTech Vision is a video editing agency with 7+ years in post-production, 300+ projects and 10M+ YouTube views. Certified editors, 24–48h turnaround, working in your time zone.",
  path: "/about",
});

const principles = [
  { t: "Hook first", b: "We start where viewers decide: the first three seconds. Everything else is built after." },
  { t: "Cut, don't decorate", b: "Effects are seasoning. Pacing, story and clarity are the meal." },
  { t: "Your voice, sharper", b: "We edit to sound more like you, not more like everyone else in the feed." },
  { t: "Data over taste", b: "Retention graphs settle debates. When the numbers talk, we listen and recut." },
];

/** Brand spec card — the Ulta "Typography & Colours" panel, filled with TrioTech's own system. */
const palette = [
  { name: "Night", hex: "05080E", cls: "bg-ink ring-1 ring-white/15" },
  { name: "Navy", hex: "0E1726", cls: "bg-navy" },
  { name: "Trio Teal", hex: "2BB3A8", cls: "bg-teal" },
  { name: "Glow", hex: "52D8CA", cls: "bg-teal-bright" },
  { name: "Paper", hex: "EEF2F6", cls: "bg-paper" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        meta={site.tagline}
        title="We edit for the"
        accent="viewer who's about to scroll."
        intro={
          <p>
            {site.name} is a video editing agency for brands, businesses and channels. Our team has been in
            post-production and consulting since 2019 — 300+ video projects, 10M+ views generated on YouTube and a
            TikTok channel grown from zero to 700K+ followers.
          </p>
        }
      />

      <TrustStats />

      <section aria-labelledby="story-title" className="bg-paper py-24 text-navy md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="meta text-teal-deep">Our story · since 2019</p>
            <h2 id="story-title" className="display mt-8 text-[clamp(2.4rem,4.8vw,4rem)]">
              Built in the edit bay,
              <span className="editorial block text-teal-deep">not a pitch deck.</span>
            </h2>
          </div>
          <div className="space-y-6 text-[17px] leading-relaxed text-navy/80 lg:col-span-7">
            <p className="reveal">
              Our team has edited for a major YouTube street-interview channel, grown a TikTok account from 0 to
              700K+ followers and generated 10M+ views on YouTube. Since 2019 we&rsquo;ve worked in post-production and
              consulting on 300+ video projects — ecommerce ads, UGC, podcasts, documentaries and more.
            </p>
            <p className="reveal">
              Our lead editor holds a BS and an MS in Visual Arts from LUMS, and the team is certified by Adobe and
              TikTok. We&rsquo;re Top Rated on Upwork with a 100% Job Success score across 56 jobs.
            </p>
            <p className="reveal">
              We&rsquo;re based in Pakistan (GMT+5) and work in your time zone, in English, Urdu or Punjabi.
            </p>
            <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 pt-0">
              {workingDetails.map((d) => (
                <div key={d.k} className="bg-paper p-5">
                  <dt className="font-display text-[26px] font-bold tracking-[-0.03em] text-navy">{d.k}</dt>
                  <dd className="mt-1 text-[14px] text-navy/70">{d.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="certs-title" className="bg-ink py-24 md:py-32">
        <div className="shell">
          <SectionRule label="Certifications" index="01" />
          <h2 id="certs-title" className="display mt-12 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)]">
            Certified by
            <span className="block text-teal-bright">Adobe &amp; TikTok.</span>
          </h2>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c, i) => (
              <li
                key={c.title}
                className="reveal glass flex flex-col rounded-[var(--radius-card)] p-7"
                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
              >
                {/* PLACEHOLDER: swap for the official badge image when supplied (c.badge) */}
                <span className="grid size-14 place-items-center rounded-2xl border border-teal/40 font-mono text-[13px] text-teal-bright">
                  {c.issuer.startsWith("TikTok") ? "TT" : "Ae"}
                </span>
                <h3 className="mt-8 text-[18px] leading-snug font-semibold tracking-[-0.02em] text-paper">{c.title}</h3>
                <p className="meta mt-auto pt-6 text-dim">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="bg-night py-24 md:py-32">
        <div className="shell">
          <SectionRule label="Principles" index="02" />
          <h2 id="principles-title" className="display mt-12 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)]">
            How we think
            <span className="block text-teal-bright">about an edit.</span>
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/[0.07] bg-white/[0.07] md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.t} className="reveal bg-night p-8 md:p-10">
                <span className="meta text-teal-bright">0{i + 1}</span>
                <h3 className="mt-8 font-display text-[28px] font-bold tracking-[-0.035em]">{p.t}</h3>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-mute">{p.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="brand-title" className="bg-ink py-24 md:py-32">
        <div className="shell">
          <div className="reveal overflow-hidden rounded-[var(--radius-card)] border border-white/[0.07] bg-[#070b12] p-6 md:p-10">
            <div className="flex justify-center">
              <h2 id="brand-title" className="meta rounded-full border border-teal/50 px-4 py-2.5 text-teal-bright">
                Typography &amp; Colours
              </h2>
            </div>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
              <ul className="space-y-2">
                {palette.map((c) => (
                  <li key={c.hex} className="flex items-center justify-between rounded-2xl border border-white/10 py-3 pr-5 pl-3">
                    <span className="flex items-center gap-4">
                      <span className={`size-10 rounded-xl ${c.cls}`} />
                      <span className="text-[15px] text-paper">{c.name}</span>
                    </span>
                    <span className="font-mono text-[12px] text-mute">#{c.hex}</span>
                  </li>
                ))}
              </ul>
              <div className="relative grid place-items-center py-6">
                <LogoMark className="w-40 md:w-56" />
                <p className="display mt-8 text-center text-[clamp(2.4rem,4.5vw,3.8rem)]">
                  Inter Tight
                  <span className="block font-mono text-[13px] font-normal tracking-[0.22em] text-teal-bright uppercase">
                    + JetBrains Mono
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee words={["Hook", "Cut", "Caption", "Ship"]} className="border-y border-white/[0.06] bg-ink" />
      <Tools index="03" />
      <Process index="04" />
      <Testimonials index="05" />
      <FinalCta />
    </>
  );
}
