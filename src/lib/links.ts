export const KOSH_APP_URL = "https://app.koshfinance.com";
// The install page, not the .apk itself — it walks through the Play Protect
// warning that Android shows for any app that did not come from the Play
// Store, which is the step people abandon on when nothing has warned them.
export const KOSH_DOWNLOAD_URL = "https://app.koshfinance.com/download";

export const KOSH_CONTACT_EMAIL_URL =
  "mailto:hello@koshfinance.com?subject=Kosh%20collaboration%20or%20involvement&body=Hi%20Kosh%2C%0A%0AI%27m%20reaching%20out%20about%3A%0A%0AName%3A%0AInstitution%20or%20team%20%28if%20any%29%3A%0AWhat%20I%27d%20like%20to%20do%3A";

/* First-touch campaign, kept for the tab so every app link can carry it. */
const TOUCH_KEY = "kosh_first_touch";
type Touch = { source?: string; campaign?: string };

export const captureFirstTouch = (): Touch => {
  if (typeof window === "undefined") return {};
  try {
    const saved = window.sessionStorage.getItem(TOUCH_KEY);
    if (saved) return JSON.parse(saved) as Touch;
    const q = new URLSearchParams(window.location.search);
    const source = q.get("utm_source") ?? undefined;
    const campaign = q.get("utm_campaign") ?? undefined;
    if (!source && !campaign) return {};
    const touch = { source, campaign };
    window.sessionStorage.setItem(TOUCH_KEY, JSON.stringify(touch));
    return touch;
  } catch {
    return {};
  }
};

/** App URL with UTMs. `from` = the section the link sits in. */
export const appLink = (path = "/", from: string): string => {
  const touch = captureFirstTouch();
  const [base, query = ""] = path.split("?");
  const params = new URLSearchParams(query);
  params.set("utm_source", "koshfinance");
  params.set("utm_medium", "site");
  params.set("utm_content", from);
  if (touch.campaign) params.set("utm_campaign", touch.campaign);
  if (touch.source) params.set("utm_term", touch.source);
  return `${KOSH_APP_URL}${base}?${params.toString()}`;
};

captureFirstTouch();
