import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { staticPageHtml } from "./staticPageHtml";
import { metaForPath, ogDocument } from "../v2/ogMeta";

const template = readFileSync(join(__dirname, "../../index.html"), "utf8");
describe("initial page metadata", () => {
  it.each(["/", "/bd", "/global", "/learn", "/blog", "/bd/fdr-rates", "/bd/bn/fdr-rates"])("matches the requested page %s before JavaScript runs", path => {
    const html = staticPageHtml(template, path, metaForPath(path));
    expect(html).toContain(`rel="canonical" href="https://koshfinance.com${path}"`);
    expect(html).toContain(metaForPath(path).title.replace(/&/g, "&amp;"));
    expect(html).toContain('src="/src/main.tsx"');
    expect(html.match(/rel="canonical"/g)).toHaveLength(1);
    if (path === "/bd/bn/fdr-rates") expect(html).toContain('<html lang="bn"');
  });
  it("serves the new homepage card in both the static page and crawler response", () => {
    const image = "https://koshfinance.com/kosh-share-dawn.jpg";
    const description = "Learn how to save and invest in Bangladesh with free lessons, investing games, tools to compare savings options, and practice with real market prices.";
    for (const html of [staticPageHtml(template, "/", metaForPath("/")), ogDocument("/")]) {
      expect(html).toContain(`property="og:image" content="${image}"`);
      expect(html).toContain(`name="twitter:image" content="${image}"`);
      expect(html).toContain(`property="og:description" content="${description}"`);
      expect(html).toContain(`name="twitter:description" content="${description}"`);
      expect(html).toContain('property="og:image:width" content="1200"');
      expect(html).toContain('property="og:image:height" content="630"');
    }
  });

  it("does not advertise country home alternates on articles", () => {
    const html = staticPageHtml(template, "/blog/example", metaForPath("/blog/example"));
    expect(html).not.toContain('hreflang="en-BD"');
    expect(html).toContain('name="robots" content="noindex, follow"');
  });
});
