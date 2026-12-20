"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";
import { bookCallHref } from "@/lib/site";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/ecommerce-ad-editing", label: "Ecommerce Ads" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile sheet on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between md:h-[72px]">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = !item.href.includes("#") && pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "rounded-full px-4 py-2 text-[14px] font-medium transition-colors",
                      active ? "text-paper" : "text-mute hover:text-paper",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href={bookCallHref()}
            data-track="book_call"
            className="meta hidden items-center gap-2 text-teal-bright lg:inline-flex"
          >
            Book a call
          </Link>
          <Link
            href="/contact"
            data-track="cta_free_sample"
            className="hidden h-10 items-center rounded-full bg-paper px-5 text-[14px] font-semibold text-navy transition-colors hover:bg-white md:inline-flex"
          >
            Free 15s sample
          </Link>
          <button
            type="button"
            className="relative grid size-10 place-items-center rounded-full border border-white/15 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={clsx(
                "absolute h-px w-4 bg-paper transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-[3px]",
              )}
            />
            <span
              className={clsx(
                "absolute h-px w-4 bg-paper transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-[3px]",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/[0.06] bg-ink md:hidden"
      >
        <nav aria-label="Mobile" className="shell flex h-full flex-col justify-between py-10">
          <ul className="space-y-1">
            {[...nav, { href: "/contact", label: "Free sample" }].map((item, i) => (
              <li key={item.href} className="border-b border-white/[0.07]">
                <Link href={item.href} className="flex items-baseline justify-between py-5">
                  <span className="display text-5xl">{item.label}</span>
                  <span className="meta text-dim">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="meta text-mute">Top Rated · 100% Job Success · 24–48h turnaround</p>
        </nav>
      </div>
    </header>
  );
}
