"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Top loading bar for every route change, plus "new page starts at the top".
 *  - starts on internal link clicks and on back/forward
 *  - finishes when the pathname changes (safety timeout if it never does)
 *  - after a link click the new page opens at the top; back/forward keeps the
 *    browser's restored position; links with a #hash scroll to their target
 */
export function RouteProgress() {
  const pathname = usePathname();
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickle = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const safety = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hide = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const active = useRef(false);
  const toTop = useRef(false);
  const first = useRef(true);
  const finishRef = useRef<() => void>(() => {});
  const lastPath = useRef(pathname);

  useEffect(() => {
    const clear = () => {
      clearInterval(trickle.current);
      clearTimeout(safety.current);
      clearTimeout(hide.current);
    };

    const finish = () => {
      if (!active.current) return;
      active.current = false;
      clear();
      setWidth(100);
      hide.current = setTimeout(() => {
        setVisible(false);
        hide.current = setTimeout(() => setWidth(0), 300);
      }, 250);
    };

    const start = () => {
      if (active.current) return;
      active.current = true;
      clear();
      setVisible(true);
      setWidth(8);
      trickle.current = setInterval(() => setWidth((w) => (w < 90 ? w + (90 - w) * 0.1 : w)), 200);
      safety.current = setTimeout(finish, 12000);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) {
        // same page: a plain link back to it goes to the top, a #hash link is left alone
        if (!url.hash) window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      toTop.current = !url.hash;
      start();
    };

    const onPop = () => {
      if (location.pathname === lastPath.current) return; // #hash-only history step
      toTop.current = false;
      start();
    };

    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    finishRef.current = finish;
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      clear();
    };
  }, []);

  useEffect(() => {
    lastPath.current = pathname;
    if (first.current) {
      first.current = false;
      return;
    }
    if (toTop.current) {
      toTop.current = false;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    finishRef.current();
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="h-full bg-gradient-to-r from-teal-deep via-teal to-teal-bright shadow-[0_0_12px_rgba(82,216,202,0.8)] transition-[width] duration-200 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
