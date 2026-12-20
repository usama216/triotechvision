"use client";

import { useEffect } from "react";
import { track } from "@/components/seo/Analytics";

/** Fires the lead conversion once; waits briefly for the Pixel/GA scripts to boot. */
export function ConversionPing() {
  useEffect(() => {
    const eid = new URLSearchParams(location.search).get("eid") ?? undefined;
    if (!eid) return; // direct visits / spam redirects don't count as leads
    const key = `lead:${eid}`;
    if (sessionStorage.getItem(key)) return;
    let tries = 0;
    const t = setInterval(() => {
      const w = window as unknown as { fbq?: unknown; gtag?: unknown };
      if (w.fbq || w.gtag || ++tries > 20) {
        clearInterval(t);
        track("generate_lead", { form: "free_sample" }, eid);
        sessionStorage.setItem(key, "1");
      }
    }, 250);
    return () => clearInterval(t);
  }, []);
  return null;
}
