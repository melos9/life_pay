"use client";

import Script from "next/script";
import { useRef, useState } from "react";

declare global {
  interface Window { adsbygoogle?: unknown[] }
}

export function GuideAd({ client, slot }: { client: string; slot: string }) {
  const requested = useRef(false);
  const [unavailable, setUnavailable] = useState(false);
  if (unavailable) return null;

  return (
    <aside aria-label="広告" className="no-print mt-8 border-t border-zinc-200 pt-4 has-[ins[data-ad-status=unfilled]]:hidden">
      <p className="mb-1 text-xs text-zinc-500">広告</p>
      <ins className="adsbygoogle block" data-ad-client={client} data-ad-slot={slot}
        data-ad-format="auto" data-full-width-responsive="true" />
      <Script
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
        crossOrigin="anonymous" strategy="lazyOnload"
        onError={() => setUnavailable(true)}
        onReady={() => {
          if (requested.current) return;
          requested.current = true;
          try {
            (window.adsbygoogle ??= []).push({});
          } catch (error) {
            console.warn("ガイドの広告枠を読み込めませんでした", error);
            setUnavailable(true);
          }
        }}
      />
    </aside>
  );
}
