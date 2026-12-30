import { LoopVideo } from "@/components/media/LoopVideo";
import { SectionRule } from "@/components/ui/SectionRule";
import { media } from "@/lib/media";

/* Real portfolio stills for the bin; the monitor plays a preview the hero already loads. */
const BIN = ["doc-wars", "travel-vlog-sample", "faceless-crisis-story", "podcast-full-episode", "th-awake-abroad", "doc-mega-projects", "explainer-vsl", "travel-vlog-3"];
const MONITOR = "doc-mega-projects";

/**
 * Editor-UI showpiece — inspired by the DOP portfolio's Premiere Pro cover.
 * Entirely decorative markup (aria-hidden); the readable content sits beside it.
 */

type Clip = { start: number; len: number; label?: string; tone: string };
const tracks: { name: string; clips: Clip[] }[] = [
  {
    name: "V3",
    clips: [
      { start: 2, len: 9, label: "Hook text", tone: "bg-[#c9f0ea] text-navy" },
      { start: 30, len: 11, label: "Caption", tone: "bg-[#c9f0ea] text-navy" },
      { start: 58, len: 13, label: "Caption", tone: "bg-[#c9f0ea] text-navy" },
      { start: 82, len: 10, label: "CTA", tone: "bg-[#c9f0ea] text-navy" },
    ],
  },
  {
    name: "V2",
    clips: [
      { start: 11, len: 8, label: "B-roll", tone: "bg-[#3d7fb5]" },
      { start: 24, len: 6, tone: "bg-[#3d7fb5]" },
      { start: 44, len: 12, label: "Screen rec", tone: "bg-[#3d7fb5]" },
      { start: 71, len: 9, label: "B-roll", tone: "bg-[#3d7fb5]" },
    ],
  },
  {
    name: "V1",
    clips: [
      { start: 0, len: 11, label: "A-cam · 01", tone: "bg-teal" },
      { start: 11.4, len: 18, label: "A-cam · 02", tone: "bg-teal" },
      { start: 29.8, len: 14, label: "B-cam", tone: "bg-teal-deep" },
      { start: 44.2, len: 21, label: "A-cam · 03", tone: "bg-teal" },
      { start: 65.6, len: 16, label: "A-cam · 04", tone: "bg-teal" },
      { start: 82, len: 18, label: "Outro", tone: "bg-teal-deep" },
    ],
  },
  {
    name: "A1",
    clips: [{ start: 0, len: 100, label: "Voice — cleaned", tone: "bg-[#1c4f4a] wave" }],
  },
  {
    name: "A2",
    clips: [
      { start: 0, len: 46, label: "Music bed", tone: "bg-[#1e3550] wave" },
      { start: 46, len: 54, label: "Music bed — lift", tone: "bg-[#1e3550] wave" },
    ],
  },
  {
    name: "A3",
    clips: [
      { start: 1.5, len: 2, tone: "bg-[#5c4a2b]" },
      { start: 10.6, len: 2, tone: "bg-[#5c4a2b]" },
      { start: 29.4, len: 2, tone: "bg-[#5c4a2b]" },
      { start: 43.8, len: 2, tone: "bg-[#5c4a2b]" },
      { start: 65.2, len: 2, tone: "bg-[#5c4a2b]" },
      { start: 81.6, len: 2, tone: "bg-[#5c4a2b]" },
    ],
  },
];

const wheels = [
  { label: "Shadows", hue: 190 },
  { label: "Midtones", hue: 170 },
  { label: "Highlights", hue: 30 },
];

export function TimelineShowcase() {
  return (
    <section aria-labelledby="edit-title" className="relative bg-ink py-24 md:py-36">
      <div className="shell">
        <SectionRule label="The edit" index="03" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="edit-title" className="display reveal text-[clamp(2.6rem,5vw,4.4rem)]">
              Every frame,
              <span className="block text-teal-bright">on purpose.</span>
            </h2>
            <p className="reveal mt-6 max-w-md text-[17px] leading-relaxed text-mute">
              Behind a three-second hook there are dozens of decisions: which take, where to cut the breath,
              when the B-roll lands, how loud the hit is. We make them deliberately, on every video, every
              time.
            </p>
            <ul className="reveal mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] text-paper/85">
              {["Hook rebuild", "Jump-cut pacing", "Brand captions", "B-roll & screen", "Colour correction", "Sound design"].map(
                (x) => (
                  <li key={x} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-px w-3 bg-teal" />
                    {x}
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* the editor window */}
          <div aria-hidden="true" className="reveal lg:col-span-8">
            <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0b0f16] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]">
              {/* title bar */}
              <div className="flex items-center gap-4 border-b border-white/[0.06] px-4 py-2.5">
                <span className="flex gap-1.5">
                  <i className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <i className="size-2.5 rounded-full bg-[#febc2e]" />
                  <i className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="hidden gap-4 text-[11px] text-mute sm:flex">
                  <span>Import</span>
                  <span className="text-paper">Edit</span>
                  <span>Export</span>
                </span>
                <span className="mx-auto font-mono text-[10.5px] text-dim">triotech_vision_reel_v07.prproj</span>
              </div>

              {/* monitors */}
              <div className="grid grid-cols-12 gap-px bg-white/[0.04]">
                <div className="col-span-3 hidden bg-[#0b0f16] p-3 sm:block">
                  <p className="font-mono text-[9px] tracking-wider text-dim uppercase">Bin · 48 items</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {BIN.map((id) => (
                      // eslint-disable-next-line @next/next/no-img-element -- tiny decorative bin thumbnails
                      <img key={id} src={media(`/media/work/${id}.jpg`)} alt="" loading="lazy" className="aspect-video w-full rounded-[3px] object-cover" />
                    ))}
                  </div>
                </div>

                <div className="col-span-12 bg-[#0b0f16] p-3 sm:col-span-6">
                  <div className="relative grid aspect-video place-items-center overflow-hidden rounded-[4px] bg-[radial-gradient(80%_80%_at_50%_10%,#123b40,#06090f)]">
                    <LoopVideo src={media(`/media/work/${MONITOR}-preview.mp4`)} poster={media(`/media/work/${MONITOR}.jpg`)} mode="inview" className="absolute inset-0" />
                    {/* safe-area guides */}
                    <div className="absolute inset-[9%] rounded-[2px] border border-dashed border-white/15" />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-teal-bright">00:00:03:12</span>
                    <span className="text-dim">▶ ❚❚ ■</span>
                    <span className="text-dim">00:00:58:00</span>
                  </div>
                </div>

                <div className="col-span-3 hidden bg-[#0b0f16] p-3 sm:block">
                  <p className="font-mono text-[9px] tracking-wider text-dim uppercase">Lumetri colour</p>
                  <div className="mt-3 grid gap-3">
                    {wheels.map((w) => (
                      <div key={w.label} className="flex items-center gap-2.5">
                        <span
                          className="relative size-9 shrink-0 rounded-full"
                          style={{
                            background:
                              "conic-gradient(from 90deg, #ff4d4d, #ffd24d, #5dff6a, #4dd8ff, #5b5bff, #ff4dd8, #ff4d4d)",
                          }}
                        >
                          <span className="absolute inset-[3px] rounded-full bg-[radial-gradient(circle,#2a2f38,#11151c)]" />
                          <span
                            className="absolute size-1.5 rounded-full bg-paper"
                            style={{
                              left: `${50 + 22 * Math.cos((w.hue * Math.PI) / 180)}%`,
                              top: `${50 - 22 * Math.sin((w.hue * Math.PI) / 180)}%`,
                              transform: "translate(-50%,-50%)",
                            }}
                          />
                        </span>
                        <span className="text-[10px] text-mute">{w.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* timeline */}
              <div className="border-t border-white/[0.06] p-3">
                <div className="relative ml-8 flex justify-between font-mono text-[8.5px] text-dim">
                  {["00:00", "00:10", "00:20", "00:30", "00:40", "00:50"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="relative mt-2 space-y-1">
                  {tracks.map((track) => (
                    <div key={track.name} className="flex items-center gap-2">
                      <span className="w-6 shrink-0 font-mono text-[9px] text-dim">{track.name}</span>
                      <div className="relative h-[18px] flex-1 rounded-[2px] bg-white/[0.025] sm:h-[22px]">
                        {track.clips.map((c, i) => (
                          <span
                            key={i}
                            className={`absolute inset-y-0 flex items-center overflow-hidden rounded-[3px] px-1.5 text-[8.5px] font-semibold whitespace-nowrap text-ink/80 ${c.tone}`}
                            style={{ left: `${c.start}%`, width: `calc(${c.len}% - 2px)` }}
                          >
                            {c.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {/* playhead */}
                  <div className="pointer-events-none absolute inset-y-[-14px] right-0 left-8">
                    <div className="absolute inset-y-0 w-px animate-playhead bg-[#ffcf3f]">
                      <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 bg-[#ffcf3f]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
