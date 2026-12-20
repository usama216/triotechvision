import clsx from "clsx";
import { SectionRule } from "@/components/ui/SectionRule";
import { ABCard } from "./ABCard";

/** Bento grid in the Ulta AI layout, using TrioTech's navy/teal. */

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={clsx(
        "reveal relative isolate overflow-hidden rounded-[var(--radius-card)] border border-white/[0.07] bg-[#070b12] p-6 md:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** dotted hemisphere — the Ulta globe, as a lit dot-matrix sphere rising from the card floor */
function DotGlobe() {
  const R = 180;
  const dots: { x: number; y: number; r: number; o: number }[] = [];
  for (let lat = 0; lat <= 90; lat += 7.5) {
    const ring = Math.cos((lat * Math.PI) / 180);
    const y = R - R * Math.sin((lat * Math.PI) / 180);
    const count = Math.max(1, Math.round(28 * ring));
    for (let k = 0; k < count; k++) {
      const lon = (k / count) * Math.PI * 2 + lat * 0.05;
      const z = Math.cos(lon); // facing the viewer when z > 0
      if (z < 0) continue;
      dots.push({
        x: 200 + Math.sin(lon) * ring * R,
        y,
        r: 1.4 + z * 2.2,
        o: 0.15 + z * 0.75 * (0.45 + 0.55 * Math.sin((lat * Math.PI) / 180 + 0.6)),
      });
    }
  }
  return (
    <svg viewBox="0 0 400 190" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 w-full">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={(d.y + 10).toFixed(1)} r={d.r.toFixed(2)} fill="#52d8ca" opacity={d.o.toFixed(2)} />
      ))}
    </svg>
  );
}

const kit = [
  { k: "Caption style", v: "Inter Tight · Black", ok: true },
  { k: "Colour", v: "TrioTeal LUT v2", ok: true },
  { k: "Lower third", v: "v3 · approved", ok: true },
  { k: "Music", v: "licence check", ok: false },
];

const formats = ["Reels", "9:16", "Shorts", "TikTok", "4:5", "YouTube", "16:9", "LinkedIn", "1:1", "Spotify"];

export function Bento() {
  return (
    <section aria-labelledby="why-title" className="relative bg-ink py-24 md:py-36">
      <div className="shell">
        <SectionRule label="Why TrioTech" index="09" />
        <h2 id="why-title" className="display reveal mt-12 max-w-4xl text-[clamp(2.6rem,6vw,5rem)]">
          An editing team that works
          <span className="text-teal-bright"> like it&rsquo;s your channel.</span>
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Card className="min-h-[440px] md:col-span-3">
            <div
              aria-hidden="true"
              className="absolute -bottom-1/3 left-1/2 -z-20 aspect-square w-[140%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(43,179,168,0.28),transparent)]"
            />
            <DotGlobe />
            <h3 className="display text-[clamp(1.8rem,2.8vw,2.5rem)]">
              Based in Pakistan.
              <span className="block text-teal-bright">Working in your time zone.</span>
            </h3>
            <p className="mt-3 max-w-xs text-[15px] text-mute">
              GMT+5, average response in 0–4 hours. English, Urdu and Punjabi. Clients worldwide.
            </p>
          </Card>

          <Card className="md:col-span-3">
            <div aria-hidden="true" className="absolute -top-1/2 -right-1/4 -z-10 size-[420px] rounded-full bg-[#3d7fb5]/20 blur-[90px]" />
            <h3 className="display text-[clamp(1.8rem,2.8vw,2.5rem)]">
              Your style,
              <span className="block text-teal-bright">locked in.</span>
            </h3>
            <p className="mt-3 max-w-sm text-[15px] text-mute">
              We build a brand kit for your edits once — then every video ships consistent.
            </p>
            <ul className="mt-7 grid gap-2 sm:grid-cols-2">
              {kit.map((row) => (
                <li key={row.k} className={clsx("rounded-xl border px-4 py-3", row.ok ? "border-white/10 bg-white/[0.04]" : "border-signal/40 bg-signal/10")}>
                  <span className="flex items-center justify-between text-[14px] font-semibold text-paper">
                    {row.k}
                    <span className={clsx("size-2 rounded-full", row.ok ? "bg-teal-bright" : "bg-signal")} />
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-mute">{row.v}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="md:col-span-2">
            <h3 className="display text-[clamp(1.6rem,2.4vw,2.1rem)]">
              From brief
              <span className="block text-teal-bright">to final cut.</span>
            </h3>
            <p className="mt-3 text-[15px] text-mute">Tell us what you want in plain words. Explain it once — we never need it explained twice.</p>
            <div className="glass mt-8 flex items-center gap-2 rounded-full p-1.5 pl-4">
              <span className="truncate text-[13px] text-paper/80">Make the first 3 seconds hit harder</span>
              <span aria-hidden="true" className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-teal text-ink">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 13V3M4 7l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </div>
          </Card>

          <Card className="md:col-span-2">
            <div className="grid grid-cols-[1fr_auto] gap-4">
              <h3 className="display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.02]">
                Cut.
                <br />
                Caption.
                <br />
                <span className="text-teal-bright">Ship.</span>
              </h3>
              <div aria-hidden="true" className="grid grid-cols-3 gap-1.5 self-start">
                {["↖", "↑", "↗", "←", "●", "→", "↙", "↓", "↘"].map((a, i) => (
                  <span
                    key={i}
                    className={clsx(
                      "grid size-9 place-items-center rounded-lg text-[13px]",
                      i === 4 ? "bg-teal text-ink" : "bg-white/[0.06] text-paper/60",
                    )}
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-6 text-[15px] text-mute">
              24–48 hour turnaround. Short-form usually within 24 hours, delivered before deadline.
            </p>
          </Card>

          <Card className="md:col-span-2">
            <h3 className="display text-[clamp(1.6rem,2.4vw,2.1rem)]">
              4K to 8K,
              <span className="block text-teal-bright">every format.</span>
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Formats we deliver">
              {formats.map((f, i) => (
                <li
                  key={f}
                  className={clsx(
                    "rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider",
                    i === 0 ? "bg-teal text-ink" : "border border-white/10 text-mute",
                  )}
                >
                  {f}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="md:col-span-6 lg:col-span-4 lg:col-start-2">
            <ABCard />
          </Card>
        </div>
      </div>
    </section>
  );
}
