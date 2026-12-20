import { SectionRule } from "@/components/ui/SectionRule";
import { process } from "@/content/faq";

export function Process({ index = "09" }: { index?: string }) {
  return (
    <section id="process" aria-labelledby="process-title" className="relative border-t border-white/[0.06] bg-night py-24 md:py-36">
      <div className="shell">
        <SectionRule label="Process" index={index} />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <h2 id="process-title" className="text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[0.92] lg:col-span-5">
            <span className="editorial block text-paper/90">Five steps.</span>
            <span className="display block">
              No <span className="text-teal-bright">guesswork.</span>
            </span>
          </h2>
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:col-span-7">
            {process.map((step, i) => (
              <li
                key={step.index}
                className="reveal group relative bg-night p-7 transition-colors duration-500 last:sm:col-span-2 hover:bg-panel md:p-9"
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="outline-num font-display text-6xl font-light text-teal/70 transition-colors group-hover:text-teal-bright">
                  {step.index}
                </span>
                <h3 className="mt-8 font-display text-2xl font-bold tracking-[-0.03em] text-paper">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
