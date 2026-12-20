"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;
const w = () => window as unknown as { fbq?: Fbq; gtag?: Gtag };

/** Fire a conversion to both GA4 and Meta Pixel (no-ops when either isn't configured). */
export function track(event: string, params: Record<string, unknown> = {}, metaEventId?: string) {
  const { gtag, fbq } = w();
  gtag?.("event", event, params);
  if (!fbq) return;
  const standard: Record<string, string> = { book_call: "Schedule", whatsapp_click: "Contact", generate_lead: "Lead" };
  const opts = metaEventId ? { eventID: metaEventId } : undefined;
  if (standard[event]) fbq("track", standard[event], params, opts);
  else fbq("trackCustom", event, params, opts);
}

/**
 * GA4 + Meta Pixel, loaded after the page is interactive.
 * Any element with data-track="event_name" reports a click — used for
 * "Book a Call" (book_call), WhatsApp (whatsapp_click) and free-sample CTAs (cta_free_sample).
 */
export function Analytics() {
  const pathname = usePathname();
  const first = useRef(true);

  // SPA page views for the Pixel (GA4 enhanced measurement tracks history changes itself)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    w().fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track!, { link_url: (el as HTMLAnchorElement).href ?? undefined, page_path: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
