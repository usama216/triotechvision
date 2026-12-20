import clsx from "clsx";

/** The oversized repeating word band from the Ulta deck ("Compixs Compixs…"). */
export function Marquee({ words, className }: { words: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <li key={`${w}-${i}`} className="flex items-center text-[clamp(4rem,12vw,10rem)]">
          <span
            className={clsx(
              "display px-[0.18em] whitespace-nowrap",
              i % 2 ? "outline-num text-teal-bright/80 [letter-spacing:-0.015em]" : "text-paper",
            )}
          >
            {w}
          </span>
          <svg aria-hidden="true" viewBox="0 0 10 10" className="mx-[0.12em] size-[0.3em] shrink-0 fill-teal-bright">
            <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={clsx("mask-fade-x relative overflow-hidden py-10", className)}>
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
