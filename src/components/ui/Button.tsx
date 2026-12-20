import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "ghost" | "light";

const styles: Record<Variant, string> = {
  solid:
    "bg-teal text-ink hover:bg-teal-bright shadow-[0_10px_40px_-12px_rgba(43,179,168,0.7)]",
  ghost: "border border-white/15 text-paper hover:border-white/40 hover:bg-white/[0.04]",
  light: "bg-paper text-navy hover:bg-white",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function Button({ href, variant = "solid", children, className, arrow = true, ...rest }: Props) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex h-12 items-center gap-3 rounded-full pr-2 pl-6 text-[15px] font-semibold tracking-[-0.01em] transition-all duration-300",
        !arrow && "pr-6",
        styles[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          className={clsx(
            "grid size-8 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-rotate-45",
            variant === "solid" ? "bg-ink/90 text-teal-bright" : variant === "light" ? "bg-navy text-paper" : "bg-white/10",
          )}
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </Link>
  );
}
