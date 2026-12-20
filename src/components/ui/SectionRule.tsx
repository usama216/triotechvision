import clsx from "clsx";

/** "PROJECT ─────────── 08" rule from the DOP portfolio, used as a section header/footer. */
export function SectionRule({
  label,
  index,
  className,
  tone = "teal",
}: {
  label: string;
  index?: string;
  className?: string;
  tone?: "teal" | "mute";
}) {
  return (
    <div
      className={clsx(
        "meta flex items-center gap-4",
        tone === "teal" ? "text-teal" : "text-mute",
        className,
      )}
    >
      <span>{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-current opacity-40" />
      {index && <span className="tabular-nums">{index}</span>}
    </div>
  );
}

/** Pill badge with a status dot — "● NEW YEAR GIVEAWAY" */
export function Pill({ children, className, dark = true }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <span
      className={clsx(
        "meta inline-flex h-8 items-center gap-2.5 rounded-full px-3.5",
        dark ? "glass text-teal-bright" : "bg-white text-teal-deep shadow-sm",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 animate-pulse-dot rounded-full bg-teal-bright" />
      {children}
    </span>
  );
}
