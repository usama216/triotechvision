import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { services } from "@/content/services";
import { activeSocials, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = activeSocials();

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink pt-20 pb-8">
      <div className="shell">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mute">
              Meta &amp; TikTok ad video editing, UGC and short-form for DTC brands — plus every other video a
              brand needs.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="display mt-8 inline-block text-[clamp(1.6rem,3vw,2.4rem)] text-paper transition-colors hover:text-teal-bright"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Services" className="md:col-span-3">
            <p className="meta text-dim">Services</p>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="text-[15px] text-mute transition-colors hover:text-paper">
                    {s.headline}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Studio" className="md:col-span-2">
            <p className="meta text-dim">Studio</p>
            <ul className="mt-6 space-y-3">
              {[
                ["/work", "Work"],
                ["/about", "About"],
                ["/contact", "Contact"],
                ["/#faq", "FAQ"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-[15px] text-mute transition-colors hover:text-paper">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <nav aria-label="Social" className="md:col-span-2">
              <p className="meta text-dim">Social</p>
              <ul className="mt-6 space-y-3">
                {socials.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="text-[15px] capitalize text-mute transition-colors hover:text-paper"
                    >
                      {s.network === "x" ? "X" : s.network}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* the mono baseline every social post ends with */}
        <div className="meta mt-20 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>{site.disciplines.join(" · ")}</span>
          <span className="text-paper/80">{site.tagline}</span>
        </div>
        <div className="meta mt-6 flex flex-col gap-3 text-dim/80 sm:flex-row sm:justify-between">
          <span>
            © {year} {site.legalName}
          </span>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
