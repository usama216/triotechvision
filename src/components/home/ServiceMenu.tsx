import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { alsoOffer, offer } from "@/content/offer";

/** Every service the agency sells, as bold scannable bullet cards on a light section. */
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
            long-form that holds to the end — and AI and motion when there&rsquo;s no footage at all.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {offer.map((group, gi) => (
            <div
              key={group.title}
              className="reveal rounded-[var(--radius-card)] border border-navy/10 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(14,23,38,0.35)] md:p-8"
              style={{ "--reveal-delay": `${(gi % 2) * 80}ms` } as React.CSSProperties}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-[clamp(1.8rem,2.8vw,2.4rem)]">{group.title}</h3>
                <span className="meta text-teal-deep">{group.kicker}</span>
              </div>
              <ul className="mt-6 divide-y divide-navy/[0.08] border-t border-navy/[0.08]">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="group flex items-center gap-4 py-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy text-teal-bright transition-colors duration-300 group-hover:bg-teal group-hover:text-ink">
                        <Icon name={item.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] leading-snug font-bold tracking-[-0.015em] text-navy">{item.name}</span>
                        <span className="mt-0.5 block text-[14px] leading-snug text-navy/60">{item.benefit}</span>
                      </span>
                      <span className="meta hidden shrink-0 text-navy/40 transition-colors group-hover:text-teal-deep sm:inline">See work →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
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
