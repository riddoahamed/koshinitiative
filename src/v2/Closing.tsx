import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowUpRight, GraduationCap, Landmark, BarChart3, Download } from "lucide-react";
import { KOSH_DOWNLOAD_URL, appLink } from "@/lib/links";
import { AppLink } from "./AppLink";
import { AndroidGlyph } from "./AndroidGlyph";
import { MAIL, mailto, VP_SHORT } from "./copy";
import { setScrollLock } from "./scrollLock";
/* qrcode is ~25 kB and only draws the footer QR, so it loads on its own */
const QrCode = lazy(() => import("./QrCode"));

/* ---------------- ORGS — institutions + financial partners ---------------- */
export const Orgs = () => (
  <section className="sec paper-sec orgs" id="organizations">
    <div className="wrap">
      <div className="orgs__inner">
        <p className="eyebrow" data-reveal>for organizations</p>
        <h2 className="h-display" data-reveal style={{ ["--d" as string]: "80ms" }}>
          Bring Kosh to the people you serve.
        </h2>
        <p className="h-sub" data-reveal style={{ ["--d" as string]: "150ms" }}>
          Learning stays free for everyone. Schools and companies run Kosh as a
          programme. Financial partners meet people who already understand.
        </p>
        <div className="orows" data-stagger="130">
          <div className="orow" data-reveal="left">
            <div className="orow__icon"><GraduationCap size={20} strokeWidth={1.9} /></div>
            <div>
              <h3>Campus &amp; workplace programs</h3>
              <p>
                Run a cohort at your university, factory, or office: a live session
                to start, then per-seat access for everyone who keeps going.
              </p>
            </div>
          </div>
          <div className="orow" data-reveal="left">
            <div className="orow__icon"><Landmark size={20} strokeWidth={1.9} /></div>
            <div>
              <h3>Financial partners</h3>
              <p>
                Brokers, fund managers and banks meet people who are ready, with
                the form already filled. Every partner pays the same flat fee per
                account, and we show it.
              </p>
            </div>
          </div>
          <div className="orow" data-reveal="left">
            <div className="orow__icon"><BarChart3 size={20} strokeWidth={1.9} /></div>
            <div>
              <h3>Outcomes you can audit</h3>
              <p>
                See what people learned, practised and did with their money, not
                just who showed up.
              </p>
            </div>
          </div>
        </div>
        <p className="orgs__note" data-reveal="fade">
          We never hold anyone&rsquo;s money. Accounts are opened at a named
          institution on disclosed terms, and no verdict is ever purchasable.
        </p>
        <div className="orgs__cta" data-reveal>
          <a className="btn" href="/bd/for-organizations">See the programmes</a>
          <a className="btn btn-glass" href={mailto("Kosh partnership")}>Work with us</a>
        </div>
      </div>
    </div>
  </section>
);

/* ---------------- VISION ---------------- */
export const Vision = () => (
  <section className="sec vision" id="vision">
    <div className="wrap">
      <p className="eyebrow" data-reveal>the long game</p>
      <h2 className="h-display" data-reveal style={{ ["--d" as string]: "80ms" }}>
        The trusted decision layer for emerging markets.
      </h2>
      <p className="h-sub" data-reveal style={{ ["--d" as string]: "150ms" }}>
        We&rsquo;re starting in Bangladesh, helping people go from &ldquo;I&rsquo;m
        curious&rdquo; to &ldquo;I know what I&rsquo;m doing&rdquo;. The same gap
        exists in every emerging market we know.
      </p>

      <div className="vision__cols">
        <div className="vcol now" data-reveal>
          <span className="vcol__tag"><span className="vcol__led" /> now</span>
          <ul>
            <li>Bangladesh <span>· live in beta</span></li>
            <li>Discovery, learning, paper investing</li>
          </ul>
        </div>
        <div className="vcol" data-reveal style={{ ["--d" as string]: "120ms" }}>
          <span className="vcol__tag">next</span>
          <ul>
            <li>Campus &amp; workplace programs</li>
            <li>Kosh inside banks and apps</li>
          </ul>
        </div>
        <div className="vcol" data-reveal style={{ ["--d" as string]: "240ms" }}>
          <span className="vcol__tag">later</span>
          <ul>
            <li>Regulated investing</li>
            <li>Diaspora corridors <span>· Dubai, Toronto, London</span></li>
          </ul>
        </div>
      </div>

      <p className="vision__close" data-reveal>
        The future of finance isn&rsquo;t more information. It&rsquo;s{" "}
        <span className="shimmer">better decisions</span>, made possible for
        everyone.
      </p>
    </div>
  </section>
);

/* ---------------- FOUNDER ---------------- */
export const Founder = () => (
  <section className="sec paper-sec founder" id="story">
    <div className="wrap">
      <p className="eyebrow" data-reveal>why kosh exists</p>
      <h2 className="h-display" data-reveal style={{ ["--d" as string]: "80ms" }}>
        We watched people learn, and still freeze.
      </h2>

      <div className="founder__card" data-reveal>
        <div className="founder__letter">
          <p>
            Kosh began as a literacy project: workshops, posters, a small
            gamified app. It worked. People learned. Then, at the last step,
            almost everyone froze at the same question:{" "}
            <em>“Okay… but what should I do?”</em>
          </p>
          <p>
            More content wasn&rsquo;t the answer. A platform that helps you{" "}
            <em>decide</em> was. So we&rsquo;re building it, honestly, in public,
            from Dhaka.
          </p>
          <div className="founder__sig">
            <b>Sheikh Sajid Ahamed</b>
            <span>
              Founder, Kosh ·{" "}
              <a href="https://www.linkedin.com/in/sheikhsajid-riddo/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </span>
          </div>
        </div>
        <figure className="founder__poster">
          <img
            src="/img/poster-v1.webp"
            alt="The original Kosh V1 poster. Learn small. Grow big."
            loading="lazy"
          />
          <figcaption>where it started · v1</figcaption>
        </figure>
      </div>
    </div>
  </section>
);

/* ---------------- JOIN ---------------- */
const TRACKS = [
  { t: "Careers", p: "Small team, huge surface area. Ship things that matter.", s: "Careers at Kosh" },
  { t: "Internships", p: "Real product, real users, real responsibility, in weeks.", s: "Kosh internship" },
  { t: "Campus ambassadors", p: "Bring Kosh to your university. Lead the money conversation.", s: "Kosh campus ambassador" },
  { t: "Research", p: "Study financial confidence and inclusion with us.", s: "Kosh research collaboration" },
  { t: "Partnerships", p: "Banks, brokers, NGOs, employers. Build it with us.", s: "Kosh partnership" },
];

export const Join = () => (
  <section className="sec join" id="join">
    <div className="wrap">
      <p className="eyebrow" data-reveal>join us</p>
      <h2 className="h-display" data-reveal style={{ ["--d" as string]: "80ms" }}>
        Build the treasury with us.
      </h2>
      <div className="join__rows" data-stagger="90">
        {TRACKS.map((r) => (
          <a className="jrow" key={r.t} href={mailto(r.s)} data-reveal>
            <h3>{r.t}</h3>
            <p>{r.p}</p>
            <span className="go"><ArrowUpRight size={18} /></span>
          </a>
        ))}
      </div>
      <p className="join__mail" data-reveal>
        one inbox, read by humans · <a href={`mailto:${MAIL}`}>{MAIL}</a>
      </p>
    </div>
  </section>
);

/* ---------------- FOOTER ---------------- */
export const FootV2 = () => (
  <footer className="foot">
    <div className="foot__grid">
      <div className="foot__brand">
        <img src="/img/kosh-logo.png" alt="Kosh logo" />
        <div className="word">KOSH</div>
        <p className="foot__vp">{VP_SHORT}</p>
        <p className="foot__def">
          <span className="bn">কোষ</span> · a treasury; a cell. The smallest
          unit things grow from.
        </p>
        <div className="foot__qr">
          <Suspense fallback={<span style={{ display: "block", width: 104, height: 104 }} />}>
            <QrCode value={appLink("/", "footer-qr")} size={104} />
          </Suspense>
          <div>
            <b>Scan to open the beta</b>
            <span>app.koshfinance.com</span>
          </div>
        </div>
      </div>
      <div>
        <h4>Free tools</h4>
        <ul>
          <li><a href="/bd/start">Start here</a></li>
          <li><a href="/learn">Quick lessons</a></li>
          <li><AppLink to="/investing-iq" from="footer-iq">What&rsquo;s your Investing IQ?</AppLink></li>
          <li><a href="/bd/quiz">What kind of investor am I?</a></li>
          <li><a href="/bd/fdr-rates">FDR rates, every bank</a></li>
          <li><a href="/bd/fdr-rates/faq">FDR questions</a></li>
          <li><a href="/bd/platforms">Compare platforms</a></li>
          <li><a href="/bd/investkorsi">InvestKorsi ledger</a></li>
          <li><a href="/bd/vote">Kosh Live games</a></li>
          <li><a href="/bd/tv/">Kosh Live TV</a></li>
          <li><a href="/bd/rsvp">NSU sessions · free</a></li>
          {/* The footer is the site index, so the Bangla pages are listed here
              even though the menu offers them as a toggle on the page. */}
          <li className="foot__bn">
            <a href="/bd/bn/fdr-rates" lang="bn">এফডিআর রেট</a>
            <a href="/bd/bn/investkorsi" lang="bn">ইনভেস্টকরসি</a>
          </li>
        </ul>
      </div>
      <div>
        <h4>Offerings</h4>
        <ul>
          <li><AppLink to="/auth?signup=1" from="footer">The Kosh app</AppLink></li>
          <li><a href={KOSH_DOWNLOAD_URL}>Get the Android app</a></li>
          <li><a href="/bd/offerings/courses">Kosh Courses</a></li>
          <li><a href="/bd/offerings/live">Kosh Live Rooms</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/bd/for-organizations#education">Kosh for education</a></li>
          <li><a href="/bd/for-organizations#workplace">Kosh for employee wellness</a></li>
          <li><a href="/bd/for-organizations#csr">Kosh for CSR programmes</a></li>
          <li><a href="/investors">Investors</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="/about#story">Why Kosh</a></li>
          <li><a href="/about#inclusion">Impact &amp; inclusion</a></li>
          <li><a href="/bd/feedback">What people are asking for</a></li>
          <li><a href="/about#join">Join us</a></li>
          <li><AppLink to="/courses" from="footer-waitlist">Join the waitlist</AppLink></li>
          <li><a href="/global">Kosh Global</a></li>
          <li><a href={`mailto:${MAIL}`}>Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Elsewhere</h4>
        <ul>
          <li><a href="https://instagram.com/kosh.finance" target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a href="https://www.facebook.com/profile.php?id=61582151648664" target="_blank" rel="noreferrer">Facebook</a></li>
          <li><a href="https://www.linkedin.com/company/kosh-%E0%A6%95%E0%A7%8B%E0%A6%B7/" target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href="https://wa.me/8801607966000" target="_blank" rel="noreferrer">WhatsApp</a></li>
        </ul>
      </div>
    </div>
    <div className="foot__base">
      <span>© 2026 Kosh · Dhaka, Bangladesh</span>
      <button className="foot__off" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v10" strokeLinecap="round" />
          <path d="M18.4 6.6a9 9 0 1 1-12.77.04" strokeLinecap="round" />
        </svg>
        power off
      </button>
    </div>
  </footer>
);

/* ---------------- NAV ----------------
   Grouped so the whole site is reachable from any page. The flat six-link
   row left /vote and half the homepage unreachable, and it was display:none
   below 860px, which meant phones had no navigation at all.

   `pinned` skips the scroll gate: sub-pages have no hero to clear, so their
   nav is visible from the first paint. */

/** `bn` is the Bangla twin of this destination, shown as a small link on the
    same row. One row per destination: listing the Bangla page separately made
    "Free tools" six rows for four things, which is the junk drawer this menu
    was reorganised to get rid of. */
interface NavItem { label: string; href: string; note?: string; bn?: string }
/** A group with `items` opens a menu. A group with a bare `href` and no items
    is a PLAIN TOP-LEVEL LINK — see the Blog entry for why that exists. */
interface NavGroup { label: string; href?: string; items: NavItem[] }

/* ── THE MENU, THIRD PASS ────────────────────────────────────────────────────

   Three groups and one standalone link, down from five groups. The shape is
   the question a visitor is actually asking:

     Start here          I want to be told what to do first
     Free tools          I want to use something right now, for nothing
     Products & services what does Kosh actually sell, and to whom
     Company             who are you

   WHAT MOVED AND WHY

   "The app" is gone as a heading. It described our org chart, not a visitor's
   need: nobody arrives wanting "the app", they arrive wanting a rate, a
   lesson or a programme for their school. The app now sits inside Products &
   services alongside the three things we sell to institutions, which is the
   honest list of what Kosh offers.

   Lessons, games and the quiz moved OUT of a learning group and INTO Free
   tools, because that is what they are to a stranger: things you can use
   today without paying or signing up. The group is the site's best front
   door and it should hold everything that needs no trust.

   FDR questions is no longer its own row. It is a section of the FDR page and
   the page links to it; a menu row for a sub-page of a page in the same menu
   is how a menu doubles in size without gaining a destination.

   The Bangla chips are gone from here too. A reader gets the switch ON the
   page, which is what a language toggle should be — a menu row per language
   makes two pages out of one and puts the machinery in front of the reader. */
interface NavItem { label: string; href: string; note?: string }
/** A group with `items` opens a menu. A group with a bare `href` and no items
    is a PLAIN TOP-LEVEL LINK — see the Blog entry for why that exists. */
/** `columns` splits a panel into labelled halves. A group of seven is a list
    you read top to bottom; the same seven under two headings is two lists of
    three you take in at a glance, and the headings do the sorting for you. */
interface NavCol { label: string; items: NavItem[] }
interface NavGroup { label: string; href?: string; items: NavItem[]; blurb?: string; columns?: NavCol[] }

const TOOLS_LEARN: NavItem[] = [
  { label: "Quick lessons", href: "/learn", note: "Two minutes each" },
  { label: "Games & simulators", href: "/bd#funance", note: "Practise with money that isn't real" },
  { label: "What's your Investing IQ?", href: appLink("/investing-iq", "nav"), note: "12 quick questions, five minutes" },
  { label: "What kind of investor am I?", href: "/bd/quiz", note: "Six questions, sixty seconds" },
];
const TOOLS_LOOKUP: NavItem[] = [
  { label: "Kosh Live TV", href: "/bd/tv/", note: "Bangladesh & world news, broken down" },
  { label: "FDR rates, every bank", href: "/bd/fdr-rates", note: "Updated monthly, with the tax and the fine print" },
  /* The real thing, not a section about it: the app's Discover feed is
     browsable as a guest, which is what puts it in this group at all. */
  { label: "Discover investment options", href: appLink("/invest", "nav"), note: "Savings, funds, gold, DSE. Browse as a guest" },
  { label: "Compare platforms", href: "/bd/platforms", note: "Brokers, banks, fund managers, side by side" },
  { label: "InvestKorsi", href: "/bd/investkorsi", note: "What actually happened to people's money" },
  { label: "Kosh Live", href: "/bd/vote", note: "Run a live room" },
];
const PROD_APP: NavItem[] = [
  { label: "Kosh Courses", href: "/bd/offerings/courses", note: "Self-paced courses and live webinar cohorts" },
  { label: "Kosh Live Rooms", href: "/bd/offerings/live", note: "A practical money conversation every two weeks" },
  { label: "NSU sessions · free", href: "/bd/rsvp", note: "Personal finance, investing and live Q&A" },
  { label: "The Kosh app", href: "/bd#inside", note: "Real screens, markets, coach and games" },
  { label: "How it works", href: "/bd#product", note: "Agents find, humans check, you decide" },
];
const PROD_ORGS: NavItem[] = [
  { label: "Kosh for education", href: "/bd/for-organizations#education", note: "Schools, colleges and campuses" },
  { label: "Kosh for employee wellness", href: "/bd/for-organizations#workplace", note: "Offices, RMG and factory floors" },
  { label: "Kosh for CSR programmes", href: "/bd/for-organizations#csr", note: "NGOs, community groups, banks" },
];

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Free tools",
    blurb: "Everything here works without an account.",
    items: [...TOOLS_LEARN, ...TOOLS_LOOKUP],
    columns: [
      { label: "Learn & practise", items: TOOLS_LEARN },
      { label: "Look it up", items: TOOLS_LOOKUP },
    ],
  },
  {
    label: "Offerings",
    items: [...PROD_APP, ...PROD_ORGS],
    columns: [
      { label: "For everyone", items: PROD_APP },
      { label: "For organisations", items: PROD_ORGS },
    ],
  },
  /* Blog stays a top-level link. It was buried in a dropdown once already and
     a blog nobody can find is a publishing programme with no readers. */
  { label: "Blog", href: "/blog", items: [] },
  {
    label: "Company",
    items: [
      { label: "Why Kosh exists", href: "/about#story" },
      { label: "Impact & inclusion", href: "/about#inclusion" },
      { label: "What people ask for", href: "/bd/feedback", note: "Our open request board" },
      { label: "Join us", href: "/about#join", note: "Careers, campus, research" },
    ],
  },
];

/* The landing hero gets a quieter navigation treatment than the application
   pages. These are direct section links: no dropdown chrome, no filled CTA,
   and no decorative effects competing with the machine below. */
/* Five, one word each where possible. "Offerings", "Product" and "Services"
   were three names for overlapping things; TV, live sessions, blog and the
   market switch live in the footer (and the geo banner offers the switch). */
const HERO_LINKS: NavItem[] = [
  { label: "Start here", href: "/bd/start" },
  { label: "Learn", href: "/learn" },
  { label: "Courses", href: "/bd/offerings/courses" },
  { label: "For organisations", href: "/bd/for-organizations" },
  { label: "About", href: "/about" },
];

/** A `/#section` link should scroll, not reload, when we're already there. */
const useAnchorNav = () =>
  (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("/bd#")) return;
    const id = href.split("#")[1];
    if (!["/", "/bd"].includes(window.location.pathname)) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `${window.location.pathname}#${id}`);
  };

/** Which group owns the page you are on, so the menu can say where you are.
 *  A menu that looks identical on every page is a menu you have to re-read
 *  every time; a marked one is the cheapest orientation there is. */
const groupForPath = (path: string): string | null => {
  const hit = NAV_GROUPS.find((g) =>
    (g.href && g.href !== "/" && path.startsWith(g.href)) ||
    g.items.some((i) => !i.href.startsWith("/bd#") && i.href !== "/" && path.startsWith(i.href))
  );
  return hit?.label ?? null;
};

export const NavV2 = ({ pinned = false }: { pinned?: boolean }) => {
  const [on, setOn] = useState(pinned);
  const here = typeof window === "undefined" ? null : groupForPath(window.location.pathname);
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [heroMenu, setHeroMenu] = useState(false);
  const go = useAnchorNav();

  useEffect(() => {
    if (pinned) return;
    const fn = () => setOn(window.scrollY > window.innerHeight * 1.6);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [pinned]);

  /* escape closes whatever is open; the sheet locks the page behind it */
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setSheet(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!sheet) return;
    setScrollLock(true);
    return () => setScrollLock(false);
  }, [sheet]);

  const click = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    go(e, href);
    setOpen(null);
    setSheet(false);
  };

  if (!pinned) {
    return (
      <nav className="nav nav--hero on" aria-label="Main">
        <a className="nav__brand" href="/">
          <img src="/img/kosh-logo.png" alt="" />
          KOSH
        </a>
        {/* Phones: ten links in two rows took a fifth of the first screen.
            They now sit behind Menu, with the one beginner link kept out. */}
        <div className="nav__hero-mobile">
          <button
            type="button"
            className="nav__hero-menu"
            aria-expanded={heroMenu}
            aria-controls="hero-links"
            onClick={() => setHeroMenu((v) => !v)}
          >
            {heroMenu ? "Close" : "Menu"}
          </button>
        </div>
        <div id="hero-links" className={`nav__simple${heroMenu ? " open" : ""}`}>
          {HERO_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={(e) => click(e, item.href)}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <>
      <nav
        className={`nav${on ? " on" : ""}`}
        aria-label="Main"
        onMouseLeave={() => setOpen(null)}
      >
        <a className="nav__brand" href="/">
          <img src="/img/kosh-logo.png" alt="" />
          KOSH
        </a>

        <div className="nav__links">
          <a className="nav__start" href="/bd/start">Start here</a>
          {NAV_GROUPS.map((g, i) => (
            <div
              className={`navg${open === g.label ? " open" : ""}${i === 0 ? " navg--go" : ""}${here === g.label ? " navg--here" : ""}`}
              key={g.label}
              onMouseEnter={() => setOpen(g.label)}
            >
              {g.items.length === 0 && g.href ? (
                <a
                  className="navg__btn"
                  href={g.href}
                  aria-current={here === g.label ? "page" : undefined}
                  onClick={(e) => click(e, g.href as string)}
                >
                  {g.label}
                </a>
              ) : (
              <button
                className="navg__btn"
                aria-expanded={open === g.label}
                onClick={() => setOpen(open === g.label ? null : g.label)}
              >
                {g.label}
                <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
              )}
              <div className={`navg__menu${g.columns ? " navg__menu--wide" : ""}`}>
                {g.blurb && <p className="navg__blurb">{g.blurb}</p>}
                {g.columns ? (
                  <div className="navg__cols">
                    {g.columns.map((c) => (
                      <div className="navg__col" key={c.label}>
                        <p className="navg__collabel">{c.label}</p>
                        {c.items.map((i) => (
                          <a
                            key={i.href}
                            href={i.href}
                            {...(i.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                            onClick={(e) => click(e, i.href)}
                          >
                            <b>{i.label}</b>
                            {i.note && <span>{i.note}</span>}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  g.items.map((i) => (
                  /* Two sibling anchors, never one nested in the other: an
                     interactive element inside a link is invalid HTML and a
                     screen reader reads it as one confused control. */
                  <a
                    key={i.href}
                    href={i.href}
                    {...(i.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    onClick={(e) => click(e, i.href)}
                  >
                    <b>{i.label}</b>
                    {i.note && <span>{i.note}</span>}
                  </a>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="nav__right">
          {/* The label collapses under 560px so the row still fits a phone —
              the robot alone carries the meaning at that size. */}
          {/* The robot alone was not read as a download button on a phone —
              it says "Android", not "tap this to get a file". The arrow only
              appears where the label is hidden, so the desktop pill stays a
              clean mark-plus-words and the phone gets the universal symbol
              instead of a mystery. */}
          <a className="nav__dl" href={KOSH_DOWNLOAD_URL} aria-label="Download the Android app">
            <AndroidGlyph size={16} />
            <Download className="nav__dl-arrow" size={14} strokeWidth={2.6} aria-hidden />
            <span>Get the app</span>
          </a>
          <AppLink className="btn btn-primary" to="/auth?signup=1" from="nav">Try Kosh</AppLink>
          <button
            className={`nav__burger${sheet ? " x" : ""}`}
            aria-label={sheet ? "Close menu" : "Open menu"}
            aria-expanded={sheet}
            onClick={() => setSheet(!sheet)}
          >
            <i /><i /><i />
          </button>
        </div>
      </nav>

      {/* phones: the full map, because the desktop row can't fit */}
      {/* ── WHY data-lenis-prevent ──────────────────────────────────────
          The menu scrolled on every page except the homepage, which is the
          one page that runs Lenis. Lenis attaches to the window and calls
          preventDefault on wheel and touch so it can drive scrolling itself,
          and `lenis.stop()` only stops it MOVING the page — the listeners
          stay on and keep swallowing the gesture, so a scrollable panel above
          it gets nothing. Native scrolling inside the sheet then looks broken
          on precisely the page most people arrive on.

          This attribute is Lenis's own opt-out: any gesture whose composed
          path contains it is left alone. The lenis.stop() in Index.tsx still
          earns its place — it stops the page moving underneath — but it was
          never going to fix this on its own. */}
      <div
        className={`sheet${sheet ? " on" : ""}`}
        aria-hidden={!sheet}
        data-lenis-prevent
      >
        <div className="sheet__in">
          <a className="sheet__cta btn btn-primary" href="/bd/start" onClick={() => setSheet(false)}>
            Start learning, free
          </a>
          {NAV_GROUPS.map((g) => (
            <div className="sheet__g" key={g.label}>
              {g.items.length === 0 && g.href ? (
                <a href={g.href} onClick={(e) => click(e, g.href as string)}>{g.label}</a>
              ) : (
                <h4>{g.label}</h4>
              )}
              {g.items.map((i) => (
                <a key={i.href} href={i.href} onClick={(e) => click(e, i.href)}>
                  {i.label}
                  {i.note && <span>{i.note}</span>}
                </a>
              ))}
            </div>
          ))}
          <AppLink className="sheet__app" to="/auth?signup=1" from="nav-menu">Try Kosh &rarr;</AppLink>
          <a className="sheet__dl" href={KOSH_DOWNLOAD_URL} onClick={() => setSheet(false)}>
            <AndroidGlyph size={16} /> Get the Android app
          </a>
        </div>
      </div>
    </>
  );
};
