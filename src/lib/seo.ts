import { SITE_ORIGIN, SITE_SHARE_IMAGE, SITE_SHARE_IMAGE_ALT, marketAlternates } from "./marketSeo";
const SITE_URL = SITE_ORIGIN;
const DEFAULT_TITLE = "Kosh — AI-powered investment discovery & trust platform | Bangladesh";
const DEFAULT_DESCRIPTION =
  "Kosh is an AI-powered investment discovery and trust platform — a better way to learn, understand, and take action with money. Verified data, explainable AI, scam detection, paper investing and Shariah screening. Starting in Bangladesh.";

type SeoInput = {
  title?: string;
  description?: string;
  /** Site-relative or absolute. og:image must end up absolute — a relative one
      is silently ignored by every scraper, which is the quietest possible way
      to ship a broken card. */
  image?: string;
  path?: string;
  robots?: string;
};

const setMeta = (selector: string, attr: "content" | "href", value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

const absolute = (src?: string) => {
  const s = (src ?? "").trim();
  if (!s) return SITE_SHARE_IMAGE;
  if (/^https?:\/\//i.test(s)) return s;
  return `${SITE_URL}${s.startsWith("/") ? s : `/${s}`}`;
};

export const applySeo = ({ title, description, image, path = "/", robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" }: SeoInput = {}) => {
  const nextTitle = title ? `${title} | Kosh` : DEFAULT_TITLE;
  const nextDescription = description || DEFAULT_DESCRIPTION;
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const canonical = `${SITE_URL}${canonicalPath}`;

  /* A Bangla page served with lang="en" tells a screen reader to read Bangla
     with English phonetics, and tells Google the page is English. */
  document.documentElement.lang = canonicalPath.startsWith("/bd/bn/") ? "bn" : "en";
  document.title = nextTitle;
  setMeta('meta[name="description"]', "content", nextDescription);
  setMeta('link[rel="canonical"]', "href", canonical);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
  for (const [lang, url] of marketAlternates(canonicalPath)) {
    const el = document.createElement("link");
    el.rel = "alternate";
    el.hreflang = lang;
    el.href = `${SITE_URL}${url}`;
    document.head.appendChild(el);
  }
  setMeta('meta[property="og:title"]', "content", nextTitle);
  setMeta('meta[property="og:description"]', "content", nextDescription);
  setMeta('meta[property="og:url"]', "content", canonical);
  setMeta('meta[name="twitter:title"]', "content", nextTitle);
  setMeta('meta[name="twitter:description"]', "content", nextDescription);
  // Kept in step with the edge middleware, which sets the same value for the
  // unfurlers that never run this code.
  const shareImage = absolute(image);
  const shareImageAlt = shareImage === SITE_SHARE_IMAGE ? SITE_SHARE_IMAGE_ALT : "";
  setMeta('meta[property="og:image"]', "content", shareImage);
  setMeta('meta[property="og:image:secure_url"]', "content", shareImage);
  setMeta('meta[property="og:image:alt"]', "content", shareImageAlt);
  setMeta('meta[name="twitter:image"]', "content", shareImage);
  setMeta('meta[name="twitter:image:alt"]', "content", shareImageAlt);
  setMeta('meta[name="robots"]', "content", robots);
};

export const resetSeo = () => {
  applySeo();
};
