"use client";

import { useEffect, useRef, useState } from "react";
import { endorsements, stats } from "@/lib/site";

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value); // SSR / no-JS shows the real number

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          setN(value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
      <span className="text-teal-bright">{suffix}</span>
    </span>
  );
}

/** Trust bar: big animated counters + the traits clients endorse. */
export function TrustStats() {
  return (
    <section aria-labelledby="trust-title" className="relative z-20 border-t border-white/[0.07] bg-ink">
      <h2 id="trust-title" className="sr-only">
        Proof: Top Rated, 100% Job Success, 300+ projects
      </h2>
      <div className="shell">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-white/[0.07] py-5">
          <span className="meta inline-flex items-center gap-2 rounded-full bg-teal px-3 py-2 text-ink">★ Top Rated</span>
          <span className="meta text-paper">100% Job Success</span>
          <span className="meta text-mute">Delivered before deadline</span>
          <span className="meta text-mute">24-hour turnaround on short-form</span>
        </div>
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7">
          {stats.map((s, i) => (
            <div key={s.label} className={`reveal flex flex-col-reverse border-white/[0.07] py-8 pr-4 ${i % 2 === 0 ? "" : "pl-4 sm:pl-0"} lg:border-l lg:pl-5 lg:first:border-l-0 lg:first:pl-0`} style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
              <dt className="mt-3">
                <span className="block text-[14px] font-semibold text-paper">{s.label}</span>
                <span className="meta mt-1.5 block leading-snug text-dim">{s.note}</span>
              </dt>
              <dd className="display text-[clamp(2.6rem,4.2vw,3.6rem)] text-paper">
                <Counter value={s.value} suffix={s.suffix} decimals={"decimals" in s ? s.decimals : 0} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mask-fade-x overflow-hidden border-y border-white/[0.07] py-4" aria-label="What clients endorse us for">
        <ul className="flex w-max animate-marquee gap-10 motion-reduce:animate-none [animation-duration:45s]">
          {[...endorsements, ...endorsements].map((e, i) => (
            <li key={i} aria-hidden={i >= endorsements.length || undefined} className="meta flex items-center gap-10 whitespace-nowrap text-mute">
              {e}
              <span className="text-teal-bright">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
