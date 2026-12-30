import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { site } from "@/lib/site";

/** The official TrioTech Vision mark (client master file, public/brand/logo-mark.png, 512×452). */
export function LogoMark({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={512}
      height={452}
      sizes="(min-width: 768px) 224px, 160px"
      priority={priority}
      className={clsx("h-auto shrink-0 select-none", className)}
    />
  );
}

/** Header/footer lockup, set like the official logo: mark + "TrioTech" over spaced "VISION". */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className={clsx("group inline-flex items-center gap-2.5", className)}>
      <LogoMark priority className="w-[34px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-px" />
      <span className="flex flex-col leading-none">
        <span className={clsx("font-display text-[17px] font-bold tracking-[-0.02em]", tone === "light" ? "text-paper" : "text-navy")}>TrioTech</span>
        <span className="mt-[3px] pl-[1px] text-[9.5px] font-medium tracking-[0.52em] text-teal-bright uppercase">Vision</span>
      </span>
    </Link>
  );
}
