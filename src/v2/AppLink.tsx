import type { AnchorHTMLAttributes } from "react";
import { appLink } from "@/lib/links";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** App path, e.g. "/learn". */
  to?: string;
  /** Section the link sits in (utm_content). */
  from: string;
};

/* Link into the app, UTMs added. Clicks are tracked by the global listener
   in lib/analytics.ts, so this stays a plain anchor. */
export const AppLink = ({ to = "/", from, ...rest }: Props) => (
  <a {...rest} href={appLink(to, from)} />
);
