import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import PageShell from "@/v2/PageShell";
import PlatformLogo from "@/v2/PlatformLogo";
import { appLink } from "@/lib/links";
import { fetchWall, type PlatformRow } from "@/lib/investkorsiData";
import { LOCAL_LOGOS } from "@/v2/platforms/logos";
import { KINDS, PAST, PLATFORMS, kindOf, type Platform, type PlatformKind, type RecordItem } from "@/v2/platforms/data";
import "./platforms.css";

/* ── /bd/platforms ────────────────────────────────────────────────────────────
   Where the app sends someone who wants to know about a broker, bank, fund
   manager or crowdfunding site before paying it: look one up, put up to three
   side by side, read what has gone wrong before.

   It describes and compares. It never ranks, rates or recommends, and it
   repeats nothing about a company without a named source (see data.ts).      */

const MAX = 3;

const ledgerLink = (slug: string) => appLink(`/investkorsi/${slug}`, "platforms");

function reportsText(row: PlatformRow | undefined): string {
  if (!row || row.reports === 0) return "No reports yet";
  return `${row.reports} ${row.reports === 1 ? "report" : "reports"}: ${row.good} good, ${row.mixed} mixed, ${row.bad} bad`;
}

function Record({ items }: { items: RecordItem[] }) {
  return (
    <ul className="plat-record">
      {items.map((r) => (
        <li key={r.url + r.claim}>
          <p>{r.claim}</p>
          <a href={r.url} target="_blank" rel="noopener noreferrer">
            {r.source}, {r.when} <ArrowUpRight size={13} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The app's own copy of the mark where there is one, else the public lookup.
    BRAC EPL has no findable mark, so it gets its initial, not a blank globe. */
function Mark({ p }: { p: Platform }) {
  const local = LOCAL_LOGOS[p.domain];
  if (!local) return <PlatformLogo domain={p.domain === "bracepl.com" ? null : p.domain} name={p.name} size={36} />;
  return (
    <span className="ikp__logo" style={{ width: 36, height: 36 }}>
      <img src={local} alt="" width={36} height={36} loading="lazy" decoding="async" />
    </span>
  );
}

function Card({ p, row, loaded, picked, full, onPick }: {
  p: Platform; row?: PlatformRow; loaded: boolean; picked: boolean; full: boolean; onPick: () => void;
}) {
  const kind = kindOf(p.kind);
  return (
    <article className={`plat-card${picked ? " is-picked" : ""}`} id={p.slug}>
      <header className="plat-card__head">
        <Mark p={p} />
        <div>
          <h3>{p.name}</h3>
          <p>{kind.one}{p.since ? ` · since ${p.since}` : ""}</p>
        </div>
      </header>
      <p className="plat-card__what">{p.what}</p>
      <dl className="plat-facts">
        <div><dt>Overseen by</dt><dd>{p.oversight ?? kind.oversight}</dd></div>
        {p.partOf && <div><dt>Part of</dt><dd>{p.partOf}</dd></div>}
        <div><dt>You can</dt><dd>{p.canDo ?? kind.canDo}</dd></div>
        {loaded && <div><dt>User reports</dt><dd>{row && row.reports > 0 ? <a href={ledgerLink(p.slug)}>{reportsText(row)}</a> : reportsText(row)}</dd></div>}
      </dl>
      {p.record && <Record items={p.record} />}
      <footer className="plat-card__foot">
        <button type="button" onClick={onPick} aria-pressed={picked} disabled={!picked && full}>
          {picked ? <Check size={15} /> : <Plus size={15} />} {picked ? "Comparing" : "Compare"}
        </button>
        {p.site && (
          <a href={p.site} target="_blank" rel="noopener noreferrer">
            {p.siteLabel ?? "Website"} <ArrowUpRight size={14} />
          </a>
        )}
      </footer>
    </article>
  );
}

function Compare({ items, rows, loaded, onDrop }: {
  items: Platform[]; rows: Map<string, PlatformRow>; loaded: boolean; onDrop: (slug: string) => void;
}) {
  const lines: Array<[string, (p: Platform) => React.ReactNode]> = [
    ["Type", (p) => kindOf(p.kind).one],
    ["Since", (p) => p.since ?? "Not listed"],
    ["Overseen by", (p) => p.oversight ?? kindOf(p.kind).oversight],
    ["Part of", (p) => p.partOf ?? "Not listed"],
    ["You can", (p) => p.canDo ?? kindOf(p.kind).canDo],
    ...(loaded ? [["User reports", (p: Platform) => reportsText(rows.get(p.slug))] as [string, (p: Platform) => React.ReactNode]] : []),
    ["Public record we list", (p) => (p.record ? <Record items={p.record} /> : "None listed here. That is not a clean bill of health.")],
    ["Ask before you pay", (p) => kindOf(p.kind).ask],
    ["Website", (p) => (p.site ? <a href={p.site} target="_blank" rel="noopener noreferrer">{p.siteLabel ?? "Open"} <ArrowUpRight size={13} /></a> : "Not listed")],
  ];
  return (
    <div className="plat-compare" role="region" aria-label="Side by side" tabIndex={0}>
      <table style={{ minWidth: 88 + items.length * 123 }}>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Fact</span></th>
            {items.map((p) => (
              <th scope="col" key={p.slug}>
                <span>{p.name}</span>
                <button type="button" onClick={() => onDrop(p.slug)} aria-label={`Remove ${p.name}`}><X size={14} /></button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lines.map(([label, get]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {items.map((p) => <td key={p.slug}>{get(p)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const isKind = (v: string | null): v is PlatformKind => KINDS.some((k) => k.id === v);

const Platforms = () => {
  const [kind, setKind] = useState<PlatformKind>(() => {
    const q = new URLSearchParams(window.location.search).get("type");
    return isKind(q) ? q : "broker";
  });
  const [picked, setPicked] = useState<string[]>([]);
  // null until the ledger answers, so "no reports" is never shown for "not loaded".
  const [rows, setRows] = useState<Map<string, PlatformRow> | null>(null);

  useEffect(() => {
    let live = true;
    void fetchWall().then((wall) => {
      if (live && wall.length) setRows(new Map(wall.map((r) => [r.slug, r])));
    });
    return () => { live = false; };
  }, []);

  const loaded = rows !== null;
  const byRow = rows ?? new Map<string, PlatformRow>();
  const shown = useMemo(() => PLATFORMS.filter((p) => p.kind === kind), [kind]);
  const comparing = picked.map((s) => PLATFORMS.find((p) => p.slug === s)!);
  const toggle = (slug: string) =>
    setPicked((now) => (now.includes(slug) ? now.filter((s) => s !== slug) : now.length < MAX ? [...now, slug] : now));

  return (
    <PageShell path="/bd/platforms" backTo="/bd" className="plat">
      <section className="plat-hero">
        <div className="wrap">
          <p className="eyebrow">Before you choose</p>
          <h1>Know who holds <span className="grad-text">your money.</span></h1>
          <p>Look up a broker, bank, fund manager or funding site. Put up to three side by side.</p>
        </div>
      </section>

      <section className="plat-body wrap">
        <div className="plat-tabs" role="group" aria-label="Type of platform">
          {KINDS.map((k) => (
            <button type="button" key={k.id} aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>{k.label}</button>
          ))}
        </div>
        <p className="plat-ask"><b>Ask before you pay:</b> {kindOf(kind).ask}</p>
        <div className="plat-grid">
          {shown.map((p) => (
            <Card key={p.slug} p={p} row={byRow.get(p.slug)} loaded={loaded} picked={picked.includes(p.slug)} full={picked.length >= MAX} onPick={() => toggle(p.slug)} />
          ))}
        </div>

        <div id="compare" className="plat-block">
          <h2>Side by side</h2>
          {comparing.length < 2
            ? <p className="plat-empty">Tap “Compare” on two or three platforms above.{comparing.length === 1 ? ` ${comparing[0].name} is picked.` : ""}</p>
            : <Compare items={comparing} rows={byRow} loaded={loaded} onDrop={toggle} />}
        </div>

        <div className="plat-block">
          <h2>Check any platform</h2>
          <ol className="plat-steps">
            <li>Find the exact legal company name, then look for it in the regulator’s own list.</li>
            <li>Read the fees and the withdrawal terms on the company’s own site.</li>
            <li>See whose account your money goes into, and who handles complaints.</li>
            <li>A fixed high return with no risk is the oldest warning sign there is.</li>
          </ol>
          <a className="plat-link" href="/bd/investkorsi">See what users reported <ArrowUpRight size={15} /></a>
        </div>

        <div id="history" className="plat-block">
          <h2>What went wrong before</h2>
          <p className="plat-empty">Schemes and companies on the public record, in the words of the source named.</p>
          {PAST.map((x) => (
            <details key={x.name} className="plat-past">
              <summary><span>{x.name}</span><em>{x.years}</em></summary>
              <p>{x.what}</p>
              <Record items={x.record} />
            </details>
          ))}
        </div>

        <p className="plat-note">
          Listing a company is not a recommendation, and Kosh does not rate any of them. Facts come from public
          sources and can go out of date, so check with the company and its regulator.{" "}
          <a href="/bd/feedback">Something wrong? Tell us.</a>
        </p>
      </section>

      {picked.length > 0 && (
        <div className="plat-bar" role="status">
          <span>{picked.length} of {MAX} picked</span>
          <button type="button" className="plat-bar__clear" onClick={() => setPicked([])}>Clear</button>
          <button type="button" disabled={picked.length < 2} onClick={() => document.getElementById("compare")?.scrollIntoView({ behavior: "smooth", block: "start" })}>Compare</button>
        </div>
      )}
    </PageShell>
  );
};

export default Platforms;
