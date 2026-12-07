"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

// Only a well-formed GA4 measurement ID (G-XXXXXXX) is accepted, since it is written into an inline script.
const rawId = process.env.NEXT_PUBLIC_GA_ID?.trim();
const GA_ID = rawId && /^G-[A-Z0-9]+$/.test(rawId) ? rawId : undefined;

/** Which outbound clicks count as leads, and the label they are reported under. */
function classify(href: string): { event: string; method: string } | null {
  if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) return { event: "contact_click", method: "whatsapp" };
  if (href.startsWith("tel:")) return { event: "contact_click", method: "phone" };
  if (href.startsWith("mailto:")) return { event: "contact_click", method: "email" };
  if (href.endsWith(".pdf")) return { event: "file_download", method: "company_profile" };
  return null;
}

/**
 * Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set.
 * One delegated listener reports WhatsApp / phone / email / profile-PDF clicks,
 * so mark `contact_click` as a key event in GA4 to count leads from search.
 * (GA4's enhanced measurement already tracks page views on client-side navigation.)
 */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const hit = classify(href);
      if (!hit) return;
      window.gtag?.("event", hit.event, {
        method: hit.method,
        link_url: href,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
