import { JsonLd } from "@/components/seo/JsonLd";
import { SectionRule } from "@/components/ui/SectionRule";
import { faqSchema } from "@/lib/seo";

/** Native <details> accordion — accessible, zero JS, and fully crawlable. Emits FAQPage schema. */
export function Faq({
  items,
  index = "06",
  title = (
    <>
      Questions,
      <span className="block text-teal-bright">answered.</span>
    </>
  ),
}: {
  items: { q: string; a: string }[];
  index?: string;
  title?: React.ReactNode;
}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-ink py-24 md:py-36">
      <JsonLd data={faqSchema(items)} />
      <div className="shell">
        <SectionRule label="FAQ" index={index} />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <h2 id="faq-title" className="display text-[clamp(2.6rem,5vw,4.4rem)] lg:col-span-4">
            {title}
          </h2>
          <div className="border-t border-white/[0.09] lg:col-span-8">
            {items.map((item) => (
              <details key={item.q} className="group border-b border-white/[0.09]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold tracking-[-0.02em] text-paper [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-full border border-white/15 transition-colors group-open:border-teal group-open:bg-teal">
                    <span className="absolute h-px w-3.5 bg-current group-open:bg-ink" />
                    <span className="absolute h-3.5 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-[16px] leading-relaxed text-mute">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
