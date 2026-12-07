"use client";
import { useEffect } from "react";
import { CONSENT_EVENT, readConsent } from "@/lib/meta/pixel";

declare global {
  interface Window { GojiberryVisitors?: { init: () => void; initCalled?: boolean } }
}

/**
 * Goji visitor tracking, consent mode. The layout's <head> loads the Goji script behind a stub that does
 * nothing until init() is called; this starts it only once the visitor has accepted cookies (now, or later
 * when they tap "Accept"). "No thanks" never calls init(), so nothing is tracked. Renders nothing.
 */
export function GojiberryConsent() {
  useEffect(() => {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      window.GojiberryVisitors?.init();
    };
    if (readConsent() === "granted") start();
    const on = (e: Event) => { if ((e as CustomEvent).detail === "granted") start(); };
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);
  return null;
}
