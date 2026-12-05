import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { appLink } from "@/lib/links";
import { track } from "@/lib/analytics";
import { PLUS_TRIAL } from "../copy";
import { LAYERS } from "./layers";
import "./dawn.css";

gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);

// ── Dawn hero ────────────────────────────────────────────────────────────────
// The message and Start free are on screen from the first frame. The game is a
// bonus: drag (or tap) the taka into the computer and it boots into two
// choices. Scrolling also boots it, then dives into the glass and hands over
// to the page.

type Phase = "idle" | "boot" | "ready" | "menu";

const SITE_MENU = [
  { label: "Free lessons", href: "/bd/start" },
  { label: "Courses", href: "/bd/offerings/courses" },
  { label: "FDR rates", href: "/bd/fdr-rates" },
  { label: "Games", href: "/bd/vote" },
  { label: "About Kosh", href: "/about" },
];

export default function DawnHero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const takaRef = useRef<HTMLButtonElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  const boot = (via: string) => {
    if (phaseRef.current !== "idle") return;
    setPhase("boot");
    track("hero_booted", { via });
    window.setTimeout(() => setPhase((p) => (p === "boot" ? "ready" : p)), 900);
  };

  // Fly the bundle into the slot, then boot.
  const feed = (via: string) => {
    const taka = takaRef.current, glass = glassRef.current;
    if (!taka || !glass || phaseRef.current !== "idle") return;
    const t = taka.getBoundingClientRect(), g = glass.getBoundingClientRect();
    gsap.to(taka, {
      x: `+=${g.left + g.width / 2 - (t.left + t.width / 2)}`,
      y: `+=${g.top + g.height * 0.9 - (t.top + t.height / 2)}`,
      scale: 0.25, rotation: -18, opacity: 0, duration: 0.55, ease: "power3.in",
      onComplete: () => boot(via),
    });
  };

  // Drag the taka. A tap counts too, for people who never drag on a phone.
  useEffect(() => {
    const taka = takaRef.current, glass = glassRef.current, stage = stageRef.current;
    if (!taka || !glass || !stage) return;
    const home = () => gsap.to(taka, { x: 0, y: 0, rotation: 0, duration: 0.6, ease: "elastic.out(1, 0.55)" });
    const [d] = Draggable.create(taka, {
      bounds: stage,
      minimumMovement: 6,
      zIndexBoost: false,
      onPress: () => taka.classList.add("is-held"),
      onRelease: () => taka.classList.remove("is-held"),
      onDrag() { glass.classList.toggle("is-hot", this.hitTest(glass, "25%")); },
      onDragEnd() {
        glass.classList.remove("is-hot");
        if (this.hitTest(glass, "25%")) feed("drag");
        else home();
      },
      onClick: () => feed("tap"),
    });
    return () => { d.kill(); };
  }, []);

  // Scroll: boot, then dive into the glass and fade to the page colour.
  useEffect(() => {
    const wrap = wrapRef.current, stage = stageRef.current, glass = glassRef.current, fade = fadeRef.current;
    if (!wrap || !stage || !glass || !fade) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const origin = () => {
        const s = stage.getBoundingClientRect(), g = glass.getBoundingClientRect();
        return `${g.left - s.left + g.width / 2}px ${g.top - s.top + g.height / 2}px`;
      };
      const scale = () => {
        const g = glass.getBoundingClientRect();
        return Math.min(9, Math.max(window.innerWidth / g.width, window.innerHeight / g.height) * 1.1);
      };
      gsap.timeline({
        scrollTrigger: {
          trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (self) => { if (self.progress > 0.08) boot("scroll"); },
        },
      })
        .set(stage, { transformOrigin: origin }, 0)
        .to(".dawn__copy", { autoAlpha: 0, y: -40, duration: 0.25 }, 0.1)
        .to(stage, { scale: reduced ? 1 : scale, ease: "power2.in", duration: 0.5 }, 0.45)
        .to(fade, { opacity: 1, duration: 0.2 }, 0.78);

      // Pointer parallax on desktop; layers keep a slow ambient drift everywhere.
      if (!reduced && window.matchMedia("(hover: hover)").matches) {
        const movers = gsap.utils.toArray<HTMLElement>(".dawn__layer[data-depth]").map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
          depth: Number(el.dataset.depth),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => { m.x(-nx * m.depth * 28); m.y(-ny * m.depth * 14); });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      }
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div className="dawnWrap" ref={wrapRef}>
      <section className="dawn" aria-label="Kosh Finance">
        <div className="dawn__stage" ref={stageRef}>
          {LAYERS.map((l) => (
            <div key={l.id} className={`dawn__layer dawn__layer--${l.id}`} data-depth={l.depth} aria-hidden>
              {l.src && <img src={l.src} alt="" decoding="async" />}
            </div>
          ))}

          {/* The computer: real HTML, so the glass can hold real buttons. */}
          <div className="dawn__desk">
            <div className="dawn__crt">
              <div className={`dawn__glass is-${phase}`} ref={glassRef}>
                {phase === "idle" && <p className="dawn__screen-idle">INSERT TAKA_<span className="dawn__cursor" /></p>}
                {phase === "boot" && <p className="dawn__screen-boot">KOSH OS 2.0<br />LOADING YOUR FUTURE…</p>}
                {phase === "ready" && (
                  <div className="dawn__screen-menu">
                    <a className="dawn__crt-btn dawn__crt-btn--go" href={appLink("/auth?signup=1", "hero-crt")}>Sign up for Kosh Finance</a>
                    <button className="dawn__crt-btn" type="button" onClick={() => { setPhase("menu"); track("hero_explore"); }}>Explore the website</button>
                  </div>
                )}
                {phase === "menu" && (
                  <nav className="dawn__screen-menu dawn__screen-menu--list" aria-label="Website">
                    {SITE_MENU.map((m) => <a key={m.href} className="dawn__crt-link" href={m.href}>› {m.label}</a>)}
                  </nav>
                )}
              </div>
              <span className="dawn__slot" aria-hidden />
            </div>
            <button ref={takaRef} type="button" className={`dawn__taka ${phase !== "idle" ? "is-gone" : ""}`}
              aria-label="Put the taka into the computer">
              <TakaBundle />
            </button>
            {phase === "idle" && <span className="dawn__hint" aria-hidden>drag the taka in</span>}
          </div>
        </div>

        <div className="dawn__copy">
          <h1 className="dawn__title">Money, finally <em>explained.</em></h1>
          <p className="dawn__sub">Free lessons, practice on real DSE prices. {PLUS_TRIAL}</p>
          <div className="dawn__ctas">
            <a className="btn btn-primary" href={appLink("/auth?signup=1", "hero")}>Start free</a>
            <a className="btn btn-glass" href="/bd/offerings/courses">See courses</a>
          </div>
        </div>

        <div className="dawn__fade" ref={fadeRef} aria-hidden />
      </section>
    </div>
  );
}

/** Placeholder until the painted bundle arrives. */
function TakaBundle() {
  return (
    <svg viewBox="0 0 120 80" width="100%" height="100%" aria-hidden>
      {[10, 5, 0].map((o, i) => (
        <g key={o} transform={`translate(${o} ${o}) rotate(${i - 1} 60 40)`}>
          <rect x="6" y="14" width="104" height="54" rx="4" fill={i === 2 ? "#cfe3c4" : "#b9d3ad"} stroke="#5f7d57" strokeWidth="1.5" />
          {i === 2 && <>
            <circle cx="58" cy="41" r="14" fill="none" stroke="#5f7d57" strokeWidth="1.5" />
            <text x="58" y="47" textAnchor="middle" fontSize="18" fontWeight="700" fill="#3d5637">৳</text>
            <text x="16" y="28" fontSize="9" fontWeight="700" fill="#3d5637">1000</text>
          </>}
        </g>
      ))}
      <rect x="52" y="10" width="14" height="66" rx="2" fill="#c9705a" opacity="0.9" />
    </svg>
  );
}
