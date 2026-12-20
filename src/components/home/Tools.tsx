import Image from "next/image";
import { SectionRule } from "@/components/ui/SectionRule";
import { skills, toolGroups } from "@/content/tools";

export function Tools({ index = "08" }: { index?: string }) {
  return (
    <section aria-labelledby="tools-title" className="relative bg-ink py-24 md:py-36">
      <div className="shell">
        <SectionRule label="Skills & tools" index={index} />
        <h2 id="tools-title" className="display reveal mt-12 max-w-4xl text-[clamp(2.6rem,5.6vw,4.8rem)]">
          Industry-standard tools.
          <span className="block text-teal-bright">Certified hands.</span>
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {toolGroups.map((g) => (
            <div key={g.title} className="reveal glass rounded-[var(--radius-card)] p-6">
              <h3 className="meta text-teal-bright">{g.title}</h3>
              <ul className="mt-6 space-y-3">
                {g.tools.map((t) => (
                  <li key={t.id} className="flex items-center gap-4">
                    <span
                      className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl font-display text-[19px] font-bold ring-1 ring-white/10"
                      style={{ backgroundColor: t.bg, color: t.fg }}
                      aria-hidden="true"
                    >
                      {t.logo ? <Image src={t.logo} alt="" fill sizes="48px" className="object-contain p-2" /> : t.mono}
                    </span>
                    <span className="text-[15px] font-semibold text-paper">{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="reveal mt-10 flex flex-wrap gap-2" aria-label="Skills">
          {skills.map((s) => (
            <li key={s} className="rounded-full border border-white/10 px-4 py-2 text-[14px] text-mute transition-colors hover:border-teal/50 hover:text-paper">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
