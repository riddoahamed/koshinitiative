import type { PostHog } from "posthog-js";
import { KOSH_APP_URL, captureFirstTouch } from "./links";

const env = import.meta.env;
let ready = false;
/* posthog-js is ~50 kB gzipped, so it loads after the page is up, never in
   the first paint. Events fired before it arrives wait in this queue. */
let ph: PostHog | null = null;
const queue: [string, Record<string, unknown> | undefined][] = [];

/* Optional third-party loaders: only when the id is set. */
const addScript = (src?: string, inline?: string) => {
  const el = document.createElement("script");
  el.async = true;
  if (src) el.src = src;
  if (inline) el.text = inline;
  document.head.appendChild(el);
};

const loadMeta = (id: string) => {
  addScript(
    undefined,
    `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id.replace(/\W/g, "")}');fbq('track','PageView');`,
  );
};

const loadClarity = (id: string) => {
  addScript(
    undefined,
    `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${id.replace(/\W/g, "")}");`,
  );
};

export const initAnalytics = () => {
  if (typeof window === "undefined" || ready) return;
  ready = true;
  captureFirstTouch();
  const key = env.VITE_POSTHOG_KEY as string | undefined;
  if (key) {
    const start = () =>
      import("posthog-js").then(({ default: posthog }) => {
        posthog.init(key, {
          api_host: (env.VITE_POSTHOG_HOST as string | undefined) || "https://us.i.posthog.com",
          capture_pageview: true,
          capture_pageleave: true,
          autocapture: true,
          person_profiles: "identified_only",
          disable_session_recording: true,
          cross_subdomain_cookie: true,
        });
        ph = posthog;
        queue.splice(0).forEach(([e, p]) => posthog.capture(e, p));
      }).catch(() => { /* blocked by an ad blocker: carry on without */ });
    const idle = () =>
      "requestIdleCallback" in window
        ? window.requestIdleCallback(() => void start(), { timeout: 2500 })
        : window.setTimeout(() => void start(), 1200);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  }
  /* One listener tracks every click into the app, wherever the link lives. */
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a");
    const href = a?.getAttribute("href");
    if (!href || !href.startsWith(KOSH_APP_URL)) return;
    try {
      const u = new URL(href);
      track("cta_clicked", { from: u.searchParams.get("utm_content") ?? "unknown", to: u.pathname });
    } catch { /* bad url: skip */ }
  });
  const pixel = env.VITE_META_PIXEL_ID as string | undefined;
  if (pixel) loadMeta(pixel);
  const clarity = env.VITE_CLARITY_ID as string | undefined;
  if (clarity) loadClarity(clarity);
};

export const track = (event: string, props?: Record<string, unknown>) => {
  if (typeof window === "undefined" || !env.VITE_POSTHOG_KEY) return;
  if (ph) ph.capture(event, props);
  else if (queue.length < 50) queue.push([event, props]);
};
