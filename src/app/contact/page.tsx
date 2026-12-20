import { PageHeader } from "@/components/layout/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { activeSocials, bookCallHref, site, whatsappHref } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "./ContactForm";

export const metadata = pageMetadata({
  title: "Get a Free 15-Second Sample Edit",
  description:
    "Send us one short clip and we'll edit a free 15-second sample. Meta & TikTok ads, UGC, short-form, podcasts and YouTube. Average response 0–4 hours.",
  path: "/contact",
});

export default function ContactPage() {
  const socials = activeSocials();
  const wa = whatsappHref();
  const call = bookCallHref();
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Free sample", path: "/contact" }]}
        meta="Avg. response 0–4 hours"
        title="Get a free 15-second sample."
        accent="No cost. No commitment."
        intro={
          <p>
            Send us one short clip and tell us what it&rsquo;s for. We&rsquo;ll edit a free 15-second sample so you can see
            the quality first, then decide.
          </p>
        }
      />
      <section aria-label="Free sample form" className="bg-ink pb-28">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
          <aside className="space-y-4 lg:col-span-4">
            <div id="book" className="glass rounded-[var(--radius-card)] p-6">
              <p className="meta text-teal-bright">Prefer to talk?</p>
              <p className="mt-3 text-[15px] text-mute">Book a short call and we&rsquo;ll scope your project together.</p>
              {site.calendly ? (
                <a href={call} target="_blank" rel="noopener" data-track="book_call" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-[14px] font-semibold text-navy hover:bg-white">
                  <Icon name="calendar" className="size-4" /> Book a Call
                </a>
              ) : (
                <a href={`mailto:${site.email}?subject=Book%20a%20call`} data-track="book_call" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-[14px] font-semibold text-navy hover:bg-white">
                  <Icon name="calendar" className="size-4" /> Book a Call
                </a>
              )}
            </div>
            {wa && (
              <a href={wa} target="_blank" rel="noopener" data-track="whatsapp_click" className="flex items-center gap-4 rounded-[var(--radius-card)] border border-[#25d366]/30 bg-[#25d366]/10 p-6 transition-colors hover:bg-[#25d366]/15">
                <span className="grid size-12 place-items-center rounded-full bg-[#25d366] text-ink">
                  <Icon name="whatsapp" className="size-6" />
                </span>
                <span>
                  <span className="block text-[17px] font-semibold text-paper">Chat on WhatsApp</span>
                  <span className="text-[14px] text-mute">Usually replies within hours</span>
                </span>
              </a>
            )}
            <div className="glass rounded-[var(--radius-card)] p-6">
              <p className="meta text-dim">Email</p>
              <a href={`mailto:${site.email}`} className="mt-3 block text-[19px] font-semibold text-paper hover:text-teal-bright">
                {site.email}
              </a>
              <p className="meta mt-6 text-dim">Time zone</p>
              <p className="mt-2 text-[15px] text-mute">{site.timezone}</p>
              <p className="meta mt-6 text-dim">Languages</p>
              <p className="mt-2 text-[15px] text-mute">{site.languages.join(" · ")}</p>
            </div>
            {socials.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.network}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer me" className="inline-flex h-10 items-center rounded-full border border-white/12 px-4 text-[14px] capitalize text-mute hover:text-paper">
                      {s.network}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
