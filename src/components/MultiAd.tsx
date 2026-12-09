"use client";
import { useEffect, useRef } from "react";

interface MultiAdProps {
  slot?: string;
  format?: string;
  className?: string;
}

const CLIENT_ID = "ca-pub-6549371812887411";

export default function MultiAd({ slot = "1982393284", format = "auto", className = "" }: MultiAdProps) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      const w = window as unknown as Record<string, unknown>;
      if (!w.adsbygoogle) {
        const s = document.createElement("script");
        s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT_ID}`;
        s.async = true;
        s.crossOrigin = "anonymous";
        document.head.appendChild(s);
      }
      ((w.adsbygoogle as unknown[]) || []).push({});
      pushed.current = true;
    } catch {}
  }, []);

  return (
    <div className={`my-6 ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
