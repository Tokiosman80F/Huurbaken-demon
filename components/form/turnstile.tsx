"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Cloudflare Turnstile, rendered explicitly because the field only mounts on the last form step.
// "interaction-only": invisible for most people, a single checkbox when Cloudflare is unsure.
// The token lands in a hidden input named cf-turnstile-response inside the form.
export function Turnstile({ locale, resetKey }: { locale: string; resetKey: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [ready, setReady] = useState(() => typeof window !== "undefined" && !!window.turnstile);

  useEffect(() => {
    if (!ready || !ref.current || !turnstileSiteKey || !window.turnstile) return;
    widget.current = window.turnstile.render(ref.current, {
      sitekey: turnstileSiteKey,
      appearance: "interaction-only",
      language: locale,
      theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
    });
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [ready, locale]);

  // Tokens are single-use: get a fresh one after a failed submit.
  useEffect(() => {
    if (resetKey && widget.current) window.turnstile?.reset(widget.current);
  }, [resetKey]);

  if (!turnstileSiteKey) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setReady(true)} />
      <div ref={ref} className="mt-6 empty:mt-0" />
    </>
  );
}
