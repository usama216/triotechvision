import Link from "next/link";
import clsx from "clsx";
import { site } from "@/lib/site";

/**
 * Placeholder of the TrioTech Vision chevron mark, drawn from the social posts.
 * TODO: replace <LogoMark> paths with the client's master SVG when it arrives.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" className={clsx("shrink-0", className)}>
      <path d="M0 0h34l16 30L50 80z" fill="#2bb3a8" />
      <path d="M100 0H66L50 30v50z" fill="#3d7fb5" />
      <path d="M34 0h32L50 30z" fill="#1a5d7a" />
    </svg>
  );
}

export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={clsx("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="h-[18px] w-[23px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-px" />
      <span
        className={clsx(
          "font-display text-[13px] font-bold tracking-[0.14em] uppercase",
          tone === "light" ? "text-paper" : "text-navy",
        )}
      >
        TrioTech Vision
      </span>
    </Link>
  );
}
