import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { appLink } from "@/lib/links";
import { track } from "@/lib/analytics";
import { PLUS_TRIAL } from "./copy";

gsap.registerPlugin(ScrollTrigger, Draggable);

/* Artwork geometry (fractions of the 1672x941 dawn plate) */
const PLATE_W = 1672;
const PLATE_H = 941;
const MONITOR_CX = 0.632;
const MONITOR_CY = 0.6;
/* 50 cells so 2% lands on exactly one of them and the maths is honest */
const BOOT_CELLS = 50;

/* black-glass bounds, as fractions of the stage (matches .crt in CSS) */
const GLASS_X = 0.5526;
const GLASS_Y = 0.4867;
const GLASS_W = 0.1591;
const GLASS_H = 0.2285;

/* off → (taka goes in) boot flash → ui (two choices on the glass)
   → menu (Explore: the site's pages on the glass)
   → dive (scroll zooms into the black screen; it takes over the viewport) */
type Phase = "off" | "boot" | "ui" | "menu" | "dive";

const SITE_MENU = [
  { label: "Free lessons", href: "/bd/start" },
  { label: "Courses", href: "/bd/offerings/courses" },
  { label: "Learn", href: "/learn" },
  { label: "Games", href: "/bd/vote" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const HeroMachine = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const crtRef = useRef<HTMLDivElement>(null);
  const takaRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>("off");
  const phaseRef = useRef<Phase>("off");
  phaseRef.current = phase;
  const timers = useRef<number[]>([]);

  /* ---------- layout: cover the viewport, monitor biased to center ---------- */
  useEffect(() => {
    const layout = () => {
      const stage = stageRef.current;
      const hero = heroRef.current;
      if (!stage || !hero) return;
      const vw = hero.clientWidth;
      const vh = hero.clientHeight;
      if (!vw || !vh) return;
      /* Two layouts, because one does not work for both shapes.

         WIDE: cover the viewport. The plate is 16:9 and so is a laptop, so
         covering costs almost nothing and the artwork fills the frame.

         NARROW: contain the monitor instead. Covering a 16:9 plate on a 9:19.5
         phone is driven entirely by the height term — it scaled the plate to
         roughly four times the viewport width, so the machine's sides were cut
         off and you got a slab of beige with no object in it. Here the scale is
         chosen from the GLASS, whose geometry we know exactly, so the monitor
         lands at a predictable size with real margin around it. The letterbox
         is invisible: .hero is already #04070f. */
      const narrow = vw < 760;
      let sw: number;
      let sh: number;
      let left: number;
      let top: number;

      if (narrow) {
        /* the black screen should occupy this much of the viewport width; the
           bezel and casing around it land at roughly 1.5x that, which is what
           leaves the margin */
        const GLASS_TARGET = 0.62;
        let scale = (vw * GLASS_TARGET) / (GLASS_W * PLATE_W);
        scale = Math.min(scale, (vh * 0.82) / PLATE_H); // never taller than the frame
        sw = PLATE_W * scale;
        sh = PLATE_H * scale;
        /* Horizontally: centre the MONITOR, because the machine sits off-centre
           in the artwork and centring the plate buries it behind the crop.
           Vertically: centre the PLATE, because the monitor's midpoint is at
           0.46 and centring on that pushed the whole image down, leaving a
           taller black band above it than below. */
        left = vw / 2 - MONITOR_CX * sw;
        /* the glass centre sits a little below the middle, so the headline
           has the sky above it and the buttons the cream floor below */
        top = vh * 0.53 - (GLASS_Y + GLASS_H / 2) * sh;
        /* deliberately NOT clamped to the viewport edges: that clamp is what
           forces a cover fit, and a cover fit is the bug */
      } else {
        const scale = Math.max(vw / PLATE_W, vh / PLATE_H) * 1.02;
        sw = PLATE_W * scale;
        sh = PLATE_H * scale;
        left = vw / 2 - MONITOR_CX * sw;
        top = vh / 2 - MONITOR_CY * sh;
        left = Math.min(0, Math.max(vw - sw, left));
        top = Math.min(0, Math.max(vh - sh, top));
        if (sw - vw < vw * 0.28) left = (vw - sw) / 2; // wide screens: keep the tiger
      }
      stage.style.width = `${sw}px`;
      stage.style.height = `${sh}px`;
      stage.style.left = `${left}px`;
      stage.style.top = `${top}px`;
      /* zoom origin = the black-glass centre (so the dive goes *into* the screen) */
      stage.style.transformOrigin = `${(GLASS_W / 2 + GLASS_X) * 100}% ${(GLASS_H / 2 + GLASS_Y) * 100}%`;
    };
    layout();
    const ro = new ResizeObserver(layout);
    if (heroRef.current) ro.observe(heroRef.current);
    return () => ro.disconnect();
  }, []);

  /* deep-linkable screen state (?crt=ui) for QA */
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("crt");
    if (s === "ui" || s === "chest") setPhase("ui");
  }, []);

  /* ---------- power on: quick CRT beam, then the menu is written on screen ---------- */
  const powerOn = (fast = false, via = "scroll") => {
    if (phaseRef.current !== "off") return;
    track("hero_booted", { via });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || fast) {
      setPhase("ui");
      return;
    }
    setPhase("boot");
    timers.current.push(window.setTimeout(() => setPhase("ui"), 480));
  };
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  /* ---------- the taka: drag it (or tap it) into the computer ---------- */
  const feed = (via: string) => {
    const taka = takaRef.current, crt = crtRef.current;
    if (!taka || !crt || phaseRef.current !== "off") return;
    const t = taka.getBoundingClientRect(), g = crt.getBoundingClientRect();
    taka.classList.add("is-in");
    gsap.to(taka, {
      x: `+=${g.left + g.width / 2 - (t.left + t.width / 2)}`,
      y: `+=${g.top + g.height / 2 - (t.top + t.height / 2)}`,
      scale: 0.2, rotation: -14, autoAlpha: 0, duration: 0.5, ease: "power3.in",
      onComplete: () => powerOn(false, via),
    });
  };
  useEffect(() => {
    const taka = takaRef.current, crt = crtRef.current, hero = heroRef.current;
    if (!taka || !crt || !hero) return;
    const home = () => gsap.to(taka, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "elastic.out(1, 0.55)" });
    const [d] = Draggable.create(taka, {
      bounds: hero,
      minimumMovement: 6,
      zIndexBoost: false,
      onPress: () => taka.classList.add("is-held"),
      onRelease: () => taka.classList.remove("is-held"),
      onDrag() { crt.classList.toggle("is-hot", this.hitTest(crt, "20%")); },
      onDragEnd() {
        crt.classList.remove("is-hot");
        if (this.hitTest(crt, "20%")) feed("drag");
        else home();
      },
      onClick: () => feed("tap"),
    });
    return () => { d.kill(); };
  }, []);

  /* ---------- scroll: menu holds, then we dive into the black screen ---------- */
  useEffect(() => {
    const wrapEl = wrapRef.current;
    const hero = heroRef.current;
    const stage = stageRef.current;
    const fade = fadeRef.current;
    if (!wrapEl || !hero || !stage || !fade) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const diveScale = () => {
        const vw = hero.clientWidth, vh = hero.clientHeight;
        const gw = GLASS_W * stage.clientWidth;
        const gh = GLASS_H * stage.clientHeight;
        return Math.min(10, Math.max(vw / gw, vh / gh) * 1.16);
      };
      gsap
        .timeline({
          scrollTrigger: {
            trigger: wrapEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (p > 0.05 && phaseRef.current === "off") powerOn(true);
              if (p > 0.30 && phaseRef.current === "boot") setPhase("ui");
              if (p > 0.60 && (phaseRef.current === "ui" || phaseRef.current === "menu")) setPhase("dive");
              else if (p <= 0.55 && phaseRef.current === "dive") setPhase("ui");
            },
          },
        })
        /* the dive: the black glass grows to fill the viewport */
        .to(stage, { scale: reduced ? 1 : diveScale, ease: "power2.in", duration: 0.45 }, 0.55)
        /* the page colour takes over → seamless handoff to the next section */
        .to(fade, { opacity: 1, ease: "power1.in", duration: 0.26 }, 0.72);
    }, wrapEl);

    return () => ctx.revert();
  }, []);

  const explore = () => {
    const wrapEl = wrapRef.current;
    if (!wrapEl) return;
    /* Land the next section just under the fixed nav. Scrolling to the exact
       end of the hero put the nav on top of the numbers bar's first row. */
    const nav = document.querySelector<HTMLElement>(".nav");
    window.scrollTo({
      top: wrapEl.offsetTop + wrapEl.offsetHeight - (nav?.offsetHeight ?? 0),
      behavior: "smooth",
    });
  };

  const booted = phase !== "off";

  return (
    <div ref={wrapRef} className="heroWrap" id="top">
      <header ref={heroRef} className={`hero ${phase}${booted ? " booted" : ""}`}>
        <h1 className="sr">
          Kosh. Learn money and investing, since we were never taught. Around
          98% of Bangladeshis have never opened a formal investment account.
        </h1>

        <div ref={stageRef} className="hero__stage">
          <picture>
            <source srcSet="/img/hero-dawn.webp" type="image/webp" />
            <img
            className="hero__plate"
            src="/img/hero-dawn.jpg"
            alt="A vintage Kosh computer on a Bangladeshi riverbank at dawn, with a tiger cub, a half-hidden treasure chest, the river, a bridge and port cranes behind it"
            draggable={false}
            />
          </picture>

          {/* the black screen itself: text written straight on the glass */}
          <div ref={crtRef} className={`crt ${phase === "off" ? "" : "on"} ${phase}`}>
            <div className="crt__beam" />

            {/* ── THE BOOT SCREEN: waiting for the taka ─────────────────── */}
            {phase === "off" && (
              <div className="crt__hint" aria-hidden="true">
                <span className="boot">
                  <span className="boot__top">
                    KOSH OS 1.0<i />
                  </span>
                  <span className="boot__bar">
                    {Array.from({ length: BOOT_CELLS }, (_, i) => (
                      <i
                        key={i}
                        className={i === 0 ? "on" : ""}
                        style={i === 0 ? undefined : { animationDelay: `${(BOOT_CELLS - i) * 42}ms` }}
                      />
                    ))}
                  </span>
                  <span className="boot__legend">
                    <span className="boot__small">2% loaded</span>
                  </span>
                  <span className="boot__stat">
                    <b>Don&rsquo;t invest blindly.</b>
                  </span>
                  <span className="boot__line">
                    <span>We break it down till you get it.</span>
                    <span>Then you invest.</span>
                  </span>
                  <span className="boot__insert">&#9656; drop the taka in</span>
                </span>
              </div>
            )}

            {/* ── after the taka: two choices, then the site's pages ────── */}
            <div className="crt__ui">
              {phase !== "menu" ? (
                <div className="crt__choices">
                  <a className="crt__choice crt__choice--go" href={appLink("/auth?signup=1", "hero-crt")}>
                    Sign up for Kosh Finance
                  </a>
                  <button className="crt__choice" type="button" onClick={() => { setPhase("menu"); track("hero_explore"); }}>
                    Explore the website
                  </button>
                </div>
              ) : (
                <nav className="crt__menu" aria-label="Kosh website">
                  <div className="crt__nav">
                    {SITE_MENU.map((m) => <a key={m.href} href={m.href}>&rsaquo; {m.label}</a>)}
                  </div>
                  <button className="crt__explore" onClick={explore}>
                    Scroll in{" "}
                    <span className="arr">
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 4v15m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </nav>
              )}
            </div>
          </div>

          {/* the taka bundle: drag it into the screen, or tap it */}
          <button
            ref={takaRef}
            type="button"
            className={`hero__taka${booted ? " is-gone" : ""}`}
            aria-label="Put the taka into the computer"
          >
            <img src="/img/taka-bundle.webp" alt="" draggable={false} />
          </button>
        </div>

        <div className="hero__vign" />

        {/* The one line. Readable before the machine is even switched on:
            the site should never be a beautiful picture that says nothing. */}
        <div className="hero__strap">
          <p className="hero__strap-vp">
            Building Bangladesh&rsquo;s first generation of{" "}
            <span>confident investors.</span>
          </p>
          <p className="hero__strap-sub">
            Free lessons · risk-free practice on real prices · we never touch
            your money
          </p>
          <div className="hero__strap-ctas">
            <a className="btn btn-primary" href={appLink("/", "hero")}>Explore the app free</a>
            <a className="btn btn-glass" href="/bd/quiz">Take the 1-min quiz</a>
          </div>
          <p className="hero__trial">{PLUS_TRIAL}</p>
        </div>

        <div className="hero__scrollcue" aria-hidden="true">
          <span>scroll</span>
          <i />
        </div>

        <button className="hero__skip" onClick={() => { powerOn(true, "skip"); explore(); }}>
          skip intro
        </button>

        <div ref={fadeRef} className="hero__fade" />
      </header>
    </div>
  );
};

export default HeroMachine;
